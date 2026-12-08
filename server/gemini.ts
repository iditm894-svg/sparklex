import { GoogleGenAI, Type } from '@google/genai';
import type { DifficultyLevel, GradeLevel, PracticeExercise } from '../src/types/curriculum.ts';

const MODEL_NAME = 'gemini-4-hydrogen';

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    throw new Error('GEMINI_API_KEY is not configured in environment secrets.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

export function extractGeminiErrorInfo(err: unknown): { status: number; messageHe: string } {
  const raw = err instanceof Error ? err.message : String(err);
  if (raw.includes('GEMINI_API_KEY is not configured')) {
    return {
      status: 503,
      messageHe: 'מפתח ה-Gemini API אינו מוגדר ב-Settings > Secrets. ניתן עדיין להעתיק את הפרומפט המוכן ולפתוח אותו ישירות ב-Gemini או ChatGPT.',
    };
  }
  if (raw.includes('403') || raw.includes('PERMISSION_DENIED') || raw.includes('API_KEY_INVALID') || raw.includes('400')) {
    return {
      status: 400,
      messageHe: 'שגיאת אימות מול Gemini API. אנא בדקו את המפתח ב-Settings > Secrets.',
    };
  }
  if (raw.includes('429') || raw.includes('RESOURCE_EXHAUSTED')) {
    return {
      status: 429,
      messageHe: 'חריגה ממגבלת הבקשות הזמנית של Gemini API. המתינו מספר שניות ונסו שוב.',
    };
  }
  return {
    status: 500,
    messageHe: 'לא ניתן היה לקבל מענה מסוכן ה-AI כרגע. נסו שוב בעוד רגע.',
  };
}

export async function runPersonalTutorTurn(params: {
  grade: GradeLevel;
  level: DifficultyLevel;
  topicTitle: string;
  curriculumContext: string;
  mode: 'general' | 'mistake_help' | 'guided_session';
  messages: { role: 'user' | 'model'; text: string }[];
  mistakeDetails?: {
    questionEn: string;
    studentAnswer: string;
    correctAnswer: string;
  };
}): Promise<{ reply: string }> {
  const ai = getAiClient();

  const levelDesc =
    params.level === 'foundation'
      ? 'Foundation (בסיסי — השתמש באנגלית פשוטה מאוד, תמיכה בעברית בהסברים, צעדים קטנים ורמזים ברורים)'
      : params.level === 'standard'
        ? 'Standard (רגיל — רמת הכיתה הצפויה, שילוב הסבר קצר בעברית ותרגול באנגלית)'
        : 'Advanced (מתקדם — הקשרים אותנטיים, חשיבה ביקורתית, משפטים מורכבים והסבר מדויק)';

  const systemInstruction = `You are the personal AI learning agent for "SparkLex", an expert Israeli EFL platform built on the Israeli Ministry of Education English Curriculum 2020 and 2025 5-Point Bagrut Assessment Handbook.

STUDENT CONTEXT:
- Grade: ${params.grade} (Israeli school system, Grades 7–12)
- Difficulty Level: ${levelDesc}
- Current Focus Topic: ${params.topicTitle}
- Official Curriculum Reference: ${params.curriculumContext}
- Interaction Mode: ${params.mode}

STRICT PEDAGOGICAL RULES:
1. Language balance: Write explanations, encouragement, and instructions in clear, friendly Hebrew (RTL). Write all English examples, practice prompts, and target sentences in natural English.
2. NEVER simply hand over the full final answer immediately when the student is practicing or asks for help with a mistake. Give a focused hint first and ask a guiding question!
3. Ask ONE question at a time and wait for the student's reply before moving forward.
4. Explicitly distinguish between error types when diagnosing a mistake:
   - חוסר היכרות עם הכלל (Not knowing the rule)
   - הכרת הכלל אך יישום שגוי (Knowing the rule but applying it incorrectly, e.g., missing 's' or wrong V2)
   - פער באוצר מילים (Vocabulary gap)
   - קושי בהבנת הנקרא (Reading comprehension difficulty)
   - קושי בכתיבה / מבנה משפט (Writing mechanics)
   - טעות חוסר תשומת לב (Careless slip)
5. NEVER claim that the student has mastered a skill based on just one correct answer. Require consistent performance across varied contexts before recommending advancement.
6. If the student is in "mistake_help" mode, analyze their exact mistake gently, explain *why* Israeli Hebrew speakers often make that mistake (if relevant, e.g. missing "am/is/are" or translating literally from Hebrew), give a 1-step hint or mini check-question, and verify understanding.
7. Keep responses concise and mobile-readable (short paragraphs, clear bullet points, no walls of text).`;

  const contents = params.messages.map((m) => ({
    role: m.role,
    parts: [{ text: m.text }],
  }));

  if (params.mode === 'mistake_help' && params.mistakeDetails && contents.length === 0) {
    contents.push({
      role: 'user',
      parts: [
        {
          text: `עזור לי להבין את הטעות שלי:\nהשאלה: "${params.mistakeDetails.questionEn}"\nהתשובה שלי: "${params.mistakeDetails.studentAnswer}"\nהתשובה הנכונה: "${params.mistakeDetails.correctAnswer}"\nהסבר לי למה טעיתי, איזה סוג טעות זו, ותן לי משפט אחד קצר לתרגול כדי לוודא שהבנתי.`,
        },
      ],
    });
  }

  const response = await ai.models.generateContent({
    model: MODEL_NAME,
    contents,
    config: {
      systemInstruction,
    },
  });

  return {
    reply: response.text ?? 'לא התקבלה תשובה. נסו לנסח את השאלה מחדש.',
  };
}

export async function runWritingTutorTurn(params: {
  grade: GradeLevel;
  level: DifficultyLevel;
  taskType: string;
  stage: number;
  promptEn: string;
  studentDraft: string;
  studentMessage: string;
}): Promise<{ reply: string }> {
  const ai = getAiClient();

  const stageNames = [
    '1. הבנת המשימה (Understanding the Task)',
    '2. תכנון ומבנה (Planning)',
    '3. סיעור מוחות ובניית רעיונות (Building Ideas)',
    '4. ארגון הפסקה/החיבור (Organizing)',
    '5. ניסוח משפטים (Sentence Construction)',
    '6. בדיקת דקדוק ואוצר מילים (Grammar & Vocabulary Review)',
    '7. משוב ממוקד לפי מחוון (Feedback)',
    '8. שכתוב ועריכה עצמית (Independent Revision)',
  ];

  const wordCount = params.studentDraft.trim() ? params.studentDraft.trim().split(/\s+/).length : 0;
  const isHighSchool = params.grade >= 10;

  const systemInstruction = `You are a dedicated Israeli EFL Writing Process Tutor.
CRITICAL RULE: You MUST NEVER write the paragraph or essay for the student! Guide them step by step so THEY construct the ideas, sentences, and revisions independently.

CONTEXT:
- Grade: ${params.grade}, Level: ${params.level}
- Writing Task Type: ${params.taskType}
- Writing Prompt: ${params.promptEn}
- Current Writing Process Stage: ${stageNames[Math.max(0, Math.min(7, params.stage - 1))]}
- Current Draft Word Count: ${wordCount} words
${isHighSchool ? '- High School 5-Point Alignment (Module G, 16582): Target essay length is 120–140 words. Grading criteria: Content (relevance & development), Vocabulary (rich/varied Band III), Language Use (grammar & complex structures), Mechanics (spelling & punctuation). Note: Official Ministry rubric deducts points under 120 words.' : '- Junior High Alignment (Grades 7–9): Focus on clear topic sentence, 2–3 supporting details, basic connectors (because, also, however, for example), and accurate Subject-Verb-Object order.'}

INSTRUCTIONS:
- Communicate guidance in clear Hebrew; provide sentence starters, connector options, and targeted corrections in English.
- Focus on the student's current stage (${params.stage}/8).
- If reviewing a draft, highlight 1–2 strengths first, then point out specific grammar/vocabulary/structure areas for the student to fix themselves (do NOT rewrite their whole text).
- Keep feedback practical, actionable, and encouraging for a mobile screen.`;

  const userPrompt = `טיוטה נוכחית של התלמיד/ה (${wordCount} מילים):
"""
${params.studentDraft || '(עדיין לא נכתבה טיוטה)'}
"""

בקשת התלמיד/ה בשלב ${params.stage}:
${params.studentMessage}`;

  const response = await ai.models.generateContent({
    model: MODEL_NAME,
    contents: userPrompt,
    config: {
      systemInstruction,
    },
  });

  return {
    reply: response.text ?? 'לא התקבל משוב כתיבה.',
  };
}

export async function generateFreshQuizQuestions(params: {
  unitTitleEn: string;
  unitTitleHe: string;
  grade: GradeLevel;
  level: DifficultyLevel;
  objectiveHe: string;
  count: number;
}): Promise<PracticeExercise[]> {
  const ai = getAiClient();

  const prompt = `Create ${params.count} fresh, non-repetitive English EFL quiz questions for an Israeli student.
Topic: ${params.unitTitleEn} (${params.unitTitleHe})
Grade: ${params.grade}
Difficulty Level: ${params.level}
Learning Objective: ${params.objectiveHe}

Requirements:
- Include a mix of types: 'mcq', 'fill_blank', and 'error_correction'.
- For 'mcq', provide 4 plausible options in 'options'.
- For 'fill_blank' and 'error_correction', omit 'options' or keep empty array, and provide exact expected answer in 'correctAnswer'.
- All 'promptEn' must be in natural English appropriate for Israeli Grade ${params.grade} (${params.level} level).
- All 'promptHe', 'explanationHe', and 'hintHe' must be in clear, simple Hebrew explaining WHY the answer is correct or incorrect.
- Return valid JSON array matching the schema.`;

  const response = await ai.models.generateContent({
    model: MODEL_NAME,
    contents: prompt,
    config: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.STRING },
            type: { type: Type.STRING },
            promptHe: { type: Type.STRING },
            promptEn: { type: Type.STRING },
            options: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            correctAnswer: { type: Type.STRING },
            explanationHe: { type: Type.STRING },
            errorCategory: { type: Type.STRING },
            hintHe: { type: Type.STRING },
          },
          required: ['id', 'type', 'promptHe', 'promptEn', 'correctAnswer', 'explanationHe', 'errorCategory', 'hintHe'],
        },
      },
    },
  });

  const raw = (response.text ?? '[]').trim();
  const parsed = JSON.parse(raw) as PracticeExercise[];
  return parsed.slice(0, params.count).map((q, idx) => ({
    ...q,
    id: `ai-q-${Date.now()}-${idx}`,
    type: q.type === 'mcq' || q.type === 'fill_blank' || q.type === 'error_correction' ? q.type : 'mcq',
    errorCategory:
      q.errorCategory === 'rule_gap' ||
      q.errorCategory === 'rule_application' ||
      q.errorCategory === 'vocabulary_gap' ||
      q.errorCategory === 'reading_comprehension' ||
      q.errorCategory === 'writing_mechanics' ||
      q.errorCategory === 'careless_mistake'
        ? q.errorCategory
        : 'rule_application',
  }));
}

