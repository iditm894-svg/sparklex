import React, { useEffect, useState } from 'react';
import { HelpCircle, Send, Sparkles, X } from 'lucide-react';
import type { DifficultyLevel, GradeLevel, MicroLearningUnit } from '../types/curriculum';
import { DIFFICULTY_LABELS } from '../utils/tutorPrompt';

interface PersonalAiAgentModalProps {
  isOpen: boolean;
  onClose: () => void;
  grade: GradeLevel;
  level: DifficultyLevel;
  activeUnit?: MicroLearningUnit;
  mistakeContext?: {
    questionEn: string;
    studentAnswer: string;
    correctAnswer: string;
  } | null;
}

interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export const PersonalAiAgentModal: React.FC<PersonalAiAgentModalProps> = ({
  isOpen,
  onClose,
  grade,
  level,
  activeUnit,
  mistakeContext,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setErrorMsg(null);
    if (mistakeContext) {
      setMessages([]);
      triggerTutorCall('mistake_help', [], mistakeContext);
    } else if (messages.length === 0) {
      setMessages([
        {
          role: 'model',
          text: activeUnit
            ? `שלום! אני הסוכן האישי שלך ב-SparkLex (כיתה ${grade}, ${DIFFICULTY_LABELS[level].shortHe}). אנחנו עובדים עכשיו על "${activeUnit.titleHe}". תרצה/י הסבר קצר, שאלת תרגול אחת לבדיקת הבנה, או עזרה בטעות מסוימת?`
            : `שלום! אני הסוכן האישי שלך ב-SparkLex (כיתה ${grade}, ${DIFFICULTY_LABELS[level].shortHe}). מה תרצה/י ללמוד או לתרגל היום? אפשר לבקש נושא בדקדוק, אוצר מילים, קריאה, כתיבה או הכנה ל-Module E/G/COBE.`,
        },
      ]);
    }
  }, [isOpen, mistakeContext]);

  const triggerTutorCall = async (
    mode: 'general' | 'mistake_help' | 'guided_session',
    history: ChatMessage[],
    mistake?: { questionEn: string; studentAnswer: string; correctAnswer: string } | null
  ) => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch('/api/ai/tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          grade,
          level,
          topicTitle: activeUnit ? `${activeUnit.titleEn} (${activeUnit.titleHe})` : 'לימוד אנגלית לפי תוכנית הלימודים 2020',
          curriculumContext: activeUnit
            ? `${activeUnit.source.documentName} · ${activeUnit.source.section} · Objective: ${activeUnit.learningObjectiveHe}`
            : `Israeli Ministry of Education English Curriculum 2020 · Grade ${grade}`,
          mode,
          messages: history,
          mistakeDetails: mistake ?? undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'שגיאה בחיבור לסוכן הלמידה');
      }
      setMessages((prev) => [...prev, { role: 'model', text: data.reply }]);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'שגיאה בלתי צפויה');
    } finally {
      setLoading(false);
    }
  };

  const handleSend = async (customText?: string, mode: 'general' | 'guided_session' = 'general') => {
    const text = (customText ?? input).trim();
    if (!text || loading) return;
    const nextHistory: ChatMessage[] = [...messages, { role: 'user', text }];
    setMessages(nextHistory);
    if (!customText) setInput('');
    await triggerTutorCall(mode, nextHistory, null);
  };

  if (!isOpen) return null;

  return (
    <div className="no-print fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="bg-white w-full sm:max-w-2xl h-[88vh] sm:h-[80vh] rounded-t-3xl sm:rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-3 bg-slate-50">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-blue-700 text-white flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-bold text-slate-900">סוכן הלמידה של <span className="font-en">SparkLex</span></h2>
              <p className="text-xs text-slate-500">
                כיתה {grade} · {DIFFICULTY_LABELS[level].shortHe}
                {activeUnit ? ` · ${activeUnit.titleHe}` : ''}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="סגירת סוכן"
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-500 hover:bg-slate-200 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Pedagogical Starters */}
        <div className="px-4 py-2.5 border-b border-slate-100 flex items-center gap-2 overflow-x-auto bg-white">
          <button
            type="button"
            disabled={loading}
            onClick={() => handleSend('צור לי סשן למידה קצר בן 3 שלבים לרמה שלי, ותתחיל בשאלה אחת לבדיקת ידע.', 'guided_session')}
            className="min-h-[36px] px-3 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-medium text-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
          >
            סשן למידה קצר
          </button>
          <button
            type="button"
            disabled={loading}
            onClick={() => handleSend('תן לי משפט תרגול אחד מתאים לרמה שלי ואל תגלה את התשובה עד שאענה.', 'general')}
            className="min-h-[36px] px-3 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-medium text-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
          >
            שאלת תרגול אחת
          </button>
          <button
            type="button"
            disabled={loading}
            onClick={() => handleSend('הסבר לי בפשטות מהי הטעות הנפוצה ביותר של ישראלים בנושא הזה ואיך לזהות אותה.', 'general')}
            className="min-h-[36px] px-3 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-medium text-slate-800 whitespace-nowrap shrink-0 flex items-center gap-1 cursor-pointer"
          >
            <HelpCircle className="w-3.5 h-3.5 text-blue-700" />
            <span>הבנת טעויות נפוצות</span>
          </button>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3 bg-slate-50/50">
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`flex ${m.role === 'user' ? 'justify-start' : 'justify-end'}`}
            >
              <div
                className={`max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                  m.role === 'user'
                    ? 'bg-blue-700 text-white'
                    : 'bg-white border border-slate-200 text-slate-900'
                }`}
              >
                {m.text}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex justify-end">
              <div className="bg-white border border-slate-200 rounded-2xl px-4 py-3 text-xs text-slate-500">
                מנתח לפי תוכנית הלימודים ומכין מענה...
              </div>
            </div>
          )}

          {errorMsg && (
            <div className="bg-rose-50 border border-rose-200 rounded-xl p-3.5 text-xs sm:text-sm text-rose-900">
              {errorMsg}
            </div>
          )}
        </div>

        {/* Input Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="p-3 sm:p-4 border-t border-slate-200 bg-white flex items-center gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="כתבו שאלה בעברית או תשובה לתרגול באנגלית..."
            className="flex-1 min-h-[46px] px-4 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
          <button
            type="submit"
            disabled={!input.trim() || loading}
            className="min-h-[46px] px-4 rounded-xl bg-blue-700 text-white text-sm font-medium hover:bg-blue-800 disabled:opacity-40 flex items-center gap-1.5 shrink-0 cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span className="hidden sm:inline">שליחה</span>
          </button>
        </form>
      </div>
    </div>
  );
};
