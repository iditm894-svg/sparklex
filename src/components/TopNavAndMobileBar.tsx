import React, { useState } from 'react';
import {
  BookOpen,
  Compass,
  GraduationCap,
  LayoutGrid,
  Menu,
  MessageSquare,
  ShieldCheck,
  TrendingUp,
  User,
  X,
} from 'lucide-react';
import type { GradeLevel } from '../types/curriculum';

export type NavSectionId =
  | 'home'
  | 'junior_high'
  | 'high_school_5pt'
  | 'curriculum_topics'
  | 'practice_quizzes'
  | 'vocabulary'
  | 'skills'
  | 'student_hub'
  | 'teacher_dashboard'
  | 'progress';

export const ALL_NAV_SECTIONS: { id: NavSectionId; label: string; group: 'learn' | 'practice' | 'manage' }[] = [
  { id: 'junior_high', label: 'חטיבת ביניים', group: 'learn' },
  { id: 'high_school_5pt', label: 'תיכון – 5 יחידות', group: 'learn' },
  { id: 'curriculum_topics', label: 'למידה לפי נושא', group: 'learn' },
  { id: 'practice_quizzes', label: 'תרגול ובחנים', group: 'practice' },
  { id: 'vocabulary', label: 'אוצר מילים', group: 'practice' },
  { id: 'skills', label: 'מיומנויות שפה', group: 'practice' },
  { id: 'student_hub', label: 'אזור אישי לתלמיד', group: 'manage' },
  { id: 'teacher_dashboard', label: 'אזור מורה', group: 'manage' },
  { id: 'progress', label: 'מעקב התקדמות', group: 'manage' },
];

interface TopNavAndMobileBarProps {
  activeSection: NavSectionId;
  onNavigate: (section: NavSectionId) => void;
  selectedGrade: GradeLevel;
  teacherPreviewMode: boolean;
  onExitTeacherPreview: () => void;
  onOpenAgentModal: () => void;
}