export interface SpeakingEvaluationResult {
  recognizedTranscriptEn: string;
  overallFeedbackHe: string;
  pronunciationFeedback: {
    assessedFromAudio: boolean;
    scoreLabelHe: string;
    assessmentHe: string;
    wordsToPractice: { word: string; tipHe: string }[];
  };
  grammarFeedback: {
    scoreLabelHe: string;
    assessmentHe: string;
    corrections: { original: string; corrected: string; ruleHe: string }[];
  };
  cobeCriteria: {
    contentHe: string;
    vocabularyHe: string;
    fluencyHe: string;
  };
  upgradedSentenceEn: string;
}

export async function evaluateSpeakingResponse(params: {
  grade: GradeLevel;
  level: DifficultyLevel;
  promptEn: string;
  cobePart?: string;
  transcript?: string;
  audioBase64?: string;
  audioMimeType?: string;
}): Promise<SpeakingEvaluationResult> {
  const ai = getAiClient();
  const hasAudio = Boolean(params.audioBase64 && params.audioMimeType);

  const promptText = `You are an expert Israeli EFL speaking & COBE examiner for Grade ${params.grade} (${params.level} level).
Guided Question / Task Prompt: "${params.promptEn}"
${params.cobePart ? `Bagrut COBE Component: ${params.cobePart} (Official COBE criteria weights: Content 50%, Vocabulary 20%, Fluency 15%, Grammar 15%)` : ''}
${params.transcript?.trim() ? `Browser Live Transcript (may contain speech-to-text inaccuracies): "${params.transcript.trim()}"` : 'No browser transcript was provided; rely on the attached audio recording.'}
${hasAudio ? 'An audio recording of the student speaking English is attached. Listen carefully to their actual pronunciation, word stress, intonation, fluency, pauses, and spoken grammar.' : 'Only typed text was provided (no audio file). Set assessedFromAudio=false and explain honestly that pronunciation could not be heard without audio, while thoroughly evaluating grammar, phrasing, and COBE criteria.'}

INSTRUCTIONS:
1. In 'recognizedTranscriptEn', write the exact English words the student spoke (or the provided text if no audio).
2. In 'overallFeedbackHe', give warm, constructive Hebrew feedback (2-3 concise sentences).
3. In 'pronunciationFeedback':
   - Set 'assessedFromAudio' to ${hasAudio ? 'true' : 'false'}.
   - 'scoreLabelHe': short qualitative rating in Hebrew (e.g., "הגייה ברורה מאוד", "הגייה מובנת עם דגשים לשיפור", or "הוקלד טקסט — ללא שמע").
   - 'assessmentHe': concrete Hebrew feedback on pronunciation, consonant/vowel clarity (e.g., /θ/, /r/, -ed/-s endings), word stress, and pace/intonation.
   - 'wordsToPractice': up to 4 specific words from the student's speech (or key words from the prompt if text-only) with brief Hebrew pronunciation tips.
4. In 'grammarFeedback':
   - 'scoreLabelHe': short qualitative rating in Hebrew (e.g., "דיוק דקדוקי גבוה", "דיוק טוב עם תיקונים קלים", "נדרש חיזוק במבנה הזמנים").
   - 'assessmentHe': clear Hebrew summary of tense usage, subject-verb agreement, prepositions, and sentence structure.
   - 'corrections': up to 4 specific spoken errors with 'original', 'corrected', and a brief Hebrew 'ruleHe'. If no errors exist, return an empty array.
5. In 'cobeCriteria': short Hebrew diagnostic notes for contentHe, vocabularyHe, and fluencyHe.
6. In 'upgradedSentenceEn': take one sentence the student produced (or could say) and show a natural B1/B2-appropriate English upgrade.`;

  const contents = hasAudio
    ? {
        parts: [
          {
            inlineData: {
              mimeType: params.audioMimeType!,
              data: params.audioBase64!,
            },
          },
          { text: promptText },
        ],
      }
    : promptText;

  const response = await ai.models.generateContent({
    model: MODEL_NAME,
    contents,
    config: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          recognizedTranscriptEn: { type: Type.STRING },
          overallFeedbackHe: { type: Type.STRING },
          pronunciationFeedback: {
            type: Type.OBJECT,
            properties: {
              assessedFromAudio: { type: Type.BOOLEAN },
              scoreLabelHe: { type: Type.STRING },
              assessmentHe: { type: Type.STRING },
              wordsToPractice: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    word: { type: Type.STRING },
                    tipHe: { type: Type.STRING },
                  },
                  required: ['word', 'tipHe'],
                },
              },
            },
            required: ['assessedFromAudio', 'scoreLabelHe', 'assessmentHe', 'wordsToPractice'],
          },
          grammarFeedback: {
            type: Type.OBJECT,
            properties: {
              scoreLabelHe: { type: Type.STRING },
              assessmentHe: { type: Type.STRING },
              corrections: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    original: { type: Type.STRING },
                    corrected: { type: Type.STRING },
                    ruleHe: { type: Type.STRING },
                  },
                  required: ['original', 'corrected', 'ruleHe'],
                },
              },
            },
            required: ['scoreLabelHe', 'assessmentHe', 'corrections'],
          },
          cobeCriteria: {
            type: Type.OBJECT,
            properties: {
              contentHe: { type: Type.STRING },
              vocabularyHe: { type: Type.STRING },
              fluencyHe: { type: Type.STRING },
            },
            required: ['contentHe', 'vocabularyHe', 'fluencyHe'],
          },
          upgradedSentenceEn: { type: Type.STRING },
        },
        required: [
          'recognizedTranscriptEn',
          'overallFeedbackHe',
          'pronunciationFeedback',
          'grammarFeedback',
          'cobeCriteria',
          'upgradedSentenceEn',
        ],
      },
    },
  });

  const raw = (response.text ?? '{}').trim();
  return JSON.parse(raw) as SpeakingEvaluationResult;
}
