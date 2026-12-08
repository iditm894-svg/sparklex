import { useCallback, useEffect, useMemo, useState } from 'react';
import { CurriculumMapView } from './components/CurriculumMapView';
import { LanguageSkillsHub } from './components/LanguageSkillsHub';
import { MicroUnitPlayer } from './components/MicroUnitPlayer';
import { PersonalAiAgentModal } from './components/PersonalAiAgentModal';
import {
  HighSchool5PtView,
  HomeLandingView,
  JuniorHighView,
  PracticeQuizzesView,
} from './components/PracticeAndPathwaysViews';
import { StudentHubAndProgress } from './components/StudentHubAndProgress';
import { TeacherDashboard } from './components/TeacherDashboard';
import { TopNavAndMobileBar, type NavSectionId } from './components/TopNavAndMobileBar';
import { VocabularyTrainer } from './components/VocabularyTrainer';
import { BUILTIN_MICRO_UNITS } from './data/allUnits';
import type {
  DifficultyLevel,
  GradeLevel,
  MicroLearningUnit,
  PlatformStoreState,
  QuizSubmission,
  TeacherReviewStatus,
} from './types/curriculum';

const EMPTY_STORE: PlatformStoreState = {
  assignments: [],
  customUnits: [],
  unitOverrides: {},
  quizSubmissions: [],
  savedWords: [],
  diagnosticResults: {},
};

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSectionId>('home');
  const [selectedGrade, setSelectedGrade] = useState<GradeLevel>(8);
  const [selectedLevel, setSelectedLevel] = useState<DifficultyLevel>('standard');
  const [activeUnitId, setActiveUnitId] = useState<string | null>(null);
  const [teacherPreviewMode, setTeacherPreviewMode] = useState(false);

  const [store, setStore] = useState<PlatformStoreState>(EMPTY_STORE);
  const [stateError, setStateError] = useState<string | null>(null);

  // AI Personal Learning Agent Modal state
  const [agentOpen, setAgentOpen] = useState(false);
  const [agentUnitOverride, setAgentUnitOverride] = useState<MicroLearningUnit | undefined>(undefined);
  const [mistakeContext, setMistakeContext] = useState<{
    questionEn: string;
    studentAnswer: string;
    correctAnswer: string;
  } | null>(null);

  const loadStore = useCallback(async () => {
    try {
      const res = await fetch('/api/state');
      if (!res.ok) throw new Error('שגיאה בטעינת נתוני הלמידה');
      const data = (await res.json()) as PlatformStoreState;
      setStore(data);
      setStateError(null);
    } catch (err) {
      setStateError(err instanceof Error ? err.message : 'שגיאה בטעינת נתונים');
    }
  }, []);

  useEffect(() => {
    void loadStore();
  }, [loadStore]);

  // Support deep-link URL query parameters (?unit=...&grade=...&level=...)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const unitParam = params.get('unit');
    const gradeParam = Number(params.get('grade'));
    const levelParam = params.get('level');

    if (gradeParam >= 7 && gradeParam <= 12) {
      setSelectedGrade(gradeParam as GradeLevel);
    }
    if (levelParam === 'foundation' || levelParam === 'standard' || levelParam === 'advanced') {
      setSelectedLevel(levelParam);
    }
    if (unitParam) {
      setActiveUnitId(unitParam);
    }
  }, []);

  const allUnits = useMemo<MicroLearningUnit[]>(() => {
    return [...BUILTIN_MICRO_UNITS, ...(store.customUnits ?? [])];
  }, [store.customUnits]);

  const activeUnit = useMemo(() => {
    if (!activeUnitId) return undefined;
    return allUnits.find((u) => u.id === activeUnitId);
  }, [activeUnitId, allUnits]);

  const handleNavigate = (section: NavSectionId) => {
    setActiveUnitId(null);
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenUnit = (unitId: string, grade?: GradeLevel, level?: DifficultyLevel) => {
    const unit = allUnits.find((u) => u.id === unitId);
    if (!unit) return;
    if (grade) {
      setSelectedGrade(grade);
    } else if (!unit.grades.includes(selectedGrade)) {
      setSelectedGrade(unit.grades[0]);
    }
    if (level) {
      setSelectedLevel(level);
    }
    setActiveUnitId(unit.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleQuizSubmitted = async (submission: Omit<QuizSubmission, 'id' | 'submittedAt'>) => {
    const res = await fetch('/api/quiz-submissions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(submission),
    });
    if (res.ok) {
      const saved = (await res.json()) as QuizSubmission;
      setStore((prev) => ({
        ...prev,
        quizSubmissions: [saved, ...prev.quizSubmissions],
      }));
    }
  };

  const handleSaveDiagnostic = async (key: string, level: DifficultyLevel) => {
    const res = await fetch('/api/student/diagnostic', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ key, level }),
    });
    if (res.ok) {
      const diagnosticResults = (await res.json()) as Record<string, DifficultyLevel>;
      setStore((prev) => ({ ...prev, diagnosticResults }));
    }
  };

  const handleSaveWord = async (payload: {
    wordId: string;
    word: string;
    meaningHe: string;
    easeRating: 'hard' | 'medium' | 'easy';
    reviewCount: number;
  }) => {
    const res = await fetch('/api/student/saved-words', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      const savedWords = await res.json();
      setStore((prev) => ({ ...prev, savedWords }));
    }
  };

  const handleRemoveSavedWord = async (wordId: string) => {
    const res = await fetch(`/api/student/saved-words/${encodeURIComponent(wordId)}`, {
      method: 'DELETE',
    });
    if (res.ok) {
      const savedWords = await res.json();
      setStore((prev) => ({ ...prev, savedWords }));
    }
  };

  const handleCreateAssignment = async (payload: {
    unitId: string;
    unitTitleHe: string;
    targetGrade: GradeLevel;
    targetLevel: DifficultyLevel;
    teacherNoteHe: string;
    dueDate: string;
  }) => {
    const res = await fetch('/api/assignments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      const saved = await res.json();
      setStore((prev) => ({ ...prev, assignments: [saved, ...prev.assignments] }));
    }
  };

  const handleDeleteAssignment = async (id: string) => {
    const res = await fetch(`/api/assignments/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
    if (res.ok) {
      setStore((prev) => ({
        ...prev,
        assignments: prev.assignments.filter((a) => a.id !== id),
      }));
    }
  };

  const handleUpdateUnitStatus = async (
    unitId: string,
    status: TeacherReviewStatus,
    noteHe?: string,
    customObjectiveHe?: string
  ) => {
    const res = await fetch(`/api/unit-status/${encodeURIComponent(unitId)}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status, noteHe, customObjectiveHe }),
    });
    if (res.ok) {
      const unitOverrides = await res.json();
      setStore((prev) => ({ ...prev, unitOverrides }));
    }
  };

  const handleCreateCustomUnit = async (unit: Partial<MicroLearningUnit>) => {
    const res = await fetch('/api/custom-units', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(unit),
    });
    if (res.ok) {
      const saved = (await res.json()) as MicroLearningUnit;
      setStore((prev) => ({ ...prev, customUnits: [...prev.customUnits, saved] }));
    }
  };

  const handleAskAiMistake = (details: {
    questionEn: string;
    studentAnswer: string;
    correctAnswer: string;
  }) => {
    setAgentUnitOverride(activeUnit);
    setMistakeContext(details);
    setAgentOpen(true);
  };

  const handleOpenAgentSession = (unit?: MicroLearningUnit) => {
    setMistakeContext(null);
    setAgentUnitOverride(unit ?? activeUnit);
    setAgentOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 pb-20 lg:pb-10">
      <TopNavAndMobileBar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        selectedGrade={selectedGrade}
        teacherPreviewMode={teacherPreviewMode}
        onExitTeacherPreview={() => {
          setTeacherPreviewMode(false);
          setActiveUnitId(null);
          setActiveSection('teacher_dashboard');
        }}
        onOpenAgentModal={() => handleOpenAgentSession()}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {stateError && (
          <div className="mb-4 bg-rose-50 border border-rose-200 rounded-xl p-3 text-xs sm:text-sm text-rose-900">
            {stateError}
          </div>
        )}

        {activeUnit ? (
          <MicroUnitPlayer
            unit={activeUnit}
            selectedGrade={selectedGrade}
            selectedLevel={selectedLevel}
            onChangeGrade={setSelectedGrade}
            onChangeLevel={setSelectedLevel}
            onBack={() => setActiveUnitId(null)}
            onQuizSubmitted={handleQuizSubmitted}
            onSaveDiagnostic={handleSaveDiagnostic}
            onAskAiMistake={handleAskAiMistake}
            onOpenAiSession={(u) => handleOpenAgentSession(u)}
            unitStatus={store.unitOverrides[activeUnit.id]?.status}
            teacherNoteHe={store.unitOverrides[activeUnit.id]?.noteHe}
          />
        ) : activeSection === 'home' ? (
          <HomeLandingView
            selectedGrade={selectedGrade}
            selectedLevel={selectedLevel}
            onSelectGrade={setSelectedGrade}
            onSelectLevel={setSelectedLevel}
            units={allUnits}
            onOpenUnit={(id) => handleOpenUnit(id)}
            onNavigate={handleNavigate}
            onOpenAgentModal={() => handleOpenAgentSession()}
          />
        ) : activeSection === 'junior_high' ? (
          <JuniorHighView
            selectedGrade={selectedGrade}
            onSelectGrade={setSelectedGrade}
            units={allUnits}
            onOpenUnit={(id) => handleOpenUnit(id)}
          />
        ) : activeSection === 'high_school_5pt' ? (
          <HighSchool5PtView
            selectedGrade={selectedGrade}
            onSelectGrade={setSelectedGrade}
            units={allUnits}
            onOpenUnit={(id) => handleOpenUnit(id)}
          />
        ) : activeSection === 'curriculum_topics' ? (
          <CurriculumMapView
            selectedGrade={selectedGrade}
            onSelectGrade={setSelectedGrade}
            units={allUnits}
            onOpenUnit={(id) => handleOpenUnit(id)}
            modeFilter="all"
          />
        ) : activeSection === 'practice_quizzes' ? (
          <PracticeQuizzesView
            selectedGrade={selectedGrade}
            selectedLevel={selectedLevel}
            onSelectLevel={setSelectedLevel}
            units={allUnits}
            onOpenUnit={(id) => handleOpenUnit(id)}
            onSaveDiagnostic={handleSaveDiagnostic}
          />
        ) : activeSection === 'vocabulary' ? (
          <VocabularyTrainer
            selectedGrade={selectedGrade}
            savedWords={store.savedWords}
            onSaveWord={handleSaveWord}
            onRemoveSavedWord={handleRemoveSavedWord}
          />
        ) : activeSection === 'skills' ? (
          <LanguageSkillsHub
            selectedGrade={selectedGrade}
            selectedLevel={selectedLevel}
            onAskAiMistake={handleAskAiMistake}
          />
        ) : activeSection === 'student_hub' ? (
          <StudentHubAndProgress
            viewMode="student_hub"
            selectedGrade={selectedGrade}
            selectedLevel={selectedLevel}
            store={store}
            units={allUnits}
            onOpenUnit={handleOpenUnit}
            onOpenAgentModal={() => handleOpenAgentSession()}
            onAskAiMistake={handleAskAiMistake}
            onNavigateVocabulary={() => handleNavigate('vocabulary')}
          />
        ) : activeSection === 'progress' ? (
          <StudentHubAndProgress
            viewMode="progress"
            selectedGrade={selectedGrade}
            selectedLevel={selectedLevel}
            store={store}
            units={allUnits}
            onOpenUnit={handleOpenUnit}
            onOpenAgentModal={() => handleOpenAgentSession()}
            onAskAiMistake={handleAskAiMistake}
            onNavigateVocabulary={() => handleNavigate('vocabulary')}
          />
        ) : (
          <TeacherDashboard
            store={store}
            units={allUnits}
            onOpenUnit={handleOpenUnit}
            onCreateAssignment={handleCreateAssignment}
            onDeleteAssignment={handleDeleteAssignment}
            onUpdateUnitStatus={handleUpdateUnitStatus}
            onCreateCustomUnit={handleCreateCustomUnit}
            onEnterTeacherPreview={() => {
              setTeacherPreviewMode(true);
              setActiveUnitId(null);
              setActiveSection('student_hub');
            }}
          />
        )}
      </main>

      <PersonalAiAgentModal
        isOpen={agentOpen}
        onClose={() => {
          setAgentOpen(false);
          setMistakeContext(null);
        }}
        grade={selectedGrade}
        level={selectedLevel}
        activeUnit={agentUnitOverride}
        mistakeContext={mistakeContext}
      />
    </div>
  );
}
