import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Compass,
  ExternalLink,
  HelpCircle,
  Lightbulb,
  RefreshCw,
  RotateCcw,
  Sparkles,
  Volume2,
  AlertCircle,
} from 'lucide-react';
import type {
  DifficultyLevel,
  GradeLevel,
  MicroLearningUnit,
  PracticeExercise,
  QuizSubmission,
  TeacherReviewStatus,
} from '../types/curriculum';
import {
  checkExerciseAnswer,
  DIFFICULTY_LABELS,
  DOMAIN_LABELS,
  ERROR_CATEGORY_LABELS,
  generateAiTutorPrompt,
  speakEnglishText,
} from '../utils/tutorPrompt';
import { ContinueLearningWithAi } from './ContinueLearningWithAi';
import { ExerciseCard } from './ExerciseCard';

interface MicroUnitPlayerProps {
  unit: MicroLearningUnit;
  selectedGrade: GradeLevel;
  selectedLevel: DifficultyLevel;
  onChangeGrade: (grade: GradeLevel) => void;
  onChangeLevel: (level: DifficultyLevel) => void;
  onBack: () => void;
  onQuizSubmitted: (submission: Omit<QuizSubmission, 'id' | 'submittedAt'>) => Promise<void>;
  onSaveDiagnostic: (unitId: string, level: DifficultyLevel) => void;
  onAskAiMistake: (details: { questionEn: string; studentAnswer: string; correctAnswer: string }) => void;
  onOpenAiSession: (unit: MicroLearningUnit) => void;
  unitStatus?: TeacherReviewStatus;
  teacherNoteHe?: string;
}

type UnitTab = 'learn' | 'prompt' | 'practice' | 'quiz';

