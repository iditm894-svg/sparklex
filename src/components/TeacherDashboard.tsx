import React, { useMemo, useState } from 'react';
import {
  BarChart3,
  Check,
  CheckCircle2,
  Copy,
  Edit3,
  ExternalLink,
  Eye,
  Plus,
  Send,
  Share2,
  Trash2,
  X,
} from 'lucide-react';
import type {
  DifficultyLevel,
  GradeLevel,
  MicroLearningUnit,
  PlatformStoreState,
  SkillDomain,
  TeacherReviewStatus,
} from '../types/curriculum';
import {
  buildUnitShareUrl,
  buildWhatsAppShareUrl,
  DIFFICULTY_LABELS,
  DOMAIN_LABELS,
  ERROR_CATEGORY_LABELS,
  generateAiTutorPrompt,
} from '../utils/tutorPrompt';

interface TeacherDashboardProps {
  store: PlatformStoreState;
  units: MicroLearningUnit[];
  onOpenUnit: (unitId: string, grade?: GradeLevel, level?: DifficultyLevel) => void;
  onCreateAssignment: (payload: {
    unitId: string;
    unitTitleHe: string;
    targetGrade: GradeLevel;
    targetLevel: DifficultyLevel;
    teacherNoteHe: string;
    dueDate: string;
  }) => Promise<void>;
  onDeleteAssignment: (id: string) => Promise<void>;
  onUpdateUnitStatus: (
    unitId: string,
    status: TeacherReviewStatus,
    noteHe?: string,
    customObjectiveHe?: string
  ) => Promise<void>;
  onCreateCustomUnit: (unit: Partial<MicroLearningUnit>) => Promise<void>;
  onEnterTeacherPreview: () => void;
}

const STATUS_LABELS: Record<TeacherReviewStatus, string> = {
  verified: 'מאושר ע״י מורה',
  edited: 'נערך והותאם',
  pending_review: 'ממתין לבדיקה',
};

