import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Clock,
  Compass,
  ExternalLink,
  Layers,
  Target,
} from 'lucide-react';
import { OFFICIAL_SOURCES } from '../data/curriculumMap';
import type {
  DifficultyLevel,
  GradeLevel,
  MicroLearningUnit,
  SkillDomain,
} from '../types/curriculum';
import { DIFFICULTY_LABELS, DOMAIN_LABELS } from '../utils/tutorPrompt';
import { AiLearningHeroVisual } from './AiLearningHeroVisual';
import { CurriculumMapView } from './CurriculumMapView';
import type { NavSectionId } from './TopNavAndMobileBar';

interface HomeLandingViewProps {
  selectedGrade: GradeLevel;
  selectedLevel: DifficultyLevel;
  onSelectGrade: (g: GradeLevel) => void;
  onSelectLevel: (l: DifficultyLevel) => void;
  units: MicroLearningUnit[];
  onOpenUnit: (unitId: string) => void;
  onNavigate: (sec: NavSectionId) => void;
  onOpenAgentModal: () => void;
}

export const HomeLandingView: React.FC<HomeLandingViewProps> = ({
  selectedGrade,
  selectedLevel,
  onSelectGrade,
  onSelectLevel,
  units,
  onOpenUnit,
  onNavigate,
  onOpenAgentModal,
}) => {
  const [quickDomain, setQuickDomain] = useState<SkillDomain | 'all'>('all');
  const [sessionLength, setSessionLength] = useState<'short' | 'full'>('full');

  const recommendedUnits = useMemo(() => {
    return units.filter((u) => {
      if (!u.grades.includes(selectedGrade)) return false;
      if (quickDomain !== 'all' && u.domain !== quickDomain) return false;
      return true;
    });
  }, [quickDomain, selectedGrade, units]);

  const handleStartQuickPath = () => {
    if (sessionLength === 'short') {
      onOpenAgentModal();
      return;
    }
    const target = recommendedUnits[0] ?? units[0];
    if (target) {
      onOpenUnit(target.id);
    }
  };

  return (
    <div className="space-y-8">
      {/* Immediate Entry Hero & Quick-Start Configurator */}
      <section className="bg-white border border-slate-200 rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-3">
            <div className="text-xs font-medium text-blue-800">
              <span className="font-en font-semibold">SparkLex</span> · תוכנית הלימודים באנגלית 2020 · ז׳–י״ב (5 יח״ל)
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900 leading-tight">
              למידת אנגלית מדויקת, מותאמת לרמה ולבגרות — צעד אחר צעד
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
              בחרו כיתה, תחום מיומנות ורמת תרגול כדי להתחיל יחידת מיקרו-למידה אינטראקטיבית או סשן אישי עם סוכן AI בעברית ובאנגלית.
            </p>
          </div>

          {/* Quick Selector Panel */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-4">
            <div className="space-y-2">
              <div className="text-xs font-semibold text-slate-700">1. בחרו כיתה:</div>
              <div className="grid grid-cols-6 gap-1.5">
                {([7, 8, 9, 10, 11, 12] as GradeLevel[]).map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => onSelectGrade(g)}
                    className={`min-h-[44px] rounded-xl text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                      selectedGrade === g
                        ? 'bg-blue-700 text-white border-blue-700'
                        : 'bg-white text-slate-800 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {g === 7 ? 'ז׳ (7)' : g === 8 ? 'ח׳ (8)' : g === 9 ? 'ט׳ (9)' : g === 10 ? 'י׳ (10)' : g === 11 ? 'י״א (11)' : 'י״ב (12)'}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-700">2. מיומנות / נושא:</label>
                <select
                  value={quickDomain}
                  onChange={(e) => setQuickDomain(e.target.value as SkillDomain | 'all')}
                  className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm text-slate-900"
                >
                  <option value="all">כל התחומים לשכבה</option>
                  {Object.entries(DOMAIN_LABELS).map(([k, v]) => (
                    <option key={k} value={k}>
                      {v}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-700">3. רמת קושי:</label>
                <select
                  value={selectedLevel}
                  onChange={(e) => onSelectLevel(e.target.value as DifficultyLevel)}
                  className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm text-slate-900"
                >
                  <option value="foundation">בסיסי (Foundation)</option>
                  <option value="standard">רגיל (Standard)</option>
                  <option value="advanced">מתקדם (Advanced)</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-700">4. מסלול למידה:</label>
                <select
                  value={sessionLength}
                  onChange={(e) => setSessionLength(e.target.value as 'short' | 'full')}
                  className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm text-slate-900"
                >
                  <option value="full">יחידת למידה מלאה</option>
                  <option value="short">סשן קצר עם סוכן AI</option>
                </select>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={handleStartQuickPath}
                className="min-h-[46px] px-6 py-2.5 rounded-xl bg-blue-700 text-white text-sm font-semibold hover:bg-blue-800 flex items-center gap-2 cursor-pointer"
              >
                <span>
                  {sessionLength === 'short'
                    ? 'התחלת סשן למידה קצר עם סוכן AI'
                    : `פתיחת יחידה מומלצת לכיתה ${selectedGrade}`}
                </span>
                <ArrowLeft className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('practice_quizzes')}
                className="min-h-[46px] px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-800 text-sm font-medium hover:bg-slate-100 cursor-pointer"
              >
                בדיקת רמה ותרגול
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 relative flex items-stretch">
          <AiLearningHeroVisual />
        </div>
      </section>

      {/* Recommended Units for Selected Grade */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">
              יחידות מומלצות לכיתה {selectedGrade} ({recommendedUnits.length})
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              כל יחידה בנויה מ-5 שלבים: אבחון פתיחה, הסבר ב-3 רמות, המשך למידה עם AI, תרגול מודרך ובוחן סיום.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('curriculum_topics')}
            className="text-sm font-semibold text-blue-700 hover:underline cursor-pointer"
          >
            למפת תוכנית הלימודים המלאה →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {recommendedUnits.slice(0, 6).map((u) => (
            <button
              key={u.id}
              type="button"
              onClick={() => onOpenUnit(u.id)}
              className="text-right bg-white border border-slate-200 rounded-2xl p-5 hover:border-blue-400 hover:shadow-xs transition-all flex flex-col justify-between gap-3 cursor-pointer"
            >
              <div className="space-y-2">
                <div className="text-xs text-slate-500">
                  {DOMAIN_LABELS[u.domain]} · {u.cefrLevel} · {u.estimatedMinutes} דק׳
                  {u.bagrutTag ? ` · ${u.bagrutTag}` : ''}
                </div>
                <h3 className="text-base font-bold text-slate-900">{u.titleHe}</h3>
                <p className="font-en text-xs text-slate-500" dir="ltr">
                  {u.titleEn}
                </p>
                <p className="text-xs sm:text-sm text-slate-600 line-clamp-2">{u.learningObjectiveHe}</p>
              </div>
              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-blue-700">
                <span>פתיחת היחידה</span>
                <ArrowLeft className="w-4 h-4" />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Main Pathways Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <button
          type="button"
          onClick={() => onNavigate('junior_high')}
          className="text-right bg-white border border-slate-200 rounded-2xl p-5 hover:border-blue-400 transition-all space-y-2 cursor-pointer"
        >
          <div className="text-xs text-slate-500">כיתות ז׳–ט׳ · CEFR A2–A2+</div>
          <h3 className="text-lg font-bold text-slate-900">חטיבת ביניים</h3>
          <p className="text-xs sm:text-sm text-slate-600">
            בניית יסודות דקדוקיים, אוצר מילים Band II, אסטרטגיות קריאה והבעה בכתב.
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('high_school_5pt')}
          className="text-right bg-white border border-slate-200 rounded-2xl p-5 hover:border-blue-400 transition-all space-y-2 cursor-pointer"
        >
          <div className="text-xs text-slate-500">כיתות י׳–י״ב · B1+–B2</div>
          <h3 className="text-lg font-bold text-slate-900">תיכון — מסלול 5 יחידות</h3>
          <p className="text-xs sm:text-sm text-slate-600">
            הכנה מלאה לשאלונים E (16471), F (ספרות ו-HOTS), G (חיבור 120–140 מילים) ו-COBE (16586).
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('skills')}
          className="text-right bg-white border border-slate-200 rounded-2xl p-5 hover:border-blue-400 transition-all space-y-2 cursor-pointer"
        >
          <div className="text-xs text-slate-500">קריאה · כתיבה · האזנה · דיבור</div>
          <h3 className="text-lg font-bold text-slate-900">מעבדת מיומנויות שפה</h3>
          <p className="text-xs sm:text-sm text-slate-600">
            סדנת כתיבה תהליכית בת 8 שלבים, תרגול האזנה עם שמע והקלטת דיבור עם משוב COBE.
          </p>
        </button>
      </section>

      {/* Official Ministry Sources Transparency Footer Block */}
      <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-3">
        <div className="flex items-center gap-2 text-slate-900 font-bold text-sm sm:text-base">
          <Compass className="w-5 h-5 text-blue-700" />
          <span>שקיפות פדגוגית ועוגנים רשמיים — משרד החינוך</span>
        </div>
        <p className="text-xs sm:text-sm text-slate-600">
          האתר מבדיל באופן מפורש בין דרישות רשמיות של הפיקוח על הוראת האנגלית לבין המלצות פדגוגיות והעשרה. כל יחידה מקושרת למסמך המקור הרלוונטי:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          {Object.values(OFFICIAL_SOURCES).map((src) => (
            <a
              key={src.documentName}
              href={src.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl bg-slate-50 border border-slate-200 hover:border-blue-400 space-y-1 block"
            >
              <div className="font-semibold text-slate-900 flex items-center justify-between gap-1">
                <span className="truncate">{src.documentName}</span>
                <ExternalLink className="w-3.5 h-3.5 text-blue-700 shrink-0" />
              </div>
              <div className="text-slate-500">
                {src.verificationState === 'verified' ? 'מאומת מהמקור הרשמי' : 'מסומן לבדיקה משלימה'}
              </div>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
};

interface JuniorHighViewProps {
  selectedGrade: GradeLevel;
  onSelectGrade: (g: GradeLevel) => void;
  units: MicroLearningUnit[];
  onOpenUnit: (unitId: string) => void;
}

export const JuniorHighView: React.FC<JuniorHighViewProps> = ({
  selectedGrade,
  onSelectGrade,
  units,
  onOpenUnit,
}) => {
  const jhGrade: GradeLevel = selectedGrade <= 9 ? selectedGrade : 8;
  const jhUnits = units.filter((u) => u.grades.some((g) => g <= 9));

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-3">
        <div className="text-xs text-slate-500">חטיבת ביניים (ז׳–ט׳) · CEFR A2 / A2+ · Band II</div>
        <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
          מסלול חטיבת הביניים — ביסוס יסודות השפה (כיתות ז׳–ט׳)
        </h1>
        <p className="text-sm text-slate-600 max-w-3xl">
          בהתאם ל-Junior High English Curriculum ו-Curriculum 2020: מעבר מהיכרות וזיהוי בכיתה ז׳ לתרגול מונחה בכיתה ח׳
          ושימוש עצמאי מדויק בטקסטים ובכתיבת פסקה בכיתה ט׳ לקראת המעבר לתיכון.
        </p>
        <div className="flex flex-wrap gap-2 pt-1">
          {([7, 8, 9] as GradeLevel[]).map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => onSelectGrade(g)}
              className={`min-h-[42px] px-4 rounded-xl text-xs sm:text-sm font-medium border cursor-pointer ${
                jhGrade === g
                  ? 'bg-blue-700 text-white border-blue-700'
                  : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100'
              }`}
            >
              מיקוד כיתה {g === 7 ? 'ז׳ (7)' : g === 8 ? 'ח׳ (8)' : 'ט׳ (9)'}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {jhUnits.map((u) => (
          <button
            key={u.id}
            type="button"
            onClick={() => onOpenUnit(u.id)}
            className="text-right bg-white border border-slate-200 rounded-2xl p-4 hover:border-blue-400 transition-all flex flex-col justify-between gap-3 cursor-pointer"
          >
            <div className="space-y-1.5">
              <div className="text-xs text-slate-500">
                {DOMAIN_LABELS[u.domain]} · כיתות {u.grades.join(', ')} · {u.estimatedMinutes} דק׳
              </div>
              <h2 className="text-base font-bold text-slate-900">{u.titleHe}</h2>
              <p className="text-xs text-slate-600 line-clamp-2">{u.learningObjectiveHe}</p>
            </div>
            <div className="text-xs font-semibold text-blue-700 flex items-center justify-between pt-2 border-t border-slate-100">
              <span>כניסה ליחידה</span>
              <ArrowLeft className="w-4 h-4" />
            </div>
          </button>
        ))}
      </div>

      <CurriculumMapView
        selectedGrade={jhGrade}
        onSelectGrade={onSelectGrade}
        units={units}
        onOpenUnit={onOpenUnit}
        modeFilter="junior_high"
      />
    </div>
  );
};

interface HighSchool5PtViewProps {
  selectedGrade: GradeLevel;
  onSelectGrade: (g: GradeLevel) => void;
  units: MicroLearningUnit[];
  onOpenUnit: (unitId: string) => void;
}

export const HighSchool5PtView: React.FC<HighSchool5PtViewProps> = ({
  selectedGrade,
  onSelectGrade,
  units,
  onOpenUnit,
}) => {
  const [bannerError, setBannerError] = useState(false);
  const hsGrade: GradeLevel = selectedGrade >= 10 ? selectedGrade : 11;
  const hsUnits = units.filter((u) => u.grades.some((g) => g >= 10));

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 p-5 sm:p-6 space-y-4">
          <div className="space-y-1.5">
            <div className="text-xs text-slate-500">
              תיכון כיתות י׳–י״ב · מסלול 5 יחידות (CEFR B1+–B2) · מותאם להתרחבות עתידית ל-3/4 יח״ל
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
              תיכון — מסלול 5 יחידות והיערכות מלאה לבחינות הבגרות (2025)
            </h1>
            <p className="text-sm text-slate-600">
              כאן אנו מפרידים בבירור בין מיומנות אנגלית כללית, מטרות תוכנית הלימודים, לבין מרכיבי ההערכה הרשמיים בבגרות 5 יח״ל.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {([10, 11, 12] as GradeLevel[]).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => onSelectGrade(g)}
                className={`min-h-[42px] px-4 rounded-xl text-xs sm:text-sm font-medium border cursor-pointer ${
                  hsGrade === g
                    ? 'bg-blue-700 text-white border-blue-700'
                    : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100'
                }`}
              >
                כיתה {g === 10 ? 'י׳ (10)' : g === 11 ? 'י״א (11)' : 'י״ב (12)'}
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 bg-slate-100 min-h-[160px]">
          {!bannerError ? (
            <img
              src="/src/assets/images/bagrut_track_banner_1795274370698.jpg"
              alt="הכנה לבחינות הבגרות באנגלית 5 יחידות"
              referrerPolicy="no-referrer"
              onError={() => setBannerError(true)}
              className="w-full h-full object-cover max-h-60 lg:max-h-full"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center p-6 text-xs text-slate-500">
              מסלול 5 יח״ל · שאלונים E, F, G, COBE ו-Project
            </div>
          )}
        </div>
      </div>

      {/* Clear 5-Point Bagrut Assessment Architecture */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-2">
          <div className="text-xs font-semibold text-blue-800">Module E (16471) · 27%</div>
          <h2 className="text-base font-bold text-slate-900">הבנת הנקרא ואוצר מילים</h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            75 דקות, ללא מילון. חלק I: Unseen ברמת B2 (70 נק׳). חלק II: אוצר מילים מתוך Band III (30 נק׳).
          </p>
          <button
            type="button"
            onClick={() => onOpenUnit('unit-module-e-lexical-unseen')}
            className="text-xs font-semibold text-blue-700 hover:underline cursor-pointer"
          >
            תרגול יחידת Module E →
          </button>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-2">
          <div className="text-xs font-semibold text-blue-800">Module F (16584 / 16583) · 26%</div>
          <h2 className="text-base font-bold text-slate-900">ספרות אנגלית ו-HOTS</h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            ניתוח יצירות ספרותיות, מיומנויות חשיבה מסדר גבוה (HOTS) ומטלת גישור טקסט והקשר (Bridging Text &amp; Context).
          </p>
          <button
            type="button"
            onClick={() => onOpenUnit('unit-literature-hots-bridging')}
            className="text-xs font-semibold text-blue-700 hover:underline cursor-pointer"
          >
            תרגול יחידת ספרות ו-HOTS →
          </button>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-2">
          <div className="text-xs font-semibold text-blue-800">Module G (16582) · 27%</div>
          <h2 className="text-base font-bold text-slate-900">קריאה מעמיקה וחיבור פורמלי</h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            Unseen מתקדם (60 נק׳) + מטלת כתיבה פורמלית באורך 120–140 מילים (40 נק׳; קנס על אורך מתחת ל-120 מילים).
          </p>
          <button
            type="button"
            onClick={() => onOpenUnit('unit-module-g-opinion-essay')}
            className="text-xs font-semibold text-blue-700 hover:underline cursor-pointer"
          >
            תרגול יחידת Module G →
          </button>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-2">
          <div className="text-xs font-semibold text-blue-800">COBE (16586) · 20%</div>
          <h2 className="text-base font-bold text-slate-900">בחינת בגרות ממוחשבת בעל-פה</h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            חלק A: רקע אישי. חלק B: הצגת Project. חלק C: צפייה בסרטון וניתוח. מחוון: תוכן 50%, אוצר מילים 20%, שטף 15%, דקדוק 15%.
          </p>
          <button
            type="button"
            onClick={() => onOpenUnit('unit-cobe-speaking-mediation')}
            className="text-xs font-semibold text-blue-700 hover:underline cursor-pointer"
          >
            תרגול יחידת COBE →
          </button>
        </div>
      </div>

      {/* High School Units */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {hsUnits.map((u) => (
          <button
            key={u.id}
            type="button"
            onClick={() => onOpenUnit(u.id)}
            className="text-right bg-white border border-slate-200 rounded-2xl p-4 hover:border-blue-400 transition-all flex flex-col justify-between gap-3 cursor-pointer"
          >
            <div className="space-y-1.5">
              <div className="text-xs text-slate-500">
                {DOMAIN_LABELS[u.domain]} · כיתות {u.grades.join(', ')}
                {u.bagrutTag ? ` · ${u.bagrutTag}` : ''}
              </div>
              <h3 className="text-base font-bold text-slate-900">{u.titleHe}</h3>
              <p className="text-xs text-slate-600 line-clamp-2">{u.learningObjectiveHe}</p>
            </div>
            <div className="text-xs font-semibold text-blue-700 flex items-center justify-between pt-2 border-t border-slate-100">
              <span>פתיחת יחידה</span>
              <ArrowLeft className="w-4 h-4" />
            </div>
          </button>
        ))}
      </div>

      <CurriculumMapView
        selectedGrade={hsGrade}
        onSelectGrade={onSelectGrade}
        units={units}
        onOpenUnit={onOpenUnit}
        modeFilter="high_school_5pt"
      />
    </div>
  );
};

interface PracticeQuizzesViewProps {
  selectedGrade: GradeLevel;
  selectedLevel: DifficultyLevel;
  onSelectLevel: (l: DifficultyLevel) => void;
  units: MicroLearningUnit[];
  onOpenUnit: (unitId: string) => void;
  onSaveDiagnostic: (key: string, level: DifficultyLevel) => void;
}

const GLOBAL_DIAGNOSTIC_QUESTIONS: {
  id: string;
  questionEn: string;
  options: string[];
  correctIndex: number;
  weight: number;
}[] = [
  {
    id: 'gd-1',
    questionEn: 'My sister ___ to Tel Aviv every Sunday morning.',
    options: ['travel', 'travels', 'traveling', 'are travel'],
    correctIndex: 1,
    weight: 1,
  },
  {
    id: 'gd-2',
    questionEn: 'Yesterday, we ___ a fascinating documentary in class.',
    options: ['watch', 'watched', 'have watch', 'were watch'],
    correctIndex: 1,
    weight: 1,
  },
  {
    id: 'gd-3',
    questionEn: 'If students sleep well before exams, they usually ___ better.',
    options: ['perform', 'performed', 'would perform', 'performing'],
    correctIndex: 0,
    weight: 2,
  },
  {
    id: 'gd-4',
    questionEn: 'The new community library ___ next month by the mayor.',
    options: ['will open', 'will be opened', 'is opening by', 'was open'],
    correctIndex: 1,
    weight: 2,
  },
  {
    id: 'gd-5',
    questionEn: 'Although the pilot project faced initial criticism, its long-term ___ were remarkable.',
    options: ['consequences', 'sequences', 'advices', 'knowledges'],
    correctIndex: 0,
    weight: 3,
  },
];

export const PracticeQuizzesView: React.FC<PracticeQuizzesViewProps> = ({
  selectedGrade,
  selectedLevel,
  onSelectLevel,
  units,
  onOpenUnit,
  onSaveDiagnostic,
}) => {
  const [domainFilter, setDomainFilter] = useState<SkillDomain | 'all'>('all');
  const [gradeFilter, setGradeFilter] = useState<GradeLevel | 'all'>(selectedGrade);
  const [diagAnswers, setDiagAnswers] = useState<Record<string, number>>({});
  const [diagChecked, setDiagChecked] = useState(false);

  const filteredUnits = useMemo(() => {
    return units.filter((u) => {
      if (gradeFilter !== 'all' && !u.grades.includes(gradeFilter)) return false;
      if (domainFilter !== 'all' && u.domain !== domainFilter) return false;
      return true;
    });
  }, [domainFilter, gradeFilter, units]);

  const diagScore = useMemo(() => {
    let pts = 0;
    for (const q of GLOBAL_DIAGNOSTIC_QUESTIONS) {
      if (diagAnswers[q.id] === q.correctIndex) pts += q.weight;
    }
    return pts;
  }, [diagAnswers]);

  const recommendedLevel: DifficultyLevel =
    diagScore >= 7 ? 'advanced' : diagScore >= 4 ? 'standard' : 'foundation';

  const handleFinishDiag = () => {
    setDiagChecked(true);
    onSelectLevel(recommendedLevel);
    onSaveDiagnostic(`global-grade-${selectedGrade}`, recommendedLevel);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-1.5">
        <div className="text-xs text-slate-500">
          תרגול ובחנים · רמה נוכחית: {DIFFICULTY_LABELS[selectedLevel].shortHe}
        </div>
        <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
          מרכז תרגול, בדיקת מיקום ובחנים מסכמים
        </h1>
        <p className="text-sm text-slate-600">
          התחילו בבדיקת מיקום מהירה או היכנסו ישירות לבוחן ולתרגול המודרך של כל יחידה.
        </p>
      </div>

      {/* Diagnostic Placement Mini-Quiz */}
      <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
              <Target className="w-5 h-5 text-blue-700" />
              <span>בדיקת רמה מהירה (5 שאלות אבחון מדורגות)</span>
            </h2>
            <p className="text-xs text-slate-600">
              ענו על השאלות והמערכת תמליץ ותגדיר עבורכם את רמת הקושי המתאימה ביותר.
            </p>
          </div>
          {diagChecked && (
            <div className="text-xs sm:text-sm font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-xl">
              המלצת רמה מעודכנת: {DIFFICULTY_LABELS[recommendedLevel].he}
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {GLOBAL_DIAGNOSTIC_QUESTIONS.map((q, idx) => (
            <div key={q.id} className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-2">
              <div className="font-en text-xs sm:text-sm font-medium text-slate-900" dir="ltr">
                {idx + 1}. {q.questionEn}
              </div>
              <div className="grid grid-cols-2 gap-1.5" dir="ltr">
                {q.options.map((opt, oIdx) => {
                  const chosen = diagAnswers[q.id] === oIdx;
                  const isCorrect = oIdx === q.correctIndex;
                  let cls = 'bg-white border-slate-200 text-slate-800 hover:bg-slate-100';
                  if (diagChecked) {
                    if (isCorrect) cls = 'bg-emerald-50 border-emerald-600 text-emerald-950 font-semibold';
                    else if (chosen) cls = 'bg-rose-50 border-rose-500 text-rose-950';
                  } else if (chosen) {
                    cls = 'bg-blue-700 border-blue-700 text-white font-semibold';
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setDiagAnswers((prev) => ({ ...prev, [q.id]: oIdx }))}
                      className={`font-en min-h-[38px] px-2.5 py-1.5 rounded-lg border text-left text-xs cursor-pointer transition-colors ${cls}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            disabled={Object.keys(diagAnswers).length < GLOBAL_DIAGNOSTIC_QUESTIONS.length}
            onClick={handleFinishDiag}
            className="min-h-[44px] px-5 py-2 rounded-xl bg-blue-700 text-white text-sm font-medium hover:bg-blue-800 disabled:opacity-40 cursor-pointer"
          >
            בדיקת התוצאה והתאמת רמה
          </button>
          {diagChecked && (
            <button
              type="button"
              onClick={() => {
                setDiagAnswers({});
                setDiagChecked(false);
              }}
              className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              איפוס אבחון
            </button>
          )}
        </div>
      </section>

      {/* Filterable Practice Units Catalog */}
      <section className="space-y-4">
        <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Layers className="w-4 h-4 text-blue-700" />
            <span>בחירת יחידת תרגול ובוחן ({filteredUnits.length})</span>
          </h2>
          <div className="flex flex-wrap gap-2">
            <select
              value={gradeFilter}
              onChange={(e) =>
                setGradeFilter(e.target.value === 'all' ? 'all' : (Number(e.target.value) as GradeLevel))
              }
              className="min-h-[40px] px-3 rounded-xl border border-slate-300 text-xs sm:text-sm bg-white"
            >
              <option value="all">כל הכיתות</option>
              {[7, 8, 9, 10, 11, 12].map((g) => (
                <option key={g} value={g}>
                  כיתה {g}
                </option>
              ))}
            </select>
            <select
              value={domainFilter}
              onChange={(e) => setDomainFilter(e.target.value as SkillDomain | 'all')}
              className="min-h-[40px] px-3 rounded-xl border border-slate-300 text-xs sm:text-sm bg-white"
            >
              <option value="all">כל התחומים</option>
              {Object.entries(DOMAIN_LABELS).map(([k, v]) => (
                <option key={k} value={k}>
                  {v}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredUnits.map((u) => (
            <button
              key={u.id}
              type="button"
              onClick={() => onOpenUnit(u.id)}
              className="text-right bg-white border border-slate-200 rounded-2xl p-4 hover:border-blue-400 transition-all flex flex-col justify-between gap-3 cursor-pointer"
            >
              <div className="space-y-1.5">
                <div className="text-xs text-slate-500 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  <span>
                    {u.estimatedMinutes} דק׳ · כיתות {u.grades.join(', ')} · {DOMAIN_LABELS[u.domain]}
                  </span>
                </div>
                <h3 className="text-base font-bold text-slate-900">{u.titleHe}</h3>
                <p className="font-en text-xs text-slate-500" dir="ltr">
                  {u.titleEn}
                </p>
              </div>
              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-blue-700">
                <span>כניסה לתרגול ובוחן</span>
                <ArrowLeft className="w-4 h-4" />
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