export const MicroUnitPlayer: React.FC<MicroUnitPlayerProps> = ({
  unit,
  selectedGrade,
  selectedLevel,
  onChangeGrade,
  onChangeLevel,
  onBack,
  onQuizSubmitted,
  onSaveDiagnostic,
  onAskAiMistake,
  onOpenAiSession,
  unitStatus,
  teacherNoteHe,
}) => {
  const [activeTab, setActiveTab] = useState<UnitTab>('learn');
  const [showDiagnostic, setShowDiagnostic] = useState(false);
  const [diagAnswers, setDiagAnswers] = useState<Record<string, number>>({});
  const [diagResultLevel, setDiagResultLevel] = useState<DifficultyLevel | null>(null);

  // Interactive Quiz State (1 question at a time, never shows answer before submission)
  const [quizQuestions, setQuizQuestions] = useState<PracticeExercise[]>(unit.finalQuiz[selectedLevel]);
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizInput, setQuizInput] = useState('');
  const [quizChecked, setQuizChecked] = useState<{
    checked: boolean;
    isCorrect: boolean;
    submittedAnswer: string;
  } | null>(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizMistakes, setQuizMistakes] = useState<
    { questionEn: string; userAnswer: string; correctAnswer: string; errorCategory: string }[]
  >([]);
  const [quizFinished, setQuizFinished] = useState(false);
  const [studentNameInput, setStudentNameInput] = useState('');
  const [submittingQuiz, setSubmittingQuiz] = useState(false);
  const [quizSubmittedOk, setQuizSubmittedOk] = useState(false);
  const [generatingFreshQuiz, setGeneratingFreshQuiz] = useState(false);
  const [quizGenError, setQuizGenError] = useState<string | null>(null);

  // Sync quiz questions when level or unit changes
  React.useEffect(() => {
    setQuizQuestions(unit.finalQuiz[selectedLevel]);
    resetQuizState(unit.finalQuiz[selectedLevel]);
  }, [unit.id, selectedLevel]);

  const resetQuizState = (questionsList?: PracticeExercise[]) => {
    if (questionsList) setQuizQuestions(questionsList);
    setQuizIndex(0);
    setQuizInput('');
    setQuizChecked(null);
    setQuizScore(0);
    setQuizMistakes([]);
    setQuizFinished(false);
    setQuizSubmittedOk(false);
    setQuizGenError(null);
  };

  const explanation = unit.explanations[selectedLevel];
  const practiceList = unit.guidedPractice[selectedLevel];

  const tutorPrompt = useMemo(
    () => generateAiTutorPrompt(unit, selectedGrade, selectedLevel),
    [unit, selectedGrade, selectedLevel]
  );

  const handleEvaluateDiagnostic = () => {
    let score = 0;
    unit.diagnosticQuestions.forEach((dq) => {
      if (diagAnswers[dq.id] === dq.correctIndex) score += 1;
    });
    const ratio = unit.diagnosticQuestions.length > 0 ? score / unit.diagnosticQuestions.length : 0;
    const recommended: DifficultyLevel = ratio >= 0.8 ? 'advanced' : ratio >= 0.45 ? 'standard' : 'foundation';
    setDiagResultLevel(recommended);
    onChangeLevel(recommended);
    onSaveDiagnostic(unit.id, recommended);
  };

  const currentQuizQ = quizQuestions[quizIndex];

  const handleCheckQuizQuestion = () => {
    if (!currentQuizQ || !quizInput.trim()) return;
    const isCorrect = checkExerciseAnswer(
      quizInput,
      currentQuizQ.correctAnswer,
      currentQuizQ.acceptedAlternatives
    );
    setQuizChecked({ checked: true, isCorrect, submittedAnswer: quizInput });
    if (isCorrect) {
      setQuizScore((s) => s + 1);
    } else {
      setQuizMistakes((prev) => [
        ...prev,
        {
          questionEn: currentQuizQ.promptEn,
          userAnswer: quizInput,
          correctAnswer: currentQuizQ.correctAnswer,
          errorCategory: currentQuizQ.errorCategory,
        },
      ]);
    }
  };

  const handleRetryQuizQuestion = () => {
    // Allow trying again only if they want a fresh attempt before advancing; adjust score/mistakes cleanly
    if (quizChecked && !quizChecked.isCorrect) {
      setQuizMistakes((prev) => prev.slice(0, -1));
    } else if (quizChecked && quizChecked.isCorrect) {
      setQuizScore((s) => Math.max(0, s - 1));
    }
    setQuizInput('');
    setQuizChecked(null);
  };

  const handleNextQuizQuestion = async () => {
    if (quizIndex + 1 < quizQuestions.length) {
      setQuizIndex((i) => i + 1);
      setQuizInput('');
      setQuizChecked(null);
    } else {
      setQuizFinished(true);
      setSubmittingQuiz(true);
      try {
        await onQuizSubmitted({
          studentName: studentNameInput.trim() || 'תלמיד/ה עצמאי/ת',
          grade: selectedGrade,
          unitId: unit.id,
          unitTitleHe: unit.titleHe,
          level: selectedLevel,
          score: quizScore,
          total: quizQuestions.length,
          mistakes: quizMistakes,
        });
        setQuizSubmittedOk(true);
      } finally {
        setSubmittingQuiz(false);
      }
    }
  };

  const handleGenerateFreshQuiz = async () => {
    setGeneratingFreshQuiz(true);
    setQuizGenError(null);
    try {
      const res = await fetch('/api/ai/generate-quiz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          unitTitleEn: unit.titleEn,
          unitTitleHe: unit.titleHe,
          grade: selectedGrade,
          level: selectedLevel,
          objectiveHe: unit.learningObjectiveHe,
          count: 5,
        }),
      });
      const data = await res.json();
      if (!res.ok || !Array.isArray(data.questions) || data.questions.length === 0) {
        throw new Error(data.error || 'לא ניתן היה ליצור שאלון חדש.');
      }
      resetQuizState(data.questions);
    } catch (err) {
      setQuizGenError(err instanceof Error ? err.message : 'שגיאה ביצירת שאלון חדש.');
    } finally {
      setGeneratingFreshQuiz(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Unit Header & Differentiation Controls */}
      <div className="no-print bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBack}
            className="min-h-[40px] px-3 rounded-lg text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 flex items-center gap-1.5 cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" />
            <span>חזרה ליחידות ולמפה</span>
          </button>

          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span>{DOMAIN_LABELS[unit.domain]}</span>
            <span aria-hidden="true">·</span>
            <span className="font-en">CEFR {unit.cefrLevel}</span>
            <span aria-hidden="true">·</span>
            <span>{unit.estimatedMinutes} דקות</span>
            {unitStatus && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-emerald-700 font-medium">
                  {unitStatus === 'verified' ? 'תוכן מאומת' : unitStatus === 'edited' ? 'עודכן ע״י מורה' : 'ממתין לבדיקה'}
                </span>
              </>
            )}
          </div>
        </div>

        <div className="space-y-2">
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 text-balance">{unit.titleHe}</h1>
          <p className="font-en text-sm text-slate-600">{unit.titleEn}</p>
          {unit.bagrutTag && <p className="text-xs font-semibold text-blue-800">{unit.bagrutTag}</p>}
          {teacherNoteHe && (
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 text-xs sm:text-sm text-blue-950">
              <span className="font-semibold">דגש מורה: </span>
              {teacherNoteHe}
            </div>
          )}
        </div>

        {/* Grade & Level Switcher + Diagnostic Button */}
        <div className="pt-3 border-t border-slate-100 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-slate-600">רמת קושי (ניתן למעבר חופשי):</span>
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
              {(['foundation', 'standard', 'advanced'] as DifficultyLevel[]).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => onChangeLevel(lvl)}
                  className={`min-h-[38px] px-3 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedLevel === lvl
                      ? 'bg-blue-700 text-white shadow-xs'
                      : 'text-slate-700 hover:text-slate-900'
                  }`}
                >
                  {DIFFICULTY_LABELS[lvl].shortHe}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <label className="text-xs text-slate-600 flex items-center gap-1.5">
              <span>כיתה:</span>
              <select
                value={selectedGrade}
                onChange={(e) => onChangeGrade(Number(e.target.value) as GradeLevel)}
                className="min-h-[38px] px-2.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-800"
              >
                {[7, 8, 9, 10, 11, 12].map((g) => (
                  <option key={g} value={g}>
                    כיתה {g}
                  </option>
                ))}
              </select>
            </label>

            <button
              type="button"
              onClick={() => setShowDiagnostic((v) => !v)}
              className="min-h-[38px] px-3.5 rounded-xl border border-slate-200 text-xs font-medium text-slate-800 hover:bg-slate-50 flex items-center gap-1.5 cursor-pointer"
            >
              <Compass className="w-3.5 h-3.5 text-blue-700" />
              <span>אבחון קצר לבחירת נקודת התחלה</span>
            </button>

            <button
              type="button"
              onClick={() => onOpenAiSession(unit)}
              className="min-h-[38px] px-3.5 rounded-xl bg-slate-900 text-white text-xs font-medium hover:bg-slate-800 flex items-center gap-1.5 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>סוכן AI ביחידה זו</span>
            </button>
          </div>
        </div>

        {/* Inline Diagnostic Placement Panel */}
        {showDiagnostic && (
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 sm:p-5 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-sm font-bold text-slate-900">בדיקת מיקום קצרה (ללא תיוג קבוע)</h3>
                <p className="text-xs text-slate-600">
                  ענו על 3 השאלות הקצרות כדי שנמליץ לכם מאיזו רמה כדאי להתחיל — תמיד תוכלו לעבור בין הרמות בכל רגע.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowDiagnostic(false)}
                className="text-xs text-slate-500 hover:text-slate-900"
              >
                סגירה
              </button>
            </div>

            <div className="space-y-3">
              {unit.diagnosticQuestions.map((dq, idx) => (
                <div key={dq.id} className="bg-white border border-slate-200 rounded-xl p-3.5 space-y-2">
                  <div className="font-en text-sm font-medium text-slate-900">
                    {idx + 1}. {dq.questionEn}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2" dir="ltr">
                    {dq.options.map((opt, optIdx) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setDiagAnswers((prev) => ({ ...prev, [dq.id]: optIdx }))}
                        className={`font-en min-h-[40px] px-3 py-1.5 rounded-lg border text-left text-xs transition-colors cursor-pointer ${
                          diagAnswers[dq.id] === optIdx
                            ? 'border-blue-700 bg-blue-50 text-blue-900 font-semibold'
                            : 'border-slate-200 hover:bg-slate-50 text-slate-800'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleEvaluateDiagnostic}
                className="min-h-[42px] px-4 py-2 rounded-xl bg-blue-700 text-white text-xs sm:text-sm font-medium hover:bg-blue-800 cursor-pointer"
              >
                המליצו לי על נקודת התחלה
              </button>
              {diagResultLevel && (
                <span className="text-sm font-medium text-emerald-800">
                  המלצה: להתחיל ב{DIFFICULTY_LABELS[diagResultLevel].he} (הרמה הוחלה אוטומטית).
                </span>
              )}
            </div>
          </div>
        )}

        {/* Section Tabs inside Unit */}
        <div className="flex items-center gap-1.5 overflow-x-auto pt-2 border-t border-slate-100">
          {(
            [
              { id: 'learn', label: 'א-ב. מטרה והסבר', icon: BookOpen },
              { id: 'prompt', label: 'ג. המשך למידה עם AI', icon: Sparkles },
              { id: 'practice', label: 'ד. תרגול מודרך', icon: Lightbulb },
              { id: 'quiz', label: 'ה. בוחן סיום', icon: Award },
            ] as { id: UnitTab; label: string; icon: React.ComponentType<{ className?: string }> }[]
          ).map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[42px] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active ? 'bg-blue-700 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: A. Learning Objective + B. Short Differentiated Explanation */}
      {activeTab === 'learn' && (
        <div className="space-y-6">
          {/* A. Learning Objective */}
          <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-3">
            <div className="text-xs font-semibold text-blue-700">א. מטרת הלמידה (Learning Objective)</div>
            <p className="text-base sm:text-lg font-medium text-slate-900 leading-relaxed">
              {unit.learningObjectiveHe}
            </p>
            <div className="font-en bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-sm text-slate-800">
              <span className="font-semibold">Can-Do Target: </span>
              {unit.canDoEn}
            </div>
            <div className="pt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 border-t border-slate-100">
              <div className="flex items-center gap-1.5">
                {unit.source.verificationState === 'verified' ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
                )}
                <span>
                  מקור: {unit.source.documentName} · {unit.source.section}
                </span>
              </div>
              <a
                href={unit.source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 hover:underline flex items-center gap-1"
              >
                <span>קישור למסמך</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </section>

          {/* B. Short Differentiated Explanation */}
          <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs font-semibold text-blue-700">
                ב. הסבר ממוקד — {DIFFICULTY_LABELS[selectedLevel].he}
              </div>
              <span className="text-xs text-slate-500">{DIFFICULTY_LABELS[selectedLevel].descHe}</span>
            </div>

            <p className="text-sm sm:text-base text-slate-800 leading-relaxed">{explanation.summaryHe}</p>

            <div className="font-en bg-slate-900 text-slate-100 rounded-xl p-4 text-sm sm:text-base leading-relaxed">
              {explanation.explanationEn}
            </div>

            {explanation.supportNotesHe.length > 0 && (
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
                <div className="text-xs font-bold text-slate-800">נקודות מפתח בעברית פשוטה:</div>
                <ul className="space-y-1.5 text-sm text-slate-700">
                  {explanation.supportNotesHe.map((note, idx) => (
                    <li key={idx}>• {note}</li>
                  ))}
                </ul>
              </div>
            )}

            {explanation.wordBank && explanation.wordBank.length > 0 && (
              <div className="space-y-2">
                <div className="text-xs font-bold text-slate-700">מחסן מילים שימושיות (Word Bank):</div>
                <div className="flex flex-wrap gap-2" dir="ltr">
                  {explanation.wordBank.map((word) => (
                    <button
                      key={word}
                      type="button"
                      onClick={() => speakEnglishText(word)}
                      className="font-en px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-sm text-slate-800 hover:bg-blue-50 flex items-center gap-1.5 cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5 text-blue-700" />
                      <span>{word}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {explanation.table && (
              <div className="overflow-x-auto border border-slate-200 rounded-xl">
                <table className="w-full text-sm text-right">
                  <thead className="bg-slate-100 text-slate-800">
                    <tr>
                      {explanation.table.headers.map((h) => (
                        <th key={h} className="px-4 py-2.5 font-semibold border-b border-slate-200">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {explanation.table.rows.map((row, idx) => (
                      <tr key={idx} className="bg-white">
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} className={`px-4 py-2.5 ${cIdx === row.length - 1 ? 'font-en' : ''}`}>
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Clear Examples with Audio */}
            <div className="space-y-2.5">
              <div className="text-xs font-bold text-slate-700">דוגמאות ברורות (לחצו להאזנה באנגלית):</div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {explanation.examples.map((ex, idx) => (
                  <div key={idx} className="border border-slate-200 rounded-xl p-4 space-y-1.5 bg-white">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-en text-sm sm:text-base font-medium text-slate-900">{ex.en}</p>
                      <button
                        type="button"
                        onClick={() => speakEnglishText(ex.en)}
                        aria-label="השמעת משפט באנגלית"
                        className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg bg-slate-100 hover:bg-blue-50 text-blue-700 shrink-0 cursor-pointer"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600">{ex.he}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Common Mistakes */}
            <div className="space-y-2.5">
              <div className="text-xs font-bold text-rose-800">טעויות נפוצות של דוברי עברית (שימו לב!):</div>
              <div className="space-y-2.5">
                {explanation.commonMistakes.map((cm, idx) => (
                  <div key={idx} className="border border-slate-200 rounded-xl p-4 bg-slate-50 space-y-1.5">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 font-en text-sm">
                      <span className="text-rose-700 line-through">{cm.wrong}</span>
                      <span className="hidden sm:inline text-slate-400">→</span>
                      <span className="text-emerald-800 font-semibold">{cm.right}</span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-700">{cm.reasonHe}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveTab('practice')}
                className="min-h-[44px] px-5 py-2.5 rounded-xl bg-blue-700 text-white text-sm font-medium hover:bg-blue-800 cursor-pointer"
              >
                המשיכו לתרגול מודרך ←
              </button>
            </div>
          </section>

          <ContinueLearningWithAi
            promptText={tutorPrompt}
            grade={selectedGrade}
            level={selectedLevel}
            compact
          />
        </div>
      )}

      {/* TAB 2: C. Continue learning with AI (Prompt stored internally, hidden behind action buttons) */}
      {activeTab === 'prompt' && (
        <ContinueLearningWithAi
          promptText={tutorPrompt}
          grade={selectedGrade}
          level={selectedLevel}
        />
      )}

      {/* TAB 3: D. Guided Practice */}
      {activeTab === 'practice' && (
        <div className="space-y-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="text-xs font-semibold text-blue-700">ד. תרגול מודרך מגוון</div>
              <p className="text-sm text-slate-700">
                פתרו בקצב שלכם וקבלו משוב מיידי והסבר לכל טעות ({DIFFICULTY_LABELS[selectedLevel].shortHe}).
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveTab('quiz')}
              className="min-h-[42px] px-4 py-2 rounded-xl bg-slate-900 text-white text-xs sm:text-sm font-medium hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
            >
              מעבר לבוחן הסיום ←
            </button>
          </div>

          {practiceList.map((ex, idx) => (
            <ExerciseCard
              key={`${selectedLevel}-${ex.id}`}
              exercise={ex}
              indexNumber={idx + 1}
              onAskAiMistake={onAskAiMistake}
            />
          ))}
        </div>
      )}

      {/* TAB 4: E. Interactive Final Quiz (One Question at a Time) */}
      {activeTab === 'quiz' && (
        <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
            <div>
              <div className="text-xs font-semibold text-blue-700">ה. בוחן סיום אינטראקטיבי</div>
              <h2 className="text-lg font-bold text-slate-900">שאלה אחת בכל פעם · ללא גילוי מוקדם</h2>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="text"
                value={studentNameInput}
                onChange={(e) => setStudentNameInput(e.target.value)}
                placeholder="שם התלמיד/ה (לשמירה בדוח)"
                className="min-h-[40px] px-3 rounded-xl border border-slate-200 text-xs sm:text-sm w-44 sm:w-52"
              />
            </div>
          </div>

          {!quizFinished && currentQuizQ ? (
            <div className="space-y-4">
              {/* Progress Indicator */}
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>
                  שאלה <span className="font-bold text-slate-900 tabular-nums">{quizIndex + 1}</span> מתוך{' '}
                  <span className="tabular-nums">{quizQuestions.length}</span>
                </span>
                <span className="tabular-nums">ניקוד מצטבר: {quizScore}</span>
              </div>
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-blue-700 transition-all duration-200"
                  style={{ width: `${((quizIndex + (quizChecked ? 1 : 0)) / quizQuestions.length) * 100}%` }}
                />
              </div>

              <div className="space-y-3 pt-2">
                <p className="text-base font-semibold text-slate-900">{currentQuizQ.promptHe}</p>
                <div className="font-en bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm sm:text-base text-slate-900 font-medium">
                  {currentQuizQ.promptEn}
                </div>

                {currentQuizQ.type === 'mcq' && currentQuizQ.options ? (
                  <div className="grid grid-cols-1 gap-2" dir="ltr">
                    {currentQuizQ.options.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        disabled={Boolean(quizChecked)}
                        onClick={() => setQuizInput(opt)}
                        className={`font-en min-h-[46px] px-4 py-2.5 rounded-xl border text-left text-sm transition-colors cursor-pointer ${
                          quizInput === opt
                            ? 'border-blue-700 bg-blue-50 text-blue-900 font-semibold'
                            : 'border-slate-200 hover:bg-slate-50 text-slate-800'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                ) : (
                  <input
                    type="text"
                    dir="ltr"
                    disabled={Boolean(quizChecked)}
                    value={quizInput}
                    onChange={(e) => setQuizInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !quizChecked && quizInput.trim()) handleCheckQuizQuestion();
                    }}
                    placeholder="Type your answer in English..."
                    className="font-en w-full min-h-[46px] px-4 py-2.5 rounded-xl border border-slate-300 text-sm sm:text-base"
                  />
                )}
              </div>

              {!quizChecked ? (
                <button
                  type="button"
                  disabled={!quizInput.trim()}
                  onClick={handleCheckQuizQuestion}
                  className="min-h-[46px] px-6 py-2.5 rounded-xl bg-blue-700 text-white text-sm font-medium hover:bg-blue-800 disabled:opacity-40 cursor-pointer"
                >
                  שליחת תשובה
                </button>
              ) : (
                <div className="space-y-4">
                  <div
                    className={`rounded-xl p-4 border space-y-2 ${
                      quizChecked.isCorrect
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                        : 'bg-rose-50 border-rose-200 text-rose-950'
                    }`}
                  >
                    <div className="font-semibold text-sm flex items-center gap-2">
                      {quizChecked.isCorrect ? (
                        <>
                          <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                          <span>כל הכבוד! תשובה נכונה</span>
                        </>
                      ) : (
                        <>
                          <AlertCircle className="w-4 h-4 text-rose-700" />
                          <span>תשובה שגויה — הנה ההסבר:</span>
                        </>
                      )}
                    </div>
                    <p className="text-sm leading-relaxed">{currentQuizQ.explanationHe}</p>
                    {!quizChecked.isCorrect && (
                      <div className="text-xs">
                        תשובה נכונה: <span className="font-en font-bold">{currentQuizQ.correctAnswer}</span>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={handleNextQuizQuestion}
                      className="min-h-[44px] px-5 py-2 rounded-xl bg-blue-700 text-white text-sm font-medium hover:bg-blue-800 cursor-pointer"
                    >
                      {quizIndex + 1 < quizQuestions.length ? 'לשאלה הבאה ←' : 'סיום וצפייה בציון'}
                    </button>

                    <button
                      type="button"
                      onClick={handleRetryQuizQuestion}
                      className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-200 text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-1.5 cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>ניסיון חוזר בשאלה זו</span>
                    </button>

                    {!quizChecked.isCorrect && (
                      <button
                        type="button"
                        onClick={() =>
                          onAskAiMistake({
                            questionEn: currentQuizQ.promptEn,
                            studentAnswer: quizChecked.submittedAnswer,
                            correctAnswer: currentQuizQ.correctAnswer,
                          })
                        }
                        className="min-h-[44px] px-4 py-2 rounded-xl border border-rose-200 bg-rose-50 text-rose-900 text-xs sm:text-sm font-medium hover:bg-rose-100 flex items-center gap-1.5 cursor-pointer"
                      >
                        <HelpCircle className="w-4 h-4" />
                        <span>עזרו לי להבין את הטעות</span>
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* Quiz Completion Summary & Mistake Review */
            <div className="space-y-6">
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-xs text-slate-500">סיכום הבוחן · {DIFFICULTY_LABELS[selectedLevel].shortHe}</div>
                  <div className="text-2xl font-bold text-slate-900 tabular-nums mt-1">
                    ציון סופי: {quizScore} / {quizQuestions.length} ({Math.round((quizScore / quizQuestions.length) * 100)}%)
                  </div>
                  <p className="text-xs text-slate-600 mt-1">
                    {submittingQuiz
                      ? 'שומר תוצאות לדוח ההתקדמות...'
                      : quizSubmittedOk
                        ? 'התוצאות נשמרו במעקב ההתקדמות ובאזור המורה.'
                        : ''}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => resetQuizState(unit.finalQuiz[selectedLevel])}
                    className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 bg-white text-sm font-medium text-slate-800 hover:bg-slate-50 flex items-center gap-1.5 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>חזרה על הבוחן</span>
                  </button>

                  <button
                    type="button"
                    disabled={generatingFreshQuiz}
                    onClick={handleGenerateFreshQuiz}
                    className="min-h-[44px] px-4 py-2 rounded-xl bg-blue-700 text-white text-sm font-medium hover:bg-blue-800 disabled:opacity-50 flex items-center gap-1.5 cursor-pointer"
                  >
                    <RefreshCw className={`w-4 h-4 ${generatingFreshQuiz ? 'animate-spin' : ''}`} />
                    <span>{generatingFreshQuiz ? 'יוצר שאלות חדשות...' : 'שאלון חדש (שאלות חדשות)'}</span>
                  </button>
                </div>
              </div>

              {quizGenError && (
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs sm:text-sm text-amber-900">
                  {quizGenError}
                </div>
              )}

              {quizMistakes.length > 0 ? (
                <div className="space-y-3">
                  <h3 className="text-sm font-bold text-slate-900">סקירת טעויות ומיקוד לחיזוק:</h3>
                  {quizMistakes.map((m, idx) => (
                    <div key={idx} className="border border-slate-200 rounded-xl p-4 space-y-2 bg-white">
                      <div className="text-xs font-semibold text-rose-700">
                        תחום לחיזוק: {ERROR_CATEGORY_LABELS[m.errorCategory] || m.errorCategory}
                      </div>
                      <div className="font-en text-sm font-medium text-slate-900">{m.questionEn}</div>
                      <div className="flex flex-wrap gap-4 text-xs">
                        <span className="text-rose-700 font-en">תשובתך: {m.userAnswer}</span>
                        <span className="text-emerald-700 font-en font-semibold">תשובה נכונה: {m.correctAnswer}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          onAskAiMistake({
                            questionEn: m.questionEn,
                            studentAnswer: m.userAnswer,
                            correctAnswer: m.correctAnswer,
                          })
                        }
                        className="text-xs font-medium text-blue-700 hover:underline flex items-center gap-1 cursor-pointer"
                      >
                        <HelpCircle className="w-3.5 h-3.5" />
                        <span>תרגול חוזר והסבר עם סוכן AI</span>
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-sm text-emerald-900">
                  עניתם נכון על כל השאלות בבוחן זה! זכרו כי שליטה אמיתית נבדקת לאורך זמן — מומלץ לנסות גם את השאלון החדש או לעבור לרמה הבאה.
                </div>
              )}
            </div>
          )}
        </section>
      )}
    </div>
  );
};
