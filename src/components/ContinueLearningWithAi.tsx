import React, { useState } from 'react';
import { Check, Copy, ExternalLink, Sparkles } from 'lucide-react';
import type { DifficultyLevel, GradeLevel } from '../types/curriculum';
import { DIFFICULTY_LABELS } from '../utils/tutorPrompt';

interface ContinueLearningWithAiProps {
  promptText: string;
  grade: GradeLevel;
  level: DifficultyLevel;
  compact?: boolean;
}

type ActionFeedback = {
  type: 'copied' | 'gemini' | 'chatgpt' | 'error';
  messageEn?: string;
  messageHe: string;
};

async function copyTextReliable(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to execCommand fallback
    }
  }
  if (typeof document !== 'undefined') {
    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.top = '-9999px';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(textarea);
      return ok;
    } catch {
      return false;
    }
  }
  return false;
}

export const ContinueLearningWithAi: React.FC<ContinueLearningWithAiProps> = ({
  promptText,
  grade,
  level,
  compact = false,
}) => {
  const [feedback, setFeedback] = useState<ActionFeedback | null>(null);

  const chatGptUrl = 'https://chatgpt.com/';
  const geminiUrl = 'https://gemini.google.com/app';

  const handleCopyPrompt = async () => {
    const ok = await copyTextReliable(promptText);
    if (ok) {
      setFeedback({
        type: 'copied',
        messageEn: 'Prompt copied successfully.',
        messageHe: 'הפרומפט הועתק בהצלחה ללוח.',
      });
    } else {
      setFeedback({
        type: 'error',
        messageHe: 'לא ניתן היה להעתיק אוטומטית בדפדפן זה. נסו לאשר הרשאת לוח בדפדפן.',
      });
    }
  };

  const handleOpenGemini = () => {
    void copyTextReliable(promptText).then((ok) => {
      setFeedback({
        type: 'gemini',
        messageEn: ok ? 'Prompt copied! Paste (Ctrl+V) and send in Gemini.' : undefined,
        messageHe: ok
          ? 'Gemini נפתח בחלון חדש. הפרומפט המלא הועתק ללוח אוטומטית — פשוט הדביקו (Ctrl+V / Paste) בתיבת השיחה ושלחו.'
          : 'Gemini נפתח בחלון חדש. לחצו על "Copy Prompt" והדביקו את הפרומפט בתיבת השיחה.',
      });
    });
  };

  const handleOpenChatGpt = () => {
    void copyTextReliable(promptText).then((ok) => {
      setFeedback({
        type: 'chatgpt',
        messageEn: ok ? 'Prompt copied! Paste (Ctrl+V) and send in ChatGPT.' : undefined,
        messageHe: ok
          ? 'ChatGPT נפתח בחלון חדש. הפרומפט המלא הועתק ללוח אוטומטית — פשוט הדביקו (Ctrl+V / Paste) בתיבת השיחה ושלחו.'
          : 'ChatGPT נפתח בחלון חדש. לחצו על "Copy Prompt" והדביקו את הפרומפט בתיבת השיחה.',
      });
    });
  };

  return (
    <section
      className={`bg-white border border-slate-200 rounded-2xl ${compact ? 'p-4 sm:p-5' : 'p-5 sm:p-6'} space-y-4`}
      aria-label="Continue learning with AI"
    >
      <div className="space-y-1">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-en text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2" dir="ltr">
            <Sparkles className="w-4 h-4 text-blue-700 shrink-0" />
            <span>Continue learning with AI</span>
          </h2>
          <span className="text-xs text-slate-500">
            כיתה {grade} · {DIFFICULTY_LABELS[level].shortHe}
          </span>
        </div>
        <p className="text-xs sm:text-sm text-slate-600">
          תרגול מודרך צעד אחר צעד עם מורה פרטי מותאם ליחידה זו — לחצו והמשיכו בלחיצה אחת:
        </p>
      </div>

      {/* Three Large Mobile-Friendly Action Buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        <button
          type="button"
          onClick={() => void handleCopyPrompt()}
          className="min-h-[48px] px-4 py-2.5 rounded-xl bg-blue-700 text-white text-sm font-semibold hover:bg-blue-800 active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          {feedback?.type === 'copied' ? (
            <Check className="w-4 h-4 shrink-0" />
          ) : (
            <Copy className="w-4 h-4 shrink-0" />
          )}
          <span className="font-en" dir="ltr">Copy Prompt</span>
        </button>

        <a
          href={geminiUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleOpenGemini}
          className="min-h-[48px] px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 text-sm font-semibold hover:bg-slate-50 active:scale-[0.99] transition-all flex items-center justify-center gap-2"
        >
          <span className="font-en" dir="ltr">Open Gemini</span>
          <ExternalLink className="w-4 h-4 text-slate-500 shrink-0" />
        </a>

        <a
          href={chatGptUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleOpenChatGpt}
          className="min-h-[48px] px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 text-sm font-semibold hover:bg-slate-50 active:scale-[0.99] transition-all flex items-center justify-center gap-2"
        >
          <span className="font-en" dir="ltr">Open ChatGPT</span>
          <ExternalLink className="w-4 h-4 text-slate-500 shrink-0" />
        </a>
      </div>

      {feedback && (
        <div
          role="status"
          className={`rounded-xl p-3 text-xs sm:text-sm border space-y-0.5 ${
            feedback.type === 'error'
              ? 'bg-rose-50 border-rose-200 text-rose-900'
              : 'bg-emerald-50 border-emerald-200 text-emerald-950'
          }`}
        >
          {feedback.messageEn && (
            <div className="font-en font-semibold" dir="ltr">
              {feedback.messageEn}
            </div>
          )}
          <div>{feedback.messageHe}</div>
        </div>
      )}
    </section>
  );
};