export const TopNavAndMobileBar: React.FC<TopNavAndMobileBarProps> = ({
  activeSection,
  onNavigate,
  selectedGrade,
  teacherPreviewMode,
  onExitTeacherPreview,
  onOpenAgentModal,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Desktop Top Bar Contract: [Brand title, one line] — [4-5 concise single-line nav links] — [1 primary action]
  const desktopTopLinks: { id: NavSectionId; label: string }[] = [
    { id: 'junior_high', label: 'חטיבת ביניים' },
    { id: 'high_school_5pt', label: 'תיכון 5 יח״ל' },
    { id: 'curriculum_topics', label: 'למידה לפי נושא' },
    { id: 'skills', label: 'מיומנויות שפה' },
    { id: 'vocabulary', label: 'אוצר מילים' },
  ];

  return (
    <>
      {teacherPreviewMode && (
        <div className="no-print bg-slate-900 text-white px-4 py-2 text-xs sm:text-sm flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-blue-300 shrink-0" />
            <span>מצב תצוגת תלמיד (תצוגה מקדימה למורה) — כיתה {selectedGrade}</span>
          </div>
          <button
            type="button"
            onClick={onExitTeacherPreview}
            className="px-3 py-1 bg-white text-slate-900 rounded-md font-medium text-xs hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0"
          >
            חזרה לאזור מורה
          </button>
        </div>
      )}

      {/* Desktop Top Bar (Strict 3-Zone Contract) */}
      <header className="no-print sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 md:h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Modern SparkLex Brand Wordmark */}
          <button
            type="button"
            onClick={() => onNavigate('home')}
            dir="ltr"
            className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 group cursor-pointer"
          >
            <span className="w-7 h-7 rounded-lg bg-slate-900 text-white flex items-center justify-center group-hover:bg-blue-700 transition-colors">
              <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 3l2.4 6.6L21 12l-6.6 2.4L12 21l-2.4-6.6L3 12l6.6-2.4L12 3z" />
              </svg>
            </span>
            <span className="font-en text-lg md:text-xl font-bold tracking-tight text-slate-900 group-hover:text-blue-700 transition-colors">
              Spark<span className="text-blue-700 group-hover:text-slate-900 transition-colors">Lex</span>
            </span>
          </button>

          {/* Zone 2: 5 single-line concise nav links */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600" aria-label="ניווט ראשי">
            {desktopTopLinks.map((link) => {
              const active = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => onNavigate(link.id)}
                  className={`py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer border-b-2 ${
                    active
                      ? 'text-blue-700 border-blue-700 font-semibold'
                      : 'border-transparent hover:text-slate-900 hover:border-slate-300'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary CTA (Desktop) + Mobile menu trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenAgentModal}
              className="hidden md:inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" />
              <span>סוכן למידה AI</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="פתיחת תפריט מלא"
              className="lg:hidden min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Clean Secondary Navigation Strip (Desktop: exposes remaining 4 of the 9 sections cleanly below header bar) */}
        <div className="hidden lg:block bg-slate-50/90 border-t border-slate-200/80">
          <div className="max-w-7xl mx-auto px-6 py-1.5 flex items-center justify-between text-xs text-slate-600">
            <div className="flex items-center gap-5">
              {(
                [
                  { id: 'practice_quizzes', label: 'תרגול ובחנים' },
                  { id: 'student_hub', label: 'אזור אישי לתלמיד' },
                  { id: 'progress', label: 'מעקב התקדמות' },
                  { id: 'teacher_dashboard', label: 'אזור מורה' },
                ] as { id: NavSectionId; label: string }[]
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className={`py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    activeSection === item.id
                      ? 'text-blue-700 font-semibold underline underline-offset-4'
                      : 'hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <div className="text-slate-500 whitespace-nowrap">
              כיתה פעילה: כיתה {selectedGrade} · תוכנית 2020 ובגרות 5 יח״ל
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Full Navigation Drawer / Sheet */}
      {mobileMenuOpen && (
        <div className="no-print fixed inset-0 z-50 lg:hidden bg-black/40 backdrop-blur-xs" onClick={() => setMobileMenuOpen(false)}>
          <div
            className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl p-5 max-h-[82vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-10 h-1.5 bg-slate-300 rounded-full mx-auto mb-4" />
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-bold text-slate-900">כל מדורי האתר (9 מדורים)</h2>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="grid grid-cols-1 gap-1.5">
              <button
                type="button"
                onClick={() => {
                  onNavigate('home');
                  setMobileMenuOpen(false);
                }}
                className={`min-h-[46px] px-4 rounded-xl text-right text-sm font-medium flex items-center justify-between ${
                  activeSection === 'home' ? 'bg-blue-50 text-blue-800 font-semibold' : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <span>דף הבית — בחירת כיתה ורמה</span>
                <Compass className="w-4 h-4" />
              </button>
              {ALL_NAV_SECTIONS.map((sec) => (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => {
                    onNavigate(sec.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`min-h-[46px] px-4 rounded-xl text-right text-sm font-medium flex items-center justify-between ${
                    activeSection === sec.id ? 'bg-blue-50 text-blue-800 font-semibold' : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span>{sec.label}</span>
                  <span className="text-xs text-slate-400">
                    {sec.group === 'learn' ? 'מסלול' : sec.group === 'practice' ? 'תרגול' : 'ניהול'}
                  </span>
                </button>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-slate-200">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAgentModal();
                }}
                className="w-full h-12 rounded-xl bg-blue-700 text-white font-medium text-sm flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-4 h-4" />
                <span>פתיחת סוכן הלמידה האישי (AI)</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Fixed Bottom Thumb Bar (<= 64px height so top+bottom sticky <= 15% viewport!) */}
      <nav
        className="no-print fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-white/95 backdrop-blur-md border-t border-slate-200"
        aria-label="ניווט תחתון לנייד"
      >
        <div className="grid grid-cols-5 h-15 items-center">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className={`min-h-[44px] flex flex-col items-center justify-center text-[11px] font-medium ${
              activeSection === 'home' ? 'text-blue-700 font-semibold' : 'text-slate-500'
            }`}
          >
            <LayoutGrid className="w-5 h-5 mb-0.5" />
            <span>ראשי</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('curriculum_topics')}
            className={`min-h-[44px] flex flex-col items-center justify-center text-[11px] font-medium ${
              activeSection === 'curriculum_topics' || activeSection === 'junior_high' || activeSection === 'high_school_5pt'
                ? 'text-blue-700 font-semibold'
                : 'text-slate-500'
            }`}
          >
            <BookOpen className="w-5 h-5 mb-0.5" />
            <span>נושאים</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('skills')}
            className={`min-h-[44px] flex flex-col items-center justify-center text-[11px] font-medium ${
              activeSection === 'skills' || activeSection === 'vocabulary' || activeSection === 'practice_quizzes'
                ? 'text-blue-700 font-semibold'
                : 'text-slate-500'
            }`}
          >
            <GraduationCap className="w-5 h-5 mb-0.5" />
            <span>תרגול</span>
          </button>
          <button
            type="button"
            onClick={onOpenAgentModal}
            className="min-h-[44px] flex flex-col items-center justify-center text-[11px] font-medium text-blue-700"
          >
            <MessageSquare className="w-5 h-5 mb-0.5" />
            <span>סוכן AI</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate(activeSection === 'student_hub' ? 'progress' : 'student_hub')}
            className={`min-h-[44px] flex flex-col items-center justify-center text-[11px] font-medium ${
              activeSection === 'student_hub' || activeSection === 'progress' || activeSection === 'teacher_dashboard'
                ? 'text-blue-700 font-semibold'
                : 'text-slate-500'
            }`}
          >
            {activeSection === 'progress' ? <TrendingUp className="w-5 h-5 mb-0.5" /> : <User className="w-5 h-5 mb-0.5" />}
            <span>אישי</span>
          </button>
        </div>
      </nav>
    </>
  );
};
