import React, { useMemo } from 'react';
import {
  ArrowLeft,
  Award,
  BookmarkCheck,
  CheckCircle2,
  ClipboardList,
  HelpCircle,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import type {
  DifficultyLevel,
  GradeLevel,
  MicroLearningUnit,
  PlatformStoreState,
} from '../types/curriculum';
import {
  DIFFICULTY_LABELS,
  DOMAIN_LABELS,
  ERROR_CATEGORY_LABELS,
} from '../utils/tutorPrompt';

interface StudentHubAndProgressProps {
  viewMode: 'student_hub' | 'progress';
  selectedGrade: GradeLevel;
  selectedLevel: DifficultyLevel;
  store: PlatformStoreState;
  units: MicroLearningUnit[];
  onOpenUnit: (unitId: string, grade?: GradeLevel, level?: DifficultyLevel) => void;
  onOpenAgentModal: () => void;
  onAskAiMistake: (details: { questionEn: string; studentAnswer: string; correctAnswer: string }) => void;
  onNavigateVocabulary: () => void;
}

export const StudentHubAndProgress: React.FC<StudentHubAndProgressProps> = ({
  viewMode,
  selectedGrade,
  selectedLevel,
  store,
  units,
  onOpenUnit,
  onOpenAgentModal,
  onAskAiMistake,
  onNavigateVocabulary,
}) => {
  const stats = useMemo(() => {
    const subs = store.quizSubmissions;
    const avgScore =
      subs.length === 0
        ? 0
        : Math.round(
            subs.reduce((acc, s) => acc + (s.total > 0 ? (s.score / s.total) * 100 : 0), 0) / subs.length
          );

    const completedUnitIds = new Set(subs.map((s) => s.unitId));
    const domainScores: Record<string, { sum: number; count: number }> = {};
    const errorCounts: Record<string, number> = {};
    const recentMistakes: {
      unitTitleHe: string;
      questionEn: string;
      userAnswer: string;
      correctAnswer: string;
      errorCategory: string;
    }[] = [];

    for (const s of subs) {
      const unitObj = units.find((u) => u.id === s.unitId);
      const dom = unitObj?.domain ?? 'grammar';
      if (!domainScores[dom]) domainScores[dom] = { sum: 0, count: 0 };
      domainScores[dom].sum += s.total > 0 ? (s.score / s.total) * 100 : 0;
      domainScores[dom].count += 1;

      for (const m of s.mistakes) {
        errorCounts[m.errorCategory] = (errorCounts[m.errorCategory] || 0) + 1;
        recentMistakes.push({
          unitTitleHe: s.unitTitleHe,
          questionEn: m.questionEn,
          userAnswer: m.userAnswer,
          correctAnswer: m.correctAnswer,
          errorCategory: m.errorCategory,
        });
      }
    }

    return {
      avgScore,
      completedCount: completedUnitIds.size,
      totalSubmissions: subs.length,
      domainRows: Object.entries(domainScores).map(([domain, val]) => ({
        domain,
        label: DOMAIN_LABELS[domain] || domain,
        avg: Math.round(val.sum / val.count),
        count: val.count,
      })),
      errorRows: Object.entries(errorCounts).sort((a, b) => b[1] - a[1]),
      recentMistakes: recentMistakes.slice(0, 8),
    };
  }, [store.quizSubmissions, units]);

  if (viewMode === 'student_hub') {
    return (
      <div className="space-y-6">
        {/* Header */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-xs text-slate-500">
              אזור אישי לתלמיד · כיתה {selectedGrade} · {DIFFICULTY_LABELS[selectedLevel].shortHe}
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">המסלול האישי שלי באנגלית</h1>
            <p className="text-sm text-slate-600">
              כאן מחכות המשימות שהמורה שייך לך, מילים ששמרת לחזרה, וניתוח טעויות ממוקד עם סוכן ה-AI.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenAgentModal}
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-blue-700 text-white text-sm font-medium hover:bg-blue-800 flex items-center gap-2 shrink-0 cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>שיחה עם סוכן הלמידה האישי</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Assigned Units */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2">
              <ClipboardList className="w-5 h-5 text-blue-700" />
              <h2 className="text-lg font-bold text-slate-900">
                משימות מהמורה ({store.assignments.length})
              </h2>
            </div>

            {store.assignments.length === 0 ? (
              <div className="bg-white border border-slate-200 rounded-2xl p-6 text-sm text-slate-600">
                אין כרגע משימות ממתינות. תוכלו לבחור כל יחידה מתוך &ldquo;למידה לפי נושא&rdquo; או &ldquo;חטיבת ביניים / תיכון 5 יח״ל&rdquo;.
              </div>
            ) : (
              <div className="space-y-3">
                {store.assignments.map((a) => (
                  <div
                    key={a.id}
                    className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="text-xs text-slate-500">
                        כיתה {a.targetGrade} · {DIFFICULTY_LABELS[a.targetLevel].shortHe}
                        {a.dueDate ? ` · תאריך יעד: ${a.dueDate}` : ''}
                      </div>
                      <h3 className="text-base font-bold text-slate-900">{a.unitTitleHe}</h3>
                      {a.teacherNoteHe && <p className="text-xs sm:text-sm text-slate-600">{a.teacherNoteHe}</p>}
                    </div>

                    <button
                      type="button"
                      onClick={() => onOpenUnit(a.unitId, a.targetGrade, a.targetLevel)}
                      className="min-h-[44px] px-4 py-2 rounded-xl bg-slate-900 text-white text-xs sm:text-sm font-medium hover:bg-slate-800 flex items-center gap-1.5 shrink-0 cursor-pointer"
                    >
                      <span>התחלת יחידה</span>
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Recent Mistakes for Targeted Remediation */}
            <div className="pt-2 space-y-3">
              <h2 className="text-lg font-bold text-slate-900">טעויות אחרונות לחיזוק מהיר</h2>
              {stats.recentMistakes.length === 0 ? (
                <div className="bg-white border border-slate-200 rounded-2xl p-5 text-sm text-slate-600">
                  עדיין לא נרשמו טעויות בבחנים. כשתשלימו בוחן בסוף יחידה, הטעויות שדורשות חיזוק יופיעו כאן.
                </div>
              ) : (
                <div className="space-y-2.5">
                  {stats.recentMistakes.map((m, idx) => (
                    <div key={idx} className="bg-white border border-slate-200 rounded-2xl p-4 space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                        <span>{m.unitTitleHe}</span>
                        <span>{ERROR_CATEGORY_LABELS[m.errorCategory] || m.errorCategory}</span>
                      </div>
                      <p className="font-en text-sm font-medium text-slate-900" dir="ltr">
                        {m.questionEn}
                      </p>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <div>
                          ענית: <span className="font-en text-rose-700 font-semibold" dir="ltr">{m.userAnswer}</span> ·
                          נכון: <span className="font-en text-emerald-700 font-semibold" dir="ltr">{m.correctAnswer}</span>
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
                          className="min-h-[36px] px-3 py-1 rounded-lg bg-blue-50 text-blue-900 font-medium hover:bg-blue-100 flex items-center gap-1 cursor-pointer"
                        >
                          <HelpCircle className="w-3.5 h-3.5" />
                          <span>עזרו לי להבין את הטעות</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Saved Vocabulary Words */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <BookmarkCheck className="w-5 h-5 text-blue-700" />
                <h2 className="text-lg font-bold text-slate-900">
                  מילים שמורות לתרגול חוזר ({store.savedWords.length})
                </h2>
              </div>
              <button
                type="button"
                onClick={onNavigateVocabulary}
                className="text-xs font-semibold text-blue-700 hover:underline cursor-pointer"
              >
                למאגר המלא
              </button>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-3">
              {store.savedWords.length === 0 ? (
                <p className="text-sm text-slate-600">
                  לא שמרת עדיין מילים. היכנס/י למדור &ldquo;אוצר מילים&rdquo; ושמור/י מילים קשות לחזרה מרווחת.
                </p>
              ) : (
                store.savedWords.map((w) => (
                  <div
                    key={w.wordId}
                    className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3"
                  >
                    <div>
                      <div className="font-en text-base font-bold text-slate-900" dir="ltr">
                        {w.word}
                      </div>
                      <div className="text-xs text-slate-600">{w.meaningHe}</div>
                    </div>
                    <div className="text-left text-[11px] text-slate-500 tabular-nums">
                      <div>רמת קושי: {w.easeRating === 'hard' ? 'קשה' : w.easeRating === 'easy' ? 'קל' : 'בינוני'}</div>
                      <div>חזרות: {w.reviewCount}</div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // PROGRESS TRACKING VIEW
  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-1.5">
        <div className="text-xs text-slate-500">
          מעקב התקדמות מצטבר · כיתה {selectedGrade} · {DIFFICULTY_LABELS[selectedLevel].shortHe}
        </div>
        <h1 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2">
          <TrendingUp className="w-6 h-6 text-blue-700" />
          <span>מעקב שליטה לפי כיתה, מיומנות ורמת תפקוד</span>
        </h1>
        <p className="text-sm text-slate-600">
          תמונת מצב אובייקטיבית המבוססת על הגשות בחנים, תוצאות בדיקת מיקום ואוצר מילים שמור.
        </p>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 tabular-nums">
        <div className="bg-white border border-slate-200 rounded-2xl p-4">
          <div className="text-xs text-slate-500">ממוצע בחנים</div>
          <div className="text-2xl font-bold text-blue-800 mt-1">{stats.avgScore}%</div>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-4">
          <div className="text-xs text-slate-500">יחידות שתורגלו</div>
          <div className="text-2xl font-bold text-slate-900 mt-1">
            {stats.completedCount} / {units.length}
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-4">
          <div className="text-xs text-slate-500">סה״כ בחנים שהוגשו</div>
          <div className="text-2xl font-bold text-slate-900 mt-1">{stats.totalSubmissions}</div>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-4">
          <div className="text-xs text-slate-500">מילים בחזרה מרווחת</div>
          <div className="text-2xl font-bold text-slate-900 mt-1">{store.savedWords.length}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Domain Mastery */}
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
          <h2 className="text-base font-bold text-slate-900">שליטה לפי תחום מיומנות</h2>
          {stats.domainRows.length === 0 ? (
            <p className="text-sm text-slate-600">השלימו בוחן ראשון ביחידה כדי לצפות בפירוט לפי מיומנות.</p>
          ) : (
            <div className="space-y-3">
              {stats.domainRows.map((row) => (
                <div key={row.domain} className="space-y-1 text-xs sm:text-sm">
                  <div className="flex justify-between">
                    <span className="font-medium text-slate-800">{row.label}</span>
                    <span className="tabular-nums font-bold text-slate-900">
                      {row.avg}% ({row.count} בחנים)
                    </span>
                  </div>
                  <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-700 rounded-full"
                      style={{ width: `${row.avg}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Diagnostic Placements */}
          <div className="pt-4 border-t border-slate-100 space-y-2">
            <div className="text-xs font-semibold text-slate-700">מיקום רמה לפי בדיקות פתיחה ביחידות:</div>
            {Object.keys(store.diagnosticResults).length === 0 ? (
              <p className="text-xs text-slate-500">טרם בוצעו בדיקות מיקום מהירות בתוך יחידות.</p>
            ) : (
              <div className="space-y-1.5">
                {Object.entries(store.diagnosticResults).map(([unitId, lvl]) => {
                  const u = units.find((x) => x.id === unitId);
                  return (
                    <div key={unitId} className="flex items-center justify-between text-xs py-1">
                      <span className="text-slate-800">{u?.titleHe || unitId}</span>
                      <span className="font-semibold text-blue-800">{DIFFICULTY_LABELS[lvl].shortHe}</span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Error Categories & Curriculum Milestones */}
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
          <h2 className="text-base font-bold text-slate-900">אבחון דפוסי טעויות ומדדי מוכנות</h2>

          {stats.errorRows.length === 0 ? (
            <p className="text-sm text-slate-600">לא תועדו טעויות חוזרות.</p>
          ) : (
            <div className="space-y-2.5">
              {stats.errorRows.map(([cat, cnt]) => (
                <div key={cat} className="flex items-center justify-between text-xs sm:text-sm py-1.5 border-b border-slate-100">
                  <span className="text-slate-800">{ERROR_CATEGORY_LABELS[cat] || cat}</span>
                  <span className="tabular-nums font-semibold text-slate-900">{cnt}</span>
                </div>
              ))}
            </div>
          )}

          <div className="pt-3 space-y-2">
            <div className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
              <Award className="w-4 h-4 text-blue-700" />
              <span>אבני דרך מרכזיות לשכבה (כיתה {selectedGrade}):</span>
            </div>
            <div className="space-y-2 text-xs text-slate-700">
              {selectedGrade <= 9 ? (
                <>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    <span>שליטה בזמני היסוד (Present Simple/Progressive, Past Simple, Future) והפקת פסקה מאורגנת.</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    <span>ביסוס אוצר מילים Band II וזיהוי מילות אזכור (Reference Words) בקטעי קריאה.</span>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    <span>Module E (16471): Unseen ברמת B2 (70 נק׳) + אוצר מילים Band III (30 נק׳) ללא מילון.</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    <span>Module G (16582): Unseen (60 נק׳) + חיבור פורמלי 120–140 מילים (40 נק׳).</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    <span>COBE (16586) &amp; Literature (F): תקשורת מדוברת שוטפת ומיומנויות חשיבה מסדר גבוה (HOTS).</span>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
