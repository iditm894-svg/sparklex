import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, HelpCircle, Lightbulb, RotateCcw } from 'lucide-react';
import type { PracticeExercise } from '../types/curriculum';
import { checkExerciseAnswer, ERROR_CATEGORY_LABELS } from '../utils/tutorPrompt';

interface ExerciseCardProps {
  exercise: PracticeExercise;
  indexNumber: number;
  revealImmediately?: boolean;
  onResult?: (result: {
    exerciseId: string;
    isCorrect: boolean;
    userAnswer: string;
    correctAnswer: string;
    errorCategory: string;
  }) => void;
  onAskAiMistake?: (details: {
    questionEn: string;
    studentAnswer: string;
    correctAnswer: string;
  }) => void;
}

export const ExerciseCard: React.FC<ExerciseCardProps> = ({
  exercise,
  indexNumber,
  onResult,
  onAskAiMistake,
}) => {
  const [userInput, setUserInput] = useState('');
  const [selectedWords, setSelectedWords] = useState<string[]>([]);
  const [matchSelections, setMatchSelections] = useState<Record<string, string>>({});
  const [showHint, setShowHint] = useState(false);
  const [checkedState, setCheckedState] = useState<{
    checked: boolean;
    isCorrect: boolean;
    submittedAnswer: string;
  }>({ checked: false, isCorrect: false, submittedAnswer: '' });

  const availableWordBank = React.useMemo(() => {
    if (!exercise.wordBank) return [];
    const remaining = [...exercise.wordBank];
    for (const chosen of selectedWords) {
      const idx = remaining.indexOf(chosen);
      if (idx >= 0) remaining.splice(idx, 1);
    }
    return remaining;
  }, [exercise.wordBank, selectedWords]);

  const shuffledRightOptions = React.useMemo(() => {
    if (!exercise.pairs) return [];
    return [...exercise.pairs.map((p) => p.right)].sort((a, b) => a.localeCompare(b));
  }, [exercise.pairs]);

  const handleCheck = (overrideAnswer?: string) => {
    let answerStr = overrideAnswer ?? userInput;
    let isCorrect = false;

    if (exercise.type === 'word_order') {
      answerStr = selectedWords.join(' ');
      isCorrect = checkExerciseAnswer(answerStr, exercise.correctAnswer, exercise.acceptedAlternatives);
    } else if (exercise.type === 'matching' && exercise.pairs) {
      const allMatched = exercise.pairs.every((pair) => matchSelections[pair.left] === pair.right);
      answerStr = exercise.pairs.map((p) => `${p.left} → ${matchSelections[p.left] || '?'}`).join(' | ');
      isCorrect = allMatched;
    } else {
      isCorrect = checkExerciseAnswer(answerStr, exercise.correctAnswer, exercise.acceptedAlternatives);
    }

    setCheckedState({ checked: true, isCorrect, submittedAnswer: answerStr });
    onResult?.({
      exerciseId: exercise.id,
      isCorrect,
      userAnswer: answerStr,
      correctAnswer: exercise.correctAnswer,
      errorCategory: exercise.errorCategory,
    });
  };

  const handleReset = () => {
    setUserInput('');
    setSelectedWords([]);
    setMatchSelections({});
    setCheckedState({ checked: false, isCorrect: false, submittedAnswer: '' });
  };

  const canSubmit =
    exercise.type === 'word_order'
      ? selectedWords.length > 0
      : exercise.type === 'matching' && exercise.pairs
        ? exercise.pairs.every((p) => Boolean(matchSelections[p.left]))
        : userInput.trim().length > 0;

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="text-xs text-slate-500">
            שאלה {indexNumber} ·{' '}
            {exercise.type === 'mcq'
              ? 'בחירה מרובה'
              : exercise.type === 'fill_blank'
                ? 'השלמת משפט'
                : exercise.type === 'error_correction'
                  ? 'זיהוי ותיקון טעות'
                  : exercise.type === 'word_order'
                    ? 'סידור מילים למשפט'
                    : exercise.type === 'matching'
                      ? 'התאמת זוגות'
                      : exercise.type === 'transformation'
                        ? 'שכתוב והמרה'
                        : 'תשובה קצרה'}
          </div>
          <p className="text-sm sm:text-base font-medium text-slate-900">{exercise.promptHe}</p>
        </div>

        <button
          type="button"
          onClick={() => setShowHint((v) => !v)}
          className="min-h-[40px] px-3 rounded-lg text-xs font-medium text-amber-800 bg-amber-50 hover:bg-amber-100 transition-colors flex items-center gap-1.5 shrink-0 cursor-pointer"
        >
          <Lightbulb className="w-3.5 h-3.5" />
          <span>רמז</span>
        </button>
      </div>

      {/* English Target Prompt */}
      <div className="font-en bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-sm sm:text-base text-slate-900 font-medium">
        {exercise.promptEn}
      </div>

      {showHint && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs sm:text-sm text-amber-900">
          <span className="font-semibold">רמז לפני תשובה: </span>
          {exercise.hintHe}
        </div>
      )}

      {/* Input UI by Exercise Type */}
      {exercise.type === 'mcq' && exercise.options && (
        <div className="grid grid-cols-1 gap-2" dir="ltr">
          {exercise.options.map((opt) => {
            const isSelected = userInput === opt;
            return (
              <button
                key={opt}
                type="button"
                disabled={checkedState.checked && checkedState.isCorrect}
                onClick={() => {
                  setUserInput(opt);
                  if (!checkedState.checked) {
                    // Wait for explicit check or allow instant select then check
                  }
                }}
                className={`font-en min-h-[46px] px-4 py-2.5 rounded-xl border text-left text-sm transition-colors cursor-pointer ${
                  isSelected
                    ? 'border-blue-700 bg-blue-50 text-blue-900 font-semibold'
                    : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
                }`}
              >
                {opt}
              </button>
            );
          })}
        </div>
      )}

      {(exercise.type === 'fill_blank' ||
        exercise.type === 'error_correction' ||
        exercise.type === 'transformation' ||
        exercise.type === 'short_answer') && (
        <div className="space-y-2">
          <input
            type="text"
            dir="ltr"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && canSubmit) handleCheck();
            }}
            placeholder={
              exercise.type === 'fill_blank'
                ? 'Type the missing word(s)...'
                : exercise.type === 'error_correction'
                  ? 'Type the corrected sentence or word...'
                  : 'Type your English answer...'
            }
            className="font-en w-full min-h-[46px] px-4 py-2.5 rounded-xl border border-slate-300 text-sm sm:text-base text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
      )}

      {exercise.type === 'word_order' && exercise.wordBank && (
        <div className="space-y-3" dir="ltr">
          <div className="min-h-[52px] p-3 rounded-xl border border-dashed border-slate-300 bg-slate-50 flex flex-wrap gap-2 items-center">
            {selectedWords.length === 0 ? (
              <span className="text-xs text-slate-400">Tap words below in order to build the sentence...</span>
            ) : (
              selectedWords.map((w, idx) => (
                <button
                  key={`${w}-${idx}`}
                  type="button"
                  onClick={() => setSelectedWords((prev) => prev.filter((_, i) => i !== idx))}
                  className="font-en min-h-[38px] px-3 py-1 rounded-lg bg-blue-700 text-white text-sm font-medium hover:bg-blue-800 cursor-pointer"
                >
                  {w}
                </button>
              ))
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            {availableWordBank.map((w, idx) => (
              <button
                key={`${w}-avail-${idx}`}
                type="button"
                onClick={() => setSelectedWords((prev) => [...prev, w])}
                className="font-en min-h-[40px] px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-800 text-sm hover:bg-slate-50 cursor-pointer"
              >
                {w}
              </button>
            ))}
          </div>
        </div>
      )}

      {exercise.type === 'matching' && exercise.pairs && (
        <div className="space-y-2.5" dir="ltr">
          {exercise.pairs.map((pair) => (
            <div
              key={pair.left}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 rounded-xl border border-slate-200 bg-slate-50"
            >
              <span className="font-en text-sm font-semibold text-slate-900">{pair.left}</span>
              <select
                value={matchSelections[pair.left] || ''}
                onChange={(e) =>
                  setMatchSelections((prev) => ({ ...prev, [pair.left]: e.target.value }))
                }
                className="font-en min-h-[42px] px-3 rounded-lg border border-slate-300 bg-white text-sm text-slate-800"
              >
                <option value="">Select matching ending...</option>
                {shuffledRightOptions.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center gap-2 pt-1">
        <button
          type="button"
          disabled={!canSubmit}
          onClick={() => handleCheck()}
          className="min-h-[44px] px-5 py-2 rounded-xl bg-blue-700 text-white text-sm font-medium hover:bg-blue-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
        >
          בדיקת תשובה
        </button>

        {checkedState.checked && (
          <button
            type="button"
            onClick={handleReset}
            className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-200 text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>נסו שוב</span>
          </button>
        )}
      </div>

      {/* Immediate Feedback */}
      {checkedState.checked && (
        <div
          className={`rounded-xl p-4 border space-y-2 ${
            checkedState.isCorrect
              ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
              : 'bg-rose-50 border-rose-200 text-rose-950'
          }`}
        >
          <div className="flex items-center gap-2 font-semibold text-sm">
            {checkedState.isCorrect ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>תשובה מדויקת!</span>
              </>
            ) : (
              <>
                <AlertTriangle className="w-4 h-4 text-rose-700 shrink-0" />
                <span>
                  עדיין לא מדויק ({ERROR_CATEGORY_LABELS[exercise.errorCategory] || 'בדיקה נוספת'})
                </span>
              </>
            )}
          </div>

          <p className="text-sm leading-relaxed">{exercise.explanationHe}</p>

          {!checkedState.isCorrect && (
            <div className="pt-1 flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs text-rose-900">
                תשובה לדוגמה: <span className="font-en font-semibold">{exercise.correctAnswer}</span>
              </div>
              {onAskAiMistake && (
                <button
                  type="button"
                  onClick={() =>
                    onAskAiMistake({
                      questionEn: exercise.promptEn,
                      studentAnswer: checkedState.submittedAnswer || '(ללא מענה)',
                      correctAnswer: exercise.correctAnswer,
                    })
                  }
                  className="min-h-[38px] px-3 py-1.5 rounded-lg bg-white border border-rose-300 text-rose-900 text-xs font-semibold hover:bg-rose-100 flex items-center gap-1.5 cursor-pointer"
                >
                  <HelpCircle className="w-3.5 h-3.5" />
                  <span>עזרו לי להבין את הטעות</span>
                </button>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