export const TeacherDashboard: React.FC<TeacherDashboardProps> = ({
  store,
  units,
  onOpenUnit,
  onCreateAssignment,
  onDeleteAssignment,
  onUpdateUnitStatus,
  onCreateCustomUnit,
  onEnterTeacherPreview,
}) => {
  const [activeTab, setActiveTab] = useState<'assign' | 'curriculum_review' | 'analytics' | 'custom_unit'>('assign');

  // Assign Form State
  const [assignUnitId, setAssignUnitId] = useState(units[0]?.id ?? '');
  const [assignGrade, setAssignGrade] = useState<GradeLevel>(8);
  const [assignLevel, setAssignLevel] = useState<DifficultyLevel>('standard');
  const [assignDueDate, setAssignDueDate] = useState('');
  const [assignNote, setAssignNote] = useState('');
  const [assignBusy, setAssignBusy] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Curriculum Edit / Status State
  const [editingUnitId, setEditingUnitId] = useState<string | null>(null);
  const [editStatus, setEditStatus] = useState<TeacherReviewStatus>('verified');
  const [editNote, setEditNote] = useState('');
  const [editObjective, setEditObjective] = useState('');
  const [reviewFilterGrade, setReviewFilterGrade] = useState<GradeLevel | 'all'>('all');

  // Custom Unit Form State
  const [customTitleHe, setCustomTitleHe] = useState('');
  const [customTitleEn, setCustomTitleEn] = useState('');
  const [customDomain, setCustomDomain] = useState<SkillDomain>('grammar');
  const [customGrades, setCustomGrades] = useState<GradeLevel[]>([9]);
  const [customObjective, setCustomObjective] = useState('');
  const [customExplanationHe, setCustomExplanationHe] = useState('');
  const [customExampleEn, setCustomExampleEn] = useState('');
  const [customQuizPromptEn, setCustomQuizPromptEn] = useState('');
  const [customQuizAnswer, setCustomQuizAnswer] = useState('');
  const [customUnitMsg, setCustomUnitMsg] = useState<string | null>(null);

  const selectedAssignUnit = units.find((u) => u.id === assignUnitId) ?? units[0];

  const handleCopyText = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(key);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleAssignSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAssignUnit) return;
    setAssignBusy(true);
    try {
      await onCreateAssignment({
        unitId: selectedAssignUnit.id,
        unitTitleHe: selectedAssignUnit.titleHe,
        targetGrade: assignGrade,
        targetLevel: assignLevel,
        teacherNoteHe: assignNote,
        dueDate: assignDueDate,
      });
      setAssignNote('');
    } finally {
      setAssignBusy(false);
    }
  };

  const openEditDrawer = (u: MicroLearningUnit) => {
    const existing = store.unitOverrides[u.id];
    setEditingUnitId(u.id);
    setEditStatus(existing?.status ?? 'verified');
    setEditNote(existing?.noteHe ?? '');
    setEditObjective(existing?.customObjectiveHe ?? u.learningObjectiveHe);
  };

  const handleSaveStatus = async () => {
    if (!editingUnitId) return;
    await onUpdateUnitStatus(editingUnitId, editStatus, editNote, editObjective);
    setEditingUnitId(null);
  };

  const handleCustomUnitSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customTitleHe.trim() || !customTitleEn.trim() || !customObjective.trim() || customGrades.length === 0) {
      return;
    }

    const sampleEx = {
      id: `custom-q-${Date.now()}`,
      type: 'fill_blank' as const,
      promptHe: 'השלימו את המשפט באנגלית לפי ההסבר:',
      promptEn: customQuizPromptEn.trim() || `Complete the sentence about ${customTitleEn.trim()}: I ___ every day.`,
      correctAnswer: customQuizAnswer.trim() || 'practice',
      explanationHe: customExplanationHe.trim() || customObjective.trim(),
      errorCategory: 'rule_application' as const,
      hintHe: 'היעזרו בכלל ובדוגמה בראש היחידה.',
    };

    const baseExp = {
      summaryHe: customExplanationHe.trim() || customObjective.trim(),
      explanationEn: customTitleEn.trim(),
      supportNotesHe: [customObjective.trim()],
      examples: [
        {
          en: customExampleEn.trim() || 'This custom example demonstrates the target structure.',
          he: customExplanationHe.trim() || 'משפט דוגמה מיחידת המורה.',
        },
      ],
      commonMistakes: [],
    };

    await onCreateCustomUnit({
      titleHe: customTitleHe.trim(),
      titleEn: customTitleEn.trim(),
      domain: customDomain,
      grades: customGrades,
      estimatedMinutes: 12,
      cefrLevel: customGrades[0] <= 9 ? 'A2+' : 'B1+',
      learningObjectiveHe: customObjective.trim(),
      canDoEn: `Can apply ${customTitleEn.trim()} accurately in guided and independent tasks.`,
      diagnosticQuestions: [
        {
          id: `cdiag-${Date.now()}`,
          questionEn: sampleEx.promptEn,
          options: [sampleEx.correctAnswer, 'other option', 'none'],
          correctIndex: 0,
          levelWeight: 'standard',
        },
      ],
      explanations: {
        foundation: baseExp,
        standard: baseExp,
        advanced: baseExp,
      },
      guidedPractice: {
        foundation: [sampleEx],
        standard: [sampleEx],
        advanced: [sampleEx],
      },
      finalQuiz: {
        foundation: [sampleEx],
        standard: [sampleEx],
        advanced: [sampleEx],
      },
      worksheets: {
        foundation: {
          titleHe: `דף עבודה: ${customTitleHe.trim()}`,
          instructionsHe: customObjective.trim(),
          questions: [
            {
              id: 'cw-1',
              typeLabelHe: 'השלמה',
              instructionHe: 'השלימו:',
              questionEn: sampleEx.promptEn,
              answerEn: sampleEx.correctAnswer,
            },
          ],
        },
        standard: {
          titleHe: `דף עבודה: ${customTitleHe.trim()}`,
          instructionsHe: customObjective.trim(),
          questions: [
            {
              id: 'cw-2',
              typeLabelHe: 'השלמה',
              instructionHe: 'השלימו:',
              questionEn: sampleEx.promptEn,
              answerEn: sampleEx.correctAnswer,
            },
          ],
        },
        advanced: {
          titleHe: `דף עבודה: ${customTitleHe.trim()}`,
          instructionsHe: customObjective.trim(),
          questions: [
            {
              id: 'cw-3',
              typeLabelHe: 'השלמה',
              instructionHe: 'השלימו:',
              questionEn: sampleEx.promptEn,
              answerEn: sampleEx.correctAnswer,
            },
          ],
        },
      },
    });

    setCustomTitleHe('');
    setCustomTitleEn('');
    setCustomObjective('');
    setCustomExplanationHe('');
    setCustomExampleEn('');
    setCustomQuizPromptEn('');
    setCustomQuizAnswer('');
    setCustomUnitMsg('היחידה החדשה נשמרה בהצלחה וזמינה כעת לשיוך לתלמידים (מפת תוכנית הלימודים הרשמית נשמרה ללא שינוי).');
  };

  // Analytics computed from store.quizSubmissions
  const analytics = useMemo(() => {
    const subs = store.quizSubmissions;
    const totalSubs = subs.length;
    const avgPct =
      totalSubs === 0
        ? 0
        : Math.round(
            subs.reduce((acc, s) => acc + (s.total > 0 ? (s.score / s.total) * 100 : 0), 0) / totalSubs
          );
    const errorCounts: Record<string, number> = {};
    const unitPerf: Record<string, { titleHe: string; count: number; totalPct: number }> = {};

    for (const s of subs) {
      const pct = s.total > 0 ? (s.score / s.total) * 100 : 0;
      if (!unitPerf[s.unitId]) {
        unitPerf[s.unitId] = { titleHe: s.unitTitleHe, count: 0, totalPct: 0 };
      }
      unitPerf[s.unitId].count += 1;
      unitPerf[s.unitId].totalPct += pct;

      for (const m of s.mistakes) {
        errorCounts[m.errorCategory] = (errorCounts[m.errorCategory] || 0) + 1;
      }
    }

    const sortedErrors = Object.entries(errorCounts).sort((a, b) => b[1] - a[1]);
    const strugglingUnits = Object.entries(unitPerf)
      .map(([id, v]) => ({ id, titleHe: v.titleHe, avg: Math.round(v.totalPct / v.count), count: v.count }))
      .sort((a, b) => a.avg - b.avg);

    return { totalSubs, avgPct, sortedErrors, strugglingUnits };
  }, [store.quizSubmissions]);

  const filteredReviewUnits = useMemo(() => {
    if (reviewFilterGrade === 'all') return units;
    return units.filter((u) => u.grades.includes(reviewFilterGrade));
  }, [reviewFilterGrade, units]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="text-xs text-slate-500">
            סביבת עבודה למורה · {units.length} יחידות פעילות · {store.assignments.length} מטלות משויכות
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
            אזור מורה — שיוך יחידות, מעקב קשיים ובקרת תוכנית לימודים
          </h1>
          <p className="text-sm text-slate-600">
            שייכו יחידות לפי כיתה ורמה, שתפו בקליק בווטסאפ או בקישור ישיר, צפו בטעויות נפוצות של תלמידים וצרו יחידות בית-ספריות.
          </p>
        </div>

        <button
          type="button"
          onClick={onEnterTeacherPreview}
          className="min-h-[44px] px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 flex items-center gap-2 shrink-0 cursor-pointer"
        >
          <Eye className="w-4 h-4" />
          <span>תצוגה מקדימה כתלמיד</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            { id: 'assign', label: 'שיוך משימות ושיתוף' },
            { id: 'analytics', label: `תוצאות תלמידים וקשיים (${store.quizSubmissions.length})` },
            { id: 'curriculum_review', label: 'סקירת יחידות, מקורות וסטטוס אימות' },
            { id: 'custom_unit', label: 'יצירת יחידה מותאמת אישית' },
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setActiveTab(t.id)}
            className={`min-h-[44px] px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
              activeTab === t.id
                ? 'bg-blue-700 text-white'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* TAB 1: ASSIGN & SHARE */}
      {activeTab === 'assign' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleAssignSubmit}
            className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-5 space-y-4"
          >
            <h2 className="text-base font-bold text-slate-900">שיוך יחידת למידה חדשה לתלמידים</h2>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-700">בחירת יחידה</label>
              <select
                value={assignUnitId}
                onChange={(e) => setAssignUnitId(e.target.value)}
                className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 text-sm text-slate-900 bg-white"
              >
                {units.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.titleHe} (כיתות {u.grades.join(', ')})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-700">כיתה</label>
                <select
                  value={assignGrade}
                  onChange={(e) => setAssignGrade(Number(e.target.value) as GradeLevel)}
                  className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 text-sm text-slate-900 bg-white"
                >
                  {[7, 8, 9, 10, 11, 12].map((g) => (
                    <option key={g} value={g}>
                      כיתה {g}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-700">רמת התאמה</label>
                <select
                  value={assignLevel}
                  onChange={(e) => setAssignLevel(e.target.value as DifficultyLevel)}
                  className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 text-sm text-slate-900 bg-white"
                >
                  <option value="foundation">בסיסי (Foundation)</option>
                  <option value="standard">רמת כיתה (Standard)</option>
                  <option value="advanced">מתקדם (Advanced)</option>
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-700">תאריך יעד (אופציונלי)</label>
              <input
                type="date"
                value={assignDueDate}
                onChange={(e) => setAssignDueDate(e.target.value)}
                className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 text-sm text-slate-900"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-700">הנחיית מורה לתלמידים</label>
              <textarea
                rows={3}
                value={assignNote}
                onChange={(e) => setAssignNote(e.target.value)}
                placeholder="לדוגמה: קראו את ההסבר, ענו על התרגול המודרך ובצעו את הבוחן המסכם עד יום חמישי."
                className="w-full p-3 rounded-xl border border-slate-300 text-sm text-slate-900"
              />
            </div>

            <button
              type="submit"
              disabled={assignBusy}
              className="w-full min-h-[46px] px-5 py-2.5 rounded-xl bg-blue-700 text-white text-sm font-medium hover:bg-blue-800 disabled:opacity-40 flex items-center justify-center gap-2 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>{assignBusy ? 'שומר משימה...' : 'שיוך המשימה לאזור התלמיד'}</span>
            </button>
          </form>

          {/* Active Assignments List */}
          <div className="lg:col-span-7 space-y-3">
            <h2 className="text-base font-bold text-slate-900">
              משימות משויכות פעילות ({store.assignments.length})
            </h2>

            {store.assignments.length === 0 ? (
              <div className="bg-white border border-slate-200 rounded-2xl p-6 text-sm text-slate-600">
                טרם שויכו משימות. צרו משימה ראשונה בטופס משמאל.
              </div>
            ) : (
              store.assignments.map((a) => {
                const shareUrl = buildUnitShareUrl(a.unitId, a.targetGrade, a.targetLevel);
                const unitObj = units.find((u) => u.id === a.unitId);
                const promptText = unitObj ? generateAiTutorPrompt(unitObj, a.targetGrade, a.targetLevel) : '';
                const waUrl = buildWhatsAppShareUrl(a.unitTitleHe, shareUrl, a.teacherNoteHe);

                return (
                  <div key={a.id} className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="text-xs text-slate-500">
                          כיתה {a.targetGrade} · {DIFFICULTY_LABELS[a.targetLevel].shortHe}
                          {a.dueDate ? ` · יעד: ${a.dueDate}` : ''}
                        </div>
                        <h3 className="text-base font-bold text-slate-900">{a.unitTitleHe}</h3>
                        {a.teacherNoteHe && <p className="text-xs sm:text-sm text-slate-700">{a.teacherNoteHe}</p>}
                      </div>

                      <button
                        type="button"
                        onClick={() => onDeleteAssignment(a.id)}
                        aria-label="מחיקת משימה"
                        className="min-h-[40px] min-w-[40px] rounded-xl text-slate-400 hover:text-rose-700 hover:bg-rose-50 flex items-center justify-center cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
                      <button
                        type="button"
                        onClick={() => onOpenUnit(a.unitId, a.targetGrade, a.targetLevel)}
                        className="min-h-[38px] px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-medium hover:bg-slate-800 cursor-pointer"
                      >
                        פתיחת היחידה
                      </button>
                      <button
                        type="button"
                        onClick={() => handleCopyText(shareUrl, `url-${a.id}`)}
                        className="min-h-[38px] px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-1.5 cursor-pointer"
                      >
                        {copiedId === `url-${a.id}` ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedId === `url-${a.id}` ? 'הקישור הועתק' : 'העתקת קישור ישיר'}</span>
                      </button>
                      {promptText && (
                        <button
                          type="button"
                          onClick={() => handleCopyText(promptText, `prompt-${a.id}`)}
                          className="min-h-[38px] px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-1.5 cursor-pointer"
                        >
                          {copiedId === `prompt-${a.id}` ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Copy className="w-3.5 h-3.5" />}
                          <span>{copiedId === `prompt-${a.id}` ? 'הפרומפט הועתק' : 'העתקת פרומפט AI'}</span>
                        </button>
                      )}
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[38px] px-3 py-1.5 rounded-lg border border-emerald-300 bg-emerald-50 text-xs font-medium text-emerald-900 hover:bg-emerald-100 flex items-center gap-1.5"
                      >
                        <Share2 className="w-3.5 h-3.5" />
                        <span>שיתוף בווטסאפ</span>
                      </a>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* TAB 2: STUDENT ANALYTICS */}
      {activeTab === 'analytics' && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 tabular-nums">
            <div className="bg-white border border-slate-200 rounded-2xl p-4">
              <div className="text-xs text-slate-500">סה״כ הגשות בחנים</div>
              <div className="text-2xl font-bold text-slate-900 mt-1">{analytics.totalSubs}</div>
            </div>
            <div className="bg-white border border-slate-200 rounded-2xl p-4">
              <div className="text-xs text-slate-500">ממוצע ציונים כיתתי/מצטבר</div>
              <div className="text-2xl font-bold text-blue-800 mt-1">{analytics.avgPct}%</div>
            </div>
            <div className="bg-white border border-slate-200 rounded-2xl p-4">
              <div className="text-xs text-slate-500">קטגוריית קושי מובילה</div>
              <div className="text-sm font-bold text-slate-900 mt-2">
                {analytics.sortedErrors[0]
                  ? ERROR_CATEGORY_LABELS[analytics.sortedErrors[0][0]] || analytics.sortedErrors[0][0]
                  : 'אין עדיין מספיק נתונים'}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
              <div className="flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-blue-700" />
                <h2 className="text-base font-bold text-slate-900">התפלגות סוגי טעויות</h2>
              </div>
              {analytics.sortedErrors.length === 0 ? (
                <p className="text-xs text-slate-500">לא תועדו טעויות בבחנים עד כה.</p>
              ) : (
                <div className="space-y-2.5">
                  {analytics.sortedErrors.map(([cat, count]) => (
                    <div key={cat} className="space-y-1 text-xs">
                      <div className="flex justify-between">
                        <span className="font-medium text-slate-800">{ERROR_CATEGORY_LABELS[cat] || cat}</span>
                        <span className="tabular-nums text-slate-600">{count} טעויות</span>
                      </div>
                      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-blue-700 rounded-full"
                          style={{ width: `${Math.min(100, count * 20)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {analytics.strugglingUnits.length > 0 && (
                <div className="pt-3 border-t border-slate-100 space-y-2">
                  <div className="text-xs font-semibold text-slate-700">יחידות לחיזוק לפי ממוצע ציונים:</div>
                  {analytics.strugglingUnits.map((u) => (
                    <div key={u.id} className="flex items-center justify-between text-xs py-1">
                      <span className="text-slate-800">{u.titleHe}</span>
                      <span className="tabular-nums font-semibold text-slate-900">{u.avg}% ({u.count} הגשות)</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
              <h2 className="text-base font-bold text-slate-900">הגשות תלמידים אחרונות</h2>
              <div className="space-y-3">
                {store.quizSubmissions.map((sub) => (
                  <div key={sub.id} className="border border-slate-200 rounded-xl p-3.5 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-bold text-slate-900">
                        {sub.studentName} · כיתה {sub.grade} · {DIFFICULTY_LABELS[sub.level].shortHe}
                      </span>
                      <span className="tabular-nums font-bold text-blue-800">
                        ציון: {sub.score}/{sub.total} ({Math.round((sub.score / sub.total) * 100)}%)
                      </span>
                    </div>
                    <div className="text-xs text-slate-600">{sub.unitTitleHe}</div>
                    {sub.mistakes.length > 0 && (
                      <div className="bg-slate-50 rounded-lg p-2.5 space-y-1 text-xs">
                        {sub.mistakes.map((m, idx) => (
                          <div key={idx} className="text-slate-700">
                            <span className="font-en font-medium" dir="ltr">{m.questionEn}</span> — תשובת תלמיד:{' '}
                            <span className="font-en text-rose-700" dir="ltr">{m.userAnswer}</span> (נכון:{' '}
                            <span className="font-en text-emerald-700" dir="ltr">{m.correctAnswer}</span>)
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: CURRICULUM & SOURCE VERIFICATION */}
      {activeTab === 'curriculum_review' && (
        <div className="space-y-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs sm:text-sm text-slate-700">
              ניהול בקרת איכות: סמנו יחידות כמאומתות מול דרישות משרד החינוך או התאימו הערות והגדרות לבית הספר.
            </div>
            <select
              value={reviewFilterGrade}
              onChange={(e) =>
                setReviewFilterGrade(e.target.value === 'all' ? 'all' : (Number(e.target.value) as GradeLevel))
              }
              className="min-h-[40px] px-3 rounded-xl border border-slate-300 text-xs sm:text-sm bg-white"
            >
              <option value="all">כל הכיתות (ז׳–י״ב)</option>
              {[7, 8, 9, 10, 11, 12].map((g) => (
                <option key={g} value={g}>
                  כיתה {g}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredReviewUnits.map((u) => {
              const override = store.unitOverrides[u.id];
              const status: TeacherReviewStatus = override?.status ?? 'verified';
              return (
                <div key={u.id} className="bg-white border border-slate-200 rounded-2xl p-4 space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-xs text-slate-500">
                        {DOMAIN_LABELS[u.domain]} · כיתות {u.grades.join(', ')} · {STATUS_LABELS[status]}
                        {u.isCustom ? ' · יחידת מורה מותאמת' : ''}
                      </div>
                      <h3 className="text-base font-bold text-slate-900 mt-0.5">{u.titleHe}</h3>
                      <p className="font-en text-xs text-slate-500" dir="ltr">
                        {u.titleEn}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => openEditDrawer(u)}
                      className="min-h-[38px] px-3 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-1 cursor-pointer shrink-0"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>עריכה / סטטוס</span>
                    </button>
                  </div>

                  <p className="text-xs text-slate-700">{override?.customObjectiveHe || u.learningObjectiveHe}</p>

                  {override?.noteHe && (
                    <div className="text-xs bg-blue-50 border border-blue-200 rounded-lg p-2 text-blue-900">
                      הערת מורה: {override.noteHe}
                    </div>
                  )}

                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                    <a
                      href={u.source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-700 hover:underline inline-flex items-center gap-1"
                    >
                      <span>{u.source.documentName}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                    <button
                      type="button"
                      onClick={() => onOpenUnit(u.id)}
                      className="text-slate-900 font-semibold hover:text-blue-700 cursor-pointer"
                    >
                      פתיחת יחידה →
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Inline Edit Modal */}
          {editingUnitId && (
            <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
              <div className="bg-white rounded-2xl max-w-lg w-full p-5 space-y-4 border border-slate-200 shadow-xl">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-slate-900">עדכון סטטוס אימות והערת מורה</h3>
                  <button
                    type="button"
                    onClick={() => setEditingUnitId(null)}
                    className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-slate-700">סטטוס תוכן</label>
                  <select
                    value={editStatus}
                    onChange={(e) => setEditStatus(e.target.value as TeacherReviewStatus)}
                    className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 text-sm bg-white"
                  >
                    <option value="verified">מאושר (Verified)</option>
                    <option value="edited">נערך והותאם (Edited)</option>
                    <option value="pending_review">ממתין לבדיקה (Pending Review)</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-slate-700">מטרת למידה מותאמת (אופציונלי)</label>
                  <textarea
                    rows={2}
                    value={editObjective}
                    onChange={(e) => setEditObjective(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-slate-700">הערת מורה לתלמידים ביחידה זו</label>
                  <textarea
                    rows={2}
                    value={editNote}
                    onChange={(e) => setEditNote(e.target.value)}
                    placeholder="למשל: שימו לב במיוחד לטבלת יוצאי הדופן..."
                    className="w-full p-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>

                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setEditingUnitId(null)}
                    className="min-h-[42px] px-4 rounded-xl border border-slate-300 text-sm text-slate-700 cursor-pointer"
                  >
                    ביטול
                  </button>
                  <button
                    type="button"
                    onClick={handleSaveStatus}
                    className="min-h-[42px] px-5 rounded-xl bg-blue-700 text-white text-sm font-medium hover:bg-blue-800 cursor-pointer"
                  >
                    שמירת שינויים
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 4: CREATE CUSTOM UNIT */}
      {activeTab === 'custom_unit' && (
        <form
          onSubmit={handleCustomUnitSubmit}
          className="max-w-3xl bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4"
        >
          <div className="space-y-1">
            <h2 className="text-base sm:text-lg font-bold text-slate-900">יצירת יחידת מיקרו-למידה חדשה</h2>
            <p className="text-xs text-slate-600">
              היחידה תתווסף למאגר היחידות הזמינות לשיוך ותרגול, מבלי לשנות את עוגני מפת תוכנית הלימודים הרשמית.
            </p>
          </div>

          {customUnitMsg && (
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 text-xs sm:text-sm text-emerald-900 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{customUnitMsg}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="block text-xs font-semibold text-slate-700">כותרת היחידה בעברית *</label>
              <input
                required
                type="text"
                value={customTitleHe}
                onChange={(e) => setCustomTitleHe(e.target.value)}
                placeholder="למשל: שימוש ב-Used to לתיאור הרגלי עבר"
                className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 text-sm"
              />
            </div>
            <div className="space-y-1">
              <label className="block text-xs font-semibold text-slate-700">כותרת באנגלית *</label>
              <input
                required
                dir="ltr"
                type="text"
                value={customTitleEn}
                onChange={(e) => setCustomTitleEn(e.target.value)}
                placeholder="Used to for Past Habits"
                className="font-en w-full min-h-[42px] px-3 rounded-xl border border-slate-300 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="block text-xs font-semibold text-slate-700">תחום מיומנות</label>
              <select
                value={customDomain}
                onChange={(e) => setCustomDomain(e.target.value as SkillDomain)}
                className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 text-sm bg-white"
              >
                {Object.entries(DOMAIN_LABELS).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1">
              <label className="block text-xs font-semibold text-slate-700">כיתות יעד</label>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {([7, 8, 9, 10, 11, 12] as GradeLevel[]).map((g) => {
                  const selected = customGrades.includes(g);
                  return (
                    <button
                      key={g}
                      type="button"
                      onClick={() =>
                        setCustomGrades((prev) =>
                          prev.includes(g) ? (prev.length > 1 ? prev.filter((x) => x !== g) : prev) : [...prev, g]
                        )
                      }
                      className={`px-3 py-1.5 rounded-lg border text-xs font-medium cursor-pointer ${
                        selected ? 'bg-blue-700 text-white border-blue-700' : 'bg-white text-slate-700 border-slate-300'
                      }`}
                    >
                      {g}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-semibold text-slate-700">מטרת הלמידה (Can-Do בעברית) *</label>
            <input
              required
              type="text"
              value={customObjective}
              onChange={(e) => setCustomObjective(e.target.value)}
              placeholder="התלמיד ידע להבחין בין הרגל בעבר לבין הרגל בהווה..."
              className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 text-sm"
            />
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-semibold text-slate-700">הסבר תמציתי בעברית</label>
            <textarea
              rows={2}
              value={customExplanationHe}
              onChange={(e) => setCustomExplanationHe(e.target.value)}
              className="w-full p-3 rounded-xl border border-slate-300 text-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="space-y-1">
              <label className="block text-xs font-semibold text-slate-700">משפט דוגמה באנגלית</label>
              <input
                dir="ltr"
                type="text"
                value={customExampleEn}
                onChange={(e) => setCustomExampleEn(e.target.value)}
                placeholder="I used to walk to school."
                className="font-en w-full min-h-[42px] px-3 rounded-xl border border-slate-300 text-sm"
              />
            </div>
            <div className="space-y-1">
              <label className="block text-xs font-semibold text-slate-700">שאלת השלמה לדוגמה</label>
              <input
                dir="ltr"
                type="text"
                value={customQuizPromptEn}
                onChange={(e) => setCustomQuizPromptEn(e.target.value)}
                placeholder="When I was young, I ___ play chess."
                className="font-en w-full min-h-[42px] px-3 rounded-xl border border-slate-300 text-sm"
              />
            </div>
            <div className="space-y-1">
              <label className="block text-xs font-semibold text-slate-700">תשובה נכונה</label>
              <input
                dir="ltr"
                type="text"
                value={customQuizAnswer}
                onChange={(e) => setCustomQuizAnswer(e.target.value)}
                placeholder="used to"
                className="font-en w-full min-h-[42px] px-3 rounded-xl border border-slate-300 text-sm"
              />
            </div>
          </div>

          <button
            type="submit"
            className="min-h-[46px] px-6 py-2.5 rounded-xl bg-blue-700 text-white text-sm font-medium hover:bg-blue-800 flex items-center gap-2 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>שמירת יחידה חדשה במאגר</span>
          </button>
        </form>
      )}
    </div>
  );
};
