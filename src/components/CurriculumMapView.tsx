import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  Filter,
  GitBranch,
  Info,
  Search,
  AlertCircle,
} from 'lucide-react';
import { CURRICULUM_TOPICS, GRADE_PROFILES } from '../data/curriculumMap';
import type { CurriculumTopicNode, GradeLevel, MicroLearningUnit, SkillDomain } from '../types/curriculum';
import { DOMAIN_LABELS } from '../utils/tutorPrompt';

interface CurriculumMapViewProps {
  selectedGrade: GradeLevel;
  onSelectGrade: (grade: GradeLevel) => void;
  units: MicroLearningUnit[];
  onOpenUnit: (unitId: string) => void;
  modeFilter?: 'all' | 'junior_high' | 'high_school_5pt';
}

const STAGE_NAMES_HE: Record<string, string> = {
  recognition: 'היכרות וזיהוי',
  controlled_practice: 'תרגול מונחה',
  independent_use: 'שימוש עצמאי',
  extended_communication: 'תקשורת מורחבת ושליטה',
};

export const CurriculumMapView: React.FC<CurriculumMapViewProps> = ({
  selectedGrade,
  onSelectGrade,
  units,
  onOpenUnit,
  modeFilter = 'all',
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [domainFilter, setDomainFilter] = useState<SkillDomain | 'all'>('all');
  const [originFilter, setOriginFilter] = useState<'all' | 'official_requirement' | 'pedagogical_recommendation'>('all');
  const [gradeScope, setGradeScope] = useState<GradeLevel | 'all'>(
    modeFilter === 'all' ? 'all' : selectedGrade
  );
  const [expandedTopicId, setExpandedTopicId] = useState<string | null>(CURRICULUM_TOPICS[0]?.id ?? null);

  const allowedGrades: GradeLevel[] =
    modeFilter === 'junior_high'
      ? [7, 8, 9]
      : modeFilter === 'high_school_5pt'
        ? [10, 11, 12]
        : [7, 8, 9, 10, 11, 12];

  const activeProfile = useMemo(
    () => GRADE_PROFILES.find((g) => g.grade === (gradeScope === 'all' ? selectedGrade : gradeScope)) ?? GRADE_PROFILES[0],
    [gradeScope, selectedGrade]
  );

  const filteredTopics = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CURRICULUM_TOPICS.filter((topic) => {
      const matchesTrack = topic.grades.some((g) => allowedGrades.includes(g));
      if (!matchesTrack) return false;
      if (gradeScope !== 'all' && !topic.grades.includes(gradeScope)) return false;
      if (domainFilter !== 'all' && topic.domain !== domainFilter) return false;
      if (originFilter !== 'all' && topic.source.origin !== originFilter) return false;
      if (!q) return true;
      return (
        topic.titleHe.toLowerCase().includes(q) ||
        topic.titleEn.toLowerCase().includes(q) ||
        topic.canDoStatementHe.toLowerCase().includes(q) ||
        topic.bandReference.toLowerCase().includes(q)
      );
    });
  }, [allowedGrades, domainFilter, gradeScope, originFilter, searchQuery]);

  const findTopicTitle = (id: string): string => {
    return CURRICULUM_TOPICS.find((t) => t.id === id)?.titleHe ?? id;
  };

  return (
    <div className="space-y-8">
      {/* Grade Overview & Can-Do Profile Strip */}
      <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-slate-100">
          <div>
            <div className="text-xs text-slate-500 mb-1">
              מיפוי רשמי · {activeProfile.stageHe} · {activeProfile.cefrTarget}
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              {activeProfile.labelHe}: מפת התקדמות ודרישות תוכנית הלימודים
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 bg-slate-100 p-1 rounded-xl">
            <button
              type="button"
              onClick={() => setGradeScope('all')}
              className={`min-h-[38px] px-3 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                gradeScope === 'all' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              כל השכבות
            </button>
            {allowedGrades.map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => {
                  setGradeScope(g);
                  onSelectGrade(g);
                }}
                className={`min-h-[38px] px-3 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  gradeScope === g ? 'bg-blue-700 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                כיתה {g}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-5">
          <div className="lg:col-span-2 space-y-3">
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">{activeProfile.summaryHe}</p>
            <div className="text-xs text-slate-500">{activeProfile.bandsHe}</div>
            <ul className="space-y-2 pt-1">
              {activeProfile.canDoHighlightsHe.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2 text-sm text-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
            <div className="text-xs font-semibold text-slate-700">מוקד הערכה ושלב</div>
            <p className="text-sm text-slate-700 leading-relaxed">{activeProfile.assessmentFocusHe}</p>
            <div className="pt-2 border-t border-slate-200 text-xs text-slate-500">
              מקור מרכזי: תוכנית הלימודים 2020 וחוברת 5 יח״ל 2025
            </div>
          </div>
        </div>
      </section>

      {/* Search & Multi-Filter Bar */}
      <section className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="חיפוש לפי נושא, מיומנות, מונח באנגלית או Band..."
              className="w-full min-h-[44px] pr-10 pl-4 rounded-xl border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            <Filter className="w-4 h-4 text-slate-400 shrink-0" />
            <select
              aria-label="סינון לפי תחום שפה"
              value={domainFilter}
              onChange={(e) => setDomainFilter(e.target.value as SkillDomain | 'all')}
              className="min-h-[44px] px-3 rounded-xl border border-slate-200 bg-white text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              <option value="all">כל מיומנויות השפה</option>
              {Object.entries(DOMAIN_LABELS).map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>

            <select
              aria-label="סינון לפי מקור הדרישה"
              value={originFilter}
              onChange={(e) =>
                setOriginFilter(e.target.value as 'all' | 'official_requirement' | 'pedagogical_recommendation')
              }
              className="min-h-[44px] px-3 rounded-xl border border-slate-200 bg-white text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              <option value="all">כל המקורות (רשמי + פדגוגי)</option>
              <option value="official_requirement">דרישה רשמית בלבד</option>
              <option value="pedagogical_recommendation">המלצה פדגוגית / יישום</option>
            </select>
          </div>
        </div>

        <div className="text-xs text-slate-500">
          מציג <span className="font-semibold text-slate-800 tabular-nums">{filteredTopics.length}</span> נושאים ממפת תוכנית הלימודים (ז׳–י״ב)
        </div>
      </section>

      {/* Curriculum Progression Nodes List */}
      <section className="space-y-4">
        {filteredTopics.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center text-slate-500 text-sm">
            לא נמצאו נושאים התואמים לסינון שבחרתם. נסו להרחיב את טווח הכיתות או לנקות את החיפוש.
          </div>
        ) : (
          filteredTopics.map((topic: CurriculumTopicNode) => {
            const isExpanded = expandedTopicId === topic.id;
            const linkedUnit = units.find((u) => u.id === topic.linkedUnitId);
            const sortedGrades = [...topic.grades].sort((a, b) => a - b);

            return (
              <article key={topic.id} className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
                <div className="p-5 sm:p-6">
                  {/* Quiet inline metadata (Zero-Pill Rule!) */}
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 mb-2">
                    <span className="font-medium text-blue-700">{DOMAIN_LABELS[topic.domain]}</span>
                    <span aria-hidden="true">·</span>
                    <span>כיתות {sortedGrades.join(', ')}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-en">CEFR {topic.cefrLevel}</span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {topic.source.origin === 'official_requirement' ? 'דרישה רשמית' : 'המלצה פדגוגית'}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className={topic.source.verificationState === 'verified' ? 'text-emerald-700' : 'text-amber-700'}>
                      {topic.source.verificationState === 'verified' ? 'מקור מאומת' : 'טרם אומת במלואו מול PDF'}
                    </span>
                  </div>

                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                    <div className="space-y-1.5">
                      <h3 className="text-lg font-bold text-slate-900">{topic.titleHe}</h3>
                      <p className="text-sm text-slate-600 font-en">{topic.titleEn}</p>
                      <p className="text-sm text-slate-700 pt-1">
                        <span className="font-semibold text-slate-800">Can-Do: </span>
                        {topic.canDoStatementHe}
                      </p>
                      {topic.bagrutLink && (
                        <div className="text-xs font-medium text-blue-800 pt-1">
                          זיקה לבגרות 5 יח״ל: {topic.bagrutLink}
                        </div>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => setExpandedTopicId(isExpanded ? null : topic.id)}
                        className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5"
                      >
                        <GitBranch className="w-4 h-4" />
                        <span>{isExpanded ? 'הסתר התקדמות ומקור' : 'התקדמות בין כיתות ומקור'}</span>
                      </button>

                      {linkedUnit && (
                        <button
                          type="button"
                          onClick={() => onOpenUnit(linkedUnit.id)}
                          className="min-h-[44px] px-4 py-2 rounded-xl bg-blue-700 text-white text-xs sm:text-sm font-medium hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5"
                        >
                          <span>פתיחת יחידת הלמידה</span>
                          <ArrowLeft className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                {/* Expanded Progression Across Grades + Prerequisites + Source Verification */}
                {isExpanded && (
                  <div className="border-t border-slate-200 bg-slate-50/70 p-5 sm:p-6 space-y-6">
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 mb-3">
                        התפתחות הנושא בין כיתות (לפי עקרון ספירלי — מה חדש ומה מתחזק)
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                        {sortedGrades.map((g) => {
                          const info = topic.progressionByGrade[g];
                          if (!info) return null;
                          return (
                            <div key={g} className="bg-white border border-slate-200 rounded-xl p-4 space-y-2">
                              <div className="flex items-center justify-between text-xs">
                                <span className="font-bold text-slate-900">כיתה {g}</span>
                                <span className="text-blue-700 font-medium">{STAGE_NAMES_HE[info.stage]}</span>
                              </div>
                              <div className="text-xs text-slate-700">
                                <span className="font-semibold text-slate-900">מה חדש: </span>
                                {info.whatsNewHe}
                              </div>
                              <div className="text-xs text-slate-600">
                                <span className="font-semibold text-slate-800">חיזוק קיים: </span>
                                {info.reinforcedHe}
                              </div>
                              <div className="text-xs text-emerald-800 pt-1 border-t border-slate-100">
                                <span className="font-semibold">שליטה מצופה: </span>
                                {info.expectedMasteryHe}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Prerequisites & Next Steps */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                      <div className="bg-white border border-slate-200 rounded-xl p-4">
                        <div className="text-xs font-semibold text-slate-500 mb-1.5">ידע קודם נדרש (Prerequisites)</div>
                        {topic.prerequisites.length === 0 ? (
                          <div className="text-sm text-slate-600">נושא פתיחה — אינו דורש יחידות קדם מחייבות.</div>
                        ) : (
                          <ul className="space-y-1 text-sm text-slate-800">
                            {topic.prerequisites.map((pid) => (
                              <li key={pid}>• {findTopicTitle(pid)}</li>
                            ))}
                          </ul>
                        )}
                      </div>

                      <div className="bg-white border border-slate-200 rounded-xl p-4">
                        <div className="text-xs font-semibold text-slate-500 mb-1.5">מוביל אל (What Comes Next)</div>
                        {topic.leadsTo.length === 0 ? (
                          <div className="text-sm text-slate-600">שלב יישום מסכם במסלול.</div>
                        ) : (
                          <ul className="space-y-1 text-sm text-slate-800">
                            {topic.leadsTo.map((nid) => (
                              <li key={nid}>• {findTopicTitle(nid)}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>

                    {/* Official Source Transparency Box */}
                    <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-800">
                          {topic.source.verificationState === 'verified' ? (
                            <Info className="w-4 h-4 text-blue-700 shrink-0" />
                          ) : (
                            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
                          )}
                          <span>מקור רשמי: {topic.source.documentName}</span>
                        </div>
                        <div className="text-xs text-slate-600">
                          סעיף / רצועה: {topic.source.section} · {topic.bandReference}
                        </div>
                        {topic.source.verificationNote && (
                          <div className="text-xs text-slate-500">{topic.source.verificationNote}</div>
                        )}
                      </div>

                      <a
                        href={topic.source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-700 hover:underline whitespace-nowrap shrink-0"
                      >
                        <span>פתיחת מסמך המקור</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                )}
              </article>
            );
          })
        )}
      </section>
    </div>
  );
};
