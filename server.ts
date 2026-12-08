import 'dotenv/config';
import express from 'express';
import path from 'node:path';
import { createServer as createViteServer } from 'vite';
import {
  addAssignment,
  addCustomUnit,
  addQuizSubmission,
  deleteSavedWord,
  readStore,
  removeAssignment,
  saveDiagnosticResult,
  updateUnitStatus,
  upsertSavedWord,
} from './server/store.ts';
import {
  evaluateSpeakingResponse,
  extractGeminiErrorInfo,
  generateFreshQuizQuestions,
  runPersonalTutorTurn,
  runWritingTutorTurn,
} from './server/gemini.ts';
import type {
  DifficultyLevel,
  GradeLevel,
  MicroLearningUnit,
  QuizSubmission,
  SavedWordRecord,
  TeacherAssignment,
  TeacherReviewStatus,
} from './src/types/curriculum.ts';

const PORT = 3000;
const VALID_GRADES = new Set<number>([7, 8, 9, 10, 11, 12]);
const VALID_LEVELS = new Set<string>(['foundation', 'standard', 'advanced']);
const VALID_STATUSES = new Set<string>(['verified', 'edited', 'pending_review']);

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '12mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, timestamp: new Date().toISOString() });
  });

  app.get('/api/state', async (_req, res) => {
    try {
      const state = await readStore();
      res.json(state);
    } catch (err) {
      res.status(500).json({ error: err instanceof Error ? err.message : 'Failed to load state' });
    }
  });

  app.post('/api/assignments', async (req, res) => {
    try {
      const { unitId, unitTitleHe, targetGrade, targetLevel, teacherNoteHe, dueDate } = req.body ?? {};
      if (typeof unitId !== 'string' || !unitId.trim() || typeof unitTitleHe !== 'string' || !unitTitleHe.trim()) {
        res.status(400).json({ error: 'Invalid unit details' });
        return;
      }
      const gradeNum = Number(targetGrade);
      if (!VALID_GRADES.has(gradeNum) || !VALID_LEVELS.has(String(targetLevel))) {
        res.status(400).json({ error: 'Invalid grade or level' });
        return;
      }
      const assignment: TeacherAssignment = {
        id: `assign-${Date.now()}`,
        unitId: unitId.trim(),
        unitTitleHe: unitTitleHe.trim().slice(0, 160),
        targetGrade: gradeNum as GradeLevel,
        targetLevel: targetLevel as DifficultyLevel,
        teacherNoteHe: typeof teacherNoteHe === 'string' ? teacherNoteHe.trim().slice(0, 400) : '',
        dueDate: typeof dueDate === 'string' && dueDate ? dueDate.slice(0, 20) : '',
        createdAt: new Date().toISOString(),
      };
      const saved = await addAssignment(assignment);
      res.status(201).json(saved);
    } catch (err) {
      res.status(500).json({ error: err instanceof Error ? err.message : 'Failed to save assignment' });
    }
  });

  app.delete('/api/assignments/:id', async (req, res) => {
    try {
      const deleted = await removeAssignment(String(req.params.id || ''));
      res.json({ deleted });
    } catch (err) {
      res.status(500).json({ error: err instanceof Error ? err.message : 'Failed to remove assignment' });
    }
  });

  app.post('/api/custom-units', async (req, res) => {
    try {
      const body = req.body as Partial<MicroLearningUnit>;
      if (!body.titleHe || !body.titleEn || !body.learningObjectiveHe || !Array.isArray(body.grades) || body.grades.length === 0) {
        res.status(400).json({ error: 'Missing required fields for custom unit' });
        return;
      }
      const id = `custom-unit-${Date.now()}`;
      const newUnit: MicroLearningUnit = {
        ...body,
        id,
        topicId: body.topicId || 'custom-topic',
        domain: body.domain || 'grammar',
        grades: body.grades.filter((g) => VALID_GRADES.has(Number(g))) as GradeLevel[],
        estimatedMinutes: Number(body.estimatedMinutes) || 12,
        cefrLevel: body.cefrLevel || 'B1',
        source: body.source || {
          documentName: 'יחידת מורה מותאמת אישית',
          section: 'תוספת בית-ספרית (מבוסס תוכנית הלימודים 2020)',
          url: 'https://pop.education.gov.il/tchumey_daat/english/',
          origin: 'pedagogical_recommendation',
          verificationState: 'verified',
        },
        isCustom: true,
      } as MicroLearningUnit;
      const saved = await addCustomUnit(newUnit);
      res.status(201).json(saved);
    } catch (err) {
      res.status(500).json({ error: err instanceof Error ? err.message : 'Failed to save custom unit' });
    }
  });

  app.patch('/api/unit-status/:unitId', async (req, res) => {
    try {
      const unitId = String(req.params.unitId || '').trim();
      const { status, noteHe, customObjectiveHe } = req.body ?? {};
      if (!unitId || !VALID_STATUSES.has(String(status))) {
        res.status(400).json({ error: 'Invalid unit ID or status' });
        return;
      }
      const updated = await updateUnitStatus(
        unitId,
        status as TeacherReviewStatus,
        typeof noteHe === 'string' ? noteHe.slice(0, 400) : undefined,
        typeof customObjectiveHe === 'string' ? customObjectiveHe.slice(0, 400) : undefined
      );
      res.json(updated);
    } catch (err) {
      res.status(500).json({ error: err instanceof Error ? err.message : 'Failed to update unit status' });
    }
  });

  app.post('/api/quiz-submissions', async (req, res) => {
    try {
      const { studentName, grade, unitId, unitTitleHe, level, score, total, mistakes } = req.body ?? {};
      if (typeof unitId !== 'string' || !unitId.trim() || !VALID_GRADES.has(Number(grade)) || !VALID_LEVELS.has(String(level))) {
        res.status(400).json({ error: 'Invalid quiz submission payload' });
        return;
      }
      const sub: QuizSubmission = {
        id: `sub-${Date.now()}`,
        studentName: typeof studentName === 'string' && studentName.trim() ? studentName.trim().slice(0, 60) : 'תלמיד/ה אורח/ת',
        grade: Number(grade) as GradeLevel,
        unitId: unitId.trim(),
        unitTitleHe: typeof unitTitleHe === 'string' ? unitTitleHe.slice(0, 140) : unitId,
        level: level as DifficultyLevel,
        score: Math.max(0, Number(score) || 0),
        total: Math.max(1, Number(total) || 1),
        mistakes: Array.isArray(mistakes) ? mistakes.slice(0, 20) : [],
        submittedAt: new Date().toISOString(),
      };
      const saved = await addQuizSubmission(sub);
      res.status(201).json(saved);
    } catch (err) {
      res.status(500).json({ error: err instanceof Error ? err.message : 'Failed to record quiz submission' });
    }
  });

  app.post('/api/student/saved-words', async (req, res) => {
    try {
      const { wordId, word, meaningHe, easeRating, reviewCount } = req.body ?? {};
      if (typeof wordId !== 'string' || typeof word !== 'string' || typeof meaningHe !== 'string') {
        res.status(400).json({ error: 'Invalid word payload' });
        return;
      }
      const rating = easeRating === 'hard' || easeRating === 'easy' ? easeRating : 'medium';
      const daysToAdd = rating === 'hard' ? 1 : rating === 'medium' ? 3 : 7;
      const nextDate = new Date(Date.now() + daysToAdd * 86400_000).toISOString();
      const record: SavedWordRecord = {
        wordId,
        word,
        meaningHe,
        savedAt: new Date().toISOString(),
        reviewCount: Number(reviewCount) || 0,
        easeRating: rating,
        nextReviewAt: nextDate,
      };
      const updated = await upsertSavedWord(record);
      res.json(updated);
    } catch (err) {
      res.status(500).json({ error: err instanceof Error ? err.message : 'Failed to save word' });
    }
  });

  app.delete('/api/student/saved-words/:wordId', async (req, res) => {
    try {
      const updated = await deleteSavedWord(String(req.params.wordId || ''));
      res.json(updated);
    } catch (err) {
      res.status(500).json({ error: err instanceof Error ? err.message : 'Failed to delete word' });
    }
  });

  app.post('/api/student/diagnostic', async (req, res) => {
    try {
      const { key, level } = req.body ?? {};
      if (typeof key !== 'string' || !VALID_LEVELS.has(String(level))) {
        res.status(400).json({ error: 'Invalid diagnostic result' });
        return;
      }
      const updated = await saveDiagnosticResult(key.slice(0, 100), level as DifficultyLevel);
      res.json(updated);
    } catch (err) {
      res.status(500).json({ error: err instanceof Error ? err.message : 'Failed to save diagnostic' });
    }
  });

  app.post('/api/ai/tutor', async (req, res) => {
    try {
      const { grade, level, topicTitle, curriculumContext, mode, messages, mistakeDetails } = req.body ?? {};
      if (!VALID_GRADES.has(Number(grade)) || !VALID_LEVELS.has(String(level))) {
        res.status(400).json({ error: 'כיתה או רמה אינם תקינים' });
        return;
      }
      const result = await runPersonalTutorTurn({
        grade: Number(grade) as GradeLevel,
        level: level as DifficultyLevel,
        topicTitle: typeof topicTitle === 'string' ? topicTitle.slice(0, 140) : 'לימוד אנגלית כללי',
        curriculumContext: typeof curriculumContext === 'string' ? curriculumContext.slice(0, 600) : 'English Curriculum 2020',
        mode: mode === 'mistake_help' || mode === 'guided_session' ? mode : 'general',
        messages: Array.isArray(messages) ? messages.slice(-16) : [],
        mistakeDetails,
      });
      res.json(result);
    } catch (err) {
      const info = extractGeminiErrorInfo(err);
      res.status(info.status).json({ error: info.messageHe });
    }
  });

  app.post('/api/ai/writing-tutor', async (req, res) => {
    try {
      const { grade, level, taskType, stage, promptEn, studentDraft, studentMessage } = req.body ?? {};
      if (!VALID_GRADES.has(Number(grade)) || !VALID_LEVELS.has(String(level))) {
        res.status(400).json({ error: 'כיתה או רמה אינם תקינים' });
        return;
      }
      const result = await runWritingTutorTurn({
        grade: Number(grade) as GradeLevel,
        level: level as DifficultyLevel,
        taskType: typeof taskType === 'string' ? taskType.slice(0, 100) : 'Paragraph Writing',
        stage: Number(stage) || 1,
        promptEn: typeof promptEn === 'string' ? promptEn.slice(0, 400) : '',
        studentDraft: typeof studentDraft === 'string' ? studentDraft.slice(0, 4000) : '',
        studentMessage: typeof studentMessage === 'string' ? studentMessage.slice(0, 1000) : 'הנחה אותי בשלב הזה.',
      });
      res.json(result);
    } catch (err) {
      const info = extractGeminiErrorInfo(err);
      res.status(info.status).json({ error: info.messageHe });
    }
  });

  app.post('/api/ai/generate-quiz', async (req, res) => {
    try {
      const { unitTitleEn, unitTitleHe, grade, level, objectiveHe, count } = req.body ?? {};
      if (!VALID_GRADES.has(Number(grade)) || !VALID_LEVELS.has(String(level))) {
        res.status(400).json({ error: 'כיתה או רמה אינם תקינים' });
        return;
      }
      const questions = await generateFreshQuizQuestions({
        unitTitleEn: typeof unitTitleEn === 'string' ? unitTitleEn.slice(0, 120) : 'English Practice',
        unitTitleHe: typeof unitTitleHe === 'string' ? unitTitleHe.slice(0, 120) : 'תרגול אנגלית',
        grade: Number(grade) as GradeLevel,
        level: level as DifficultyLevel,
        objectiveHe: typeof objectiveHe === 'string' ? objectiveHe.slice(0, 300) : '',
        count: Math.min(8, Math.max(5, Number(count) || 5)),
      });
      res.json({ questions });
    } catch (err) {
      const info = extractGeminiErrorInfo(err);
      res.status(info.status).json({ error: info.messageHe });
    }
  });

  app.post('/api/ai/speaking-feedback', async (req, res) => {
    try {
      const { grade, level, promptEn, cobePart, transcript, audioBase64, audioMimeType } = req.body ?? {};
      const cleanTranscript = typeof transcript === 'string' ? transcript.trim().slice(0, 3000) : '';
      const cleanAudio = typeof audioBase64 === 'string' ? audioBase64.trim() : '';
      const baseMime = typeof audioMimeType === 'string' ? audioMimeType.split(';')[0].trim().toLowerCase() : '';
      const ALLOWED_AUDIO_MIMES = new Set(['audio/webm', 'audio/mp4', 'audio/ogg', 'audio/wav', 'audio/mpeg', 'audio/x-m4a']);

      if (!VALID_GRADES.has(Number(grade)) || !VALID_LEVELS.has(String(level))) {
        res.status(400).json({ error: 'כיתה או רמת קושי אינם תקינים.' });
        return;
      }
      if (!cleanTranscript && !cleanAudio) {
        res.status(400).json({ error: 'אנא הקליטו תשובה קולית או הזינו תשובה באנגלית לפני שליחה למשוב.' });
        return;
      }
      if (cleanAudio) {
        if (!ALLOWED_AUDIO_MIMES.has(baseMime) || cleanAudio.length > 10_000_000) {
          res.status(400).json({ error: 'פורמט או גודל ההקלטה אינו נתמך. נסו הקלטה קצרה יותר (עד 90 שניות).' });
          return;
        }
      }

      const result = await evaluateSpeakingResponse({
        grade: Number(grade) as GradeLevel,
        level: level as DifficultyLevel,
        promptEn: typeof promptEn === 'string' ? promptEn.slice(0, 500) : '',
        cobePart: typeof cobePart === 'string' ? cobePart.slice(0, 40) : undefined,
        transcript: cleanTranscript || undefined,
        audioBase64: cleanAudio || undefined,
        audioMimeType: cleanAudio ? baseMime : undefined,
      });
      res.json(result);
    } catch (err) {
      const info = extractGeminiErrorInfo(err);
      res.status(info.status).json({ error: info.messageHe });
    }
  });

  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('/{*splat}', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
