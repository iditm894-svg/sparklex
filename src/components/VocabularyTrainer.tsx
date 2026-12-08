import React, { useMemo, useState } from 'react';
import {
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  ExternalLink,
  RotateCcw,
  Search,
  Volume2,
  AlertCircle,
} from 'lucide-react';
import { LEXICAL_ITEMS } from '../data/vocabulary';
import type { GradeLevel, LexicalItem, SavedWordRecord } from '../types/curriculum';
import { speakEnglishText } from '../utils/tutorPrompt';

interface VocabularyTrainerProps {
  selectedGrade: GradeLevel;
  savedWords: SavedWordRecord[];
  onSaveWord: (payload: {
    wordId: string;
    word: string;
    meaningHe: string;
    easeRating: 'hard' | 'medium' | 'easy';
    reviewCount: number;
  }) => Promise<void>;
  onRemoveSavedWord: (wordId: string) => Promise<void>;
}

export const VocabularyTrainer: React.FC<VocabularyTrainerProps> = ({
  selectedGrade,
  savedWords,
  onSaveWord,
  onRemoveSavedWord,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [bandFilter, setBandFilter] = useState<'all' | 'Band II (Junior High)' | 'Band III (High School / Module E)'>('all');
  const [onlySaved, setOnlySaved] = useState(false);
  const [mode, setMode] = useState<'browse' | 'quiz'>('browse');
  const [busyWordId, setBusyWordId] = useState<string | null>(null);

  // Interactive Quiz State (Module E lexical matching & contextual sentence completion)
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const savedMap = useMemo(() => {
    const map = new Map<string, SavedWordRecord>();
    for (const r of savedWords) {
      map.set(r.wordId, r);
    }
    return map;
  }, [savedWords]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return LEXICAL_ITEMS.filter((item) => {
      if (bandFilter !== 'all' && item.band !== bandFilter) return false;
      if (onlySaved && !savedMap.has(item.id)) return false;
      if (q) {
        const hay = `${item.word} ${item.meaningHe} ${item.collocations.join(' ')} ${item.wordFamily.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [bandFilter, onlySaved, savedMap, searchQuery]);

  const quizItems = useMemo(() => {
    const pool = LEXICAL_ITEMS.filter((item) =>
      selectedGrade <= 9 ? item.band.startsWith('Band II') : true
    );
    return pool.slice(0, 6).map((target, idx) => {
      const distractors = LEXICAL_ITEMS.filter((other) => other.id !== target.id)
        .slice(idx % 4, (idx % 4) + 3)
        .map((d) => d.meaningHe);
      const options = [target.meaningHe, ...distractors].sort((a, b) => a.localeCompare(b));
      const blankSentence = target.exampleEn.replace(
        new RegExp(`\\b${target.word.split(' ')[0]}\\w*`, 'i'),
        '______'
      );
      return {
        item: target,
        blankSentence,
        options,
      };
    });
  }, [selectedGrade]);

  const currentQuizItem = quizItems[quizIndex];

  const handleToggleSave = async (item: LexicalItem) => {
    setBusyWordId(item.id);
    try {
      if (savedMap.has(item.id)) {
        await onRemoveSavedWord(item.id);
      } else {
        await onSaveWord({
          wordId: item.id,
          word: item.word,
          meaningHe: item.meaningHe,
          easeRating: 'medium',
          reviewCount: 0,
        });
      }
    } finally {
      setBusyWordId(null);
    }
  };

  const handleRateWord = async (item: LexicalItem, rating: 'hard' | 'medium' | 'easy') => {
    const existing = savedMap.get(item.id);
    setBusyWordId(item.id);
    try {
      await onSaveWord({
        wordId: item.id,
        word: item.word,
        meaningHe: item.meaningHe,
        easeRating: rating,
        reviewCount: (existing?.reviewCount ?? 0) + 1,
      });
    } finally {
      setBusyWordId(null);
    }
  };

  const handleAnswerQuiz = (choice: string) => {
    if (selectedChoice !== null || !currentQuizItem) return;
    setSelectedChoice(choice);
    if (choice === currentQuizItem.item.meaningHe) {
      setQuizScore((s) => s + 1);
    }
  };

  const handleNextQuiz = () => {
    if (quizIndex + 1 >= quizItems.length) {
      setQuizFinished(true);
    } else {
      setQuizIndex((i) => i + 1);
      setSelectedChoice(null);
    }
  };

  const handleResetQuiz = () => {
    setQuizIndex(0);
    setSelectedChoice(null);
    setQuizScore(0);
    setQuizFinished(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="text-xs text-slate-500">
            אוצר מילים מובנה · Lexical Bands II &amp; III · {savedWords.length} מילים שמורות לחזרה מרווחת
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
            אוצר מילים — משפחות מילים, צירופים וחזרה מרווחת
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl">
            מבוסס על רשימות Lexical Bands של תוכנית הלימודים 2020 ודרישות אוצר המילים בשאלון Module E (16471).
            לחצו על השמעה, הכירו צירופי מילים (Collocations), ושמרו מילים קשות לתרגול חוזר.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setMode('browse')}
            className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
              mode === 'browse'
                ? 'bg-blue-700 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            כרטיסיות וחקר מילים
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('quiz');
              handleResetQuiz();
            }}
            className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
              mode === 'quiz'
                ? 'bg-blue-700 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            בוחן אוצר מילים בהקשר
          </button>
        </div>
      </div>

      {mode === 'browse' ? (
        <>
          {/* Filters */}
          <div className="bg-white border border-slate-200 rounded-2xl p-4 grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
            <div className="md:col-span-5 relative">
              <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="חיפוש מילה באנגלית, פירוש בעברית או צירוף..."
                className="w-full min-h-[44px] pr-10 pl-3 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <div className="md:col-span-4">
              <select
                value={bandFilter}
                onChange={(e) => setBandFilter(e.target.value as typeof bandFilter)}
                className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 text-sm text-slate-800 bg-white"
              >
                <option value="all">כל הרמות (Band II + Band III)</option>
                <option value="Band II (Junior High)">Band II — חטיבת ביניים</option>
                <option value="Band III (High School / Module E)">Band III — תיכון ושאלון E</option>
              </select>
            </div>

            <div className="md:col-span-3">
              <button
                type="button"
                onClick={() => setOnlySaved((v) => !v)}
                className={`w-full min-h-[44px] px-3 rounded-xl border text-sm font-medium flex items-center justify-center gap-2 cursor-pointer transition-colors ${
                  onlySaved
                    ? 'bg-blue-50 border-blue-700 text-blue-800'
                    : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <BookmarkCheck className="w-4 h-4" />
                <span>מילים שמורות ({savedWords.length})</span>
              </button>
            </div>
          </div>

          {/* Vocabulary Cards */}
          {filteredItems.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center text-sm text-slate-600">
              לא נמצאו מילים התואמות לסינון הנוכחי. נסו לנקות את שדה החיפוש או לבחור את כל ה-Bands.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredItems.map((item) => {
                const savedRec = savedMap.get(item.id);
                const isBusy = busyWordId === item.id;

                return (
                  <article
                    key={item.id}
                    className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="text-xs text-slate-500">
                            {item.band} · {item.partOfSpeech} · כיתות {item.grades.join(', ')}
                          </div>
                          <div className="flex items-center gap-2.5 mt-1" dir="ltr">
                            <h2 className="font-en text-xl font-bold text-slate-900">{item.word}</h2>
                            <button
                              type="button"
                              onClick={() => speakEnglishText(item.word)}
                              aria-label={`השמעת המילה ${item.word}`}
                              className="min-h-[36px] min-w-[36px] rounded-lg border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-100 cursor-pointer"
                            >
                              <Volume2 className="w-4 h-4" />
                            </button>
                          </div>
                          <p className="text-base font-semibold text-blue-800 mt-0.5">{item.meaningHe}</p>
                        </div>

                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => handleToggleSave(item)}
                          className={`min-h-[42px] px-3 rounded-xl border text-xs font-medium flex items-center gap-1.5 shrink-0 cursor-pointer transition-colors ${
                            savedRec
                              ? 'bg-blue-50 border-blue-700 text-blue-800'
                              : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          {savedRec ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                          <span>{savedRec ? 'שמור לחזרה' : 'שמירה לתרגול'}</span>
                        </button>
                      </div>

                      {/* Example */}
                      <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 space-y-1">
                        <div className="flex items-start justify-between gap-2">
                          <p className="font-en text-sm text-slate-900 font-medium" dir="ltr">
                            {item.exampleEn}
                          </p>
                          <button
                            type="button"
                            onClick={() => speakEnglishText(item.exampleEn)}
                            aria-label="השמעת משפט הדוגמה"
                            className="text-slate-500 hover:text-blue-700 shrink-0 p-1 cursor-pointer"
                          >
                            <Volume2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-xs text-slate-600">{item.exampleHe}</p>
                      </div>

                      {/* Word Family & Collocations */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                        <div>
                          <div className="font-semibold text-slate-700 mb-1">משפחת מילים (Word Family)</div>
                          <p className="font-en text-slate-600" dir="ltr">
                            {item.wordFamily.join(' · ')}
                          </p>
                        </div>
                        <div>
                          <div className="font-semibold text-slate-700 mb-1">צירופים נפוצים (Collocations)</div>
                          <p className="font-en text-slate-600" dir="ltr">
                            {item.collocations.join(' · ')}
                          </p>
                        </div>
                      </div>

                      {item.commonConfusion && (
                        <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-2.5 text-xs text-amber-950 flex items-start gap-2">
                          <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                          <span>{item.commonConfusion}</span>
                        </div>
                      )}
                    </div>

                    {/* Spaced Repetition & Source */}
                    <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-1.5">
                        <span className="text-slate-500">תזמון חזרה:</span>
                        {(
                          [
                            { id: 'hard', label: 'קשה (מחר)' },
                            { id: 'medium', label: 'בינוני (3 ימים)' },
                            { id: 'easy', label: 'קל (שבוע)' },
                          ] as const
                        ).map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            disabled={isBusy}
                            onClick={() => handleRateWord(item, opt.id)}
                            className={`px-2.5 py-1 rounded-lg border transition-colors cursor-pointer ${
                              savedRec?.easeRating === opt.id
                                ? 'bg-slate-900 text-white border-slate-900'
                                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>

                      <a
                        href={item.source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-700 hover:underline inline-flex items-center gap-1"
                      >
                        <span>{item.source.documentName}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </>
      ) : (
        /* Vocabulary Context Quiz Mode */
        <div className="max-w-2xl mx-auto bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
          {quizFinished ? (
            <div className="text-center space-y-4 py-4">
              <CheckCircle2 className="w-10 h-10 text-emerald-700 mx-auto" />
              <h2 className="text-xl font-bold text-slate-900">סיימת את בוחן אוצר המילים!</h2>
              <p className="text-base text-slate-700 tabular-nums">
                ציון: <span className="font-bold text-blue-800">{quizScore}</span> מתוך {quizItems.length}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleResetQuiz}
                  className="min-h-[44px] px-5 py-2 rounded-xl bg-blue-700 text-white text-sm font-medium hover:bg-blue-800 flex items-center gap-2 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>תרגול נוסף</span>
                </button>
                <button
                  type="button"
                  onClick={() => setMode('browse')}
                  className="min-h-[44px] px-5 py-2 rounded-xl border border-slate-300 text-sm text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  חזרה לרשימת המילים
                </button>
              </div>
            </div>
          ) : currentQuizItem ? (
            <>
              <div className="flex items-center justify-between text-xs text-slate-500 tabular-nums">
                <span>
                  שאלה {quizIndex + 1} מתוך {quizItems.length} · {currentQuizItem.item.band}
                </span>
                <span>ניקוד מצטבר: {quizScore}</span>
              </div>

              <div className="space-y-2">
                <p className="text-sm font-medium text-slate-700">
                  זהו את המשמעות המדויקת של המילה בתוך ההקשר הבא:
                </p>
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2" dir="ltr">
                  <div className="flex items-center justify-between">
                    <span className="font-en text-xl font-bold text-blue-900">{currentQuizItem.item.word}</span>
                    <button
                      type="button"
                      onClick={() => speakEnglishText(currentQuizItem.item.exampleEn)}
                      className="text-slate-600 hover:text-blue-700 p-1 cursor-pointer"
                      aria-label="השמעת משפט"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="font-en text-sm text-slate-700">{currentQuizItem.item.exampleEn}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-2.5">
                {currentQuizItem.options.map((opt) => {
                  const isCorrect = opt === currentQuizItem.item.meaningHe;
                  const isChosen = selectedChoice === opt;
                  let style = 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50';
                  if (selectedChoice !== null) {
                    if (isCorrect) style = 'border-emerald-600 bg-emerald-50 text-emerald-950 font-semibold';
                    else if (isChosen) style = 'border-rose-500 bg-rose-50 text-rose-950';
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={selectedChoice !== null}
                      onClick={() => handleAnswerQuiz(opt)}
                      className={`min-h-[46px] px-4 py-2.5 rounded-xl border text-right text-sm transition-colors cursor-pointer ${style}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {selectedChoice !== null && (
                <div className="space-y-3 pt-2 border-t border-slate-100">
                  <div className="text-xs sm:text-sm text-slate-700">
                    <span className="font-semibold">תרגום מלא: </span>
                    {currentQuizItem.item.exampleHe}
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => handleRateWord(currentQuizItem.item, selectedChoice === currentQuizItem.item.meaningHe ? 'easy' : 'hard')}
                      className="min-h-[42px] px-3.5 py-2 rounded-xl border border-slate-300 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                    >
                      {savedMap.has(currentQuizItem.item.id) ? 'עדכון תדירות חזרה' : 'שמירה לרשימה האישית'}
                    </button>
                    <button
                      type="button"
                      onClick={handleNextQuiz}
                      className="min-h-[44px] px-5 py-2 rounded-xl bg-blue-700 text-white text-sm font-medium hover:bg-blue-800 cursor-pointer"
                    >
                      {quizIndex + 1 >= quizItems.length ? 'סיכום הבוחן' : 'לשאלה הבאה'}
                    </button>
                  </div>
                </div>
              )}
            </>
          ) : null}
        </div>
      )}
    </div>
  );
};
