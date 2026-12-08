import React, { useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  CheckSquare,
  ExternalLink,
  Headphones,
  Mic,
  PenTool,
  Play,
  Send,
  Sparkles,
  Square,
  Volume2,
} from 'lucide-react';
import {
  LISTENING_ACTIVITIES,
  READING_PASSAGES,
  SPEAKING_PROMPTS,
  WRITING_TASKS,
} from '../data/skillsContent';
import type { DifficultyLevel, GradeLevel } from '../types/curriculum';
import { DIFFICULTY_LABELS, speakEnglishText } from '../utils/tutorPrompt';
import { ExerciseCard } from './ExerciseCard';
import { VoiceSpeakingRecorder } from './VoiceSpeakingRecorder';

interface LanguageSkillsHubProps {
  selectedGrade: GradeLevel;
  selectedLevel: DifficultyLevel;
  onAskAiMistake: (details: { questionEn: string; studentAnswer: string; correctAnswer: string }) => void;
}

type SkillTab = 'reading' | 'writing' | 'listening' | 'speaking';

const WRITING_STAGES = [
  { id: 1, titleHe: '1. הבנת המשימה והקהל' },
  { id: 2, titleHe: '2. סיעור מוחות ורעיונות' },
  { id: 3, titleHe: '3. תכנון מבנה וראשי פרקים' },
  { id: 4, titleHe: '4. בחירת מילות קישור ו-Lexical Band' },
  { id: 5, titleHe: '5. כתיבת טיוטה (ללא תיקונים אוטומטיים)' },
  { id: 6, titleHe: '6. בדיקת תוכן ומבנה' },
  { id: 7, titleHe: '7. עריכת לשון ודקדוק' },
  { id: 8, titleHe: '8. שכתוב עצמי ושיפור' },
];

export const LanguageSkillsHub: React.FC<LanguageSkillsHubProps> = ({
  selectedGrade,
  selectedLevel,
  onAskAiMistake,
}) => {
  const [activeTab, setActiveTab] = useState<SkillTab>('reading');
  const [bannerError, setBannerError] = useState(false);

  // Reading Lab State
  const defaultReading = useMemo(
    () => READING_PASSAGES.find((r) => r.grades.includes(selectedGrade)) ?? READING_PASSAGES[0],
    [selectedGrade]
  );
  const [selectedReadingId, setSelectedReadingId] = useState(defaultReading.id);
  const [showReferences, setShowReferences] = useState(false);
  const activeReading = READING_PASSAGES.find((r) => r.id === selectedReadingId) ?? READING_PASSAGES[0];

  // Writing Studio State
  const defaultWriting = useMemo(
    () => WRITING_TASKS.find((w) => w.grades.includes(selectedGrade)) ?? WRITING_TASKS[0],
    [selectedGrade]
  );
  const [selectedWritingId, setSelectedWritingId] = useState(defaultWriting.id);
  const [writingStage, setWritingStage] = useState<number>(1);
  const [studentDraft, setStudentDraft] = useState('');
  const [writingQuestion, setWritingQuestion] = useState('');
  const [writingFeedback, setWritingFeedback] = useState<string | null>(null);
  const [writingLoading, setWritingLoading] = useState(false);
  const [writingError, setWritingError] = useState<string | null>(null);
  const [checkedChecklist, setCheckedChecklist] = useState<Record<number, boolean>>({});
  const activeWriting = WRITING_TASKS.find((w) => w.id === selectedWritingId) ?? WRITING_TASKS[0];

  const draftWordCount = useMemo(() => {
    const trimmed = studentDraft.trim();
    if (!trimmed) return 0;
    return trimmed.split(/\s+/).length;
  }, [studentDraft]);

  // Listening Lab State
  const defaultListening = useMemo(
    () => LISTENING_ACTIVITIES.find((l) => l.grades.includes(selectedGrade)) ?? LISTENING_ACTIVITIES[0],
    [selectedGrade]
  );
  const [selectedListeningId, setSelectedListeningId] = useState(defaultListening.id);
  const [playbackRate, setPlaybackRate] = useState<0.8 | 1.0>(1.0);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [activeLineIdx, setActiveLineIdx] = useState<number | null>(null);
  const [showTranscript, setShowTranscript] = useState(false);
  const stopAudioRef = useRef(false);
  const activeListening = LISTENING_ACTIVITIES.find((l) => l.id === selectedListeningId) ?? LISTENING_ACTIVITIES[0];

  // Speaking & COBE Studio State
  const defaultSpeaking = useMemo(
    () => SPEAKING_PROMPTS.find((s) => s.grades.includes(selectedGrade)) ?? SPEAKING_PROMPTS[0],
    [selectedGrade]
  );
  const [selectedSpeakingId, setSelectedSpeakingId] = useState(defaultSpeaking.id);
  const [spokenText, setSpokenText] = useState('');
  const activeSpeaking = SPEAKING_PROMPTS.find((s) => s.id === selectedSpeakingId) ?? SPEAKING_PROMPTS[0];

  // Handlers: Writing AI Tutor
  const handleAskWritingTutor = async (customMsg?: string) => {
    setWritingLoading(true);
    setWritingError(null);
    try {
      const res = await fetch('/api/ai/writing-tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          grade: selectedGrade,
          level: selectedLevel,
          taskType: activeWriting.taskType,
          stage: writingStage,
          promptEn: activeWriting.promptEn,
          studentDraft,
          studentMessage:
            customMsg ||
            writingQuestion.trim() ||
            `אנא בדוק את הטיוטה/רעיונות שלי לשלב ${writingStage} (${WRITING_STAGES[writingStage - 1]?.titleHe}) ותן משוב מכוון מבלי לכתוב במקומי.`,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'שגיאה בקבלת משוב כתיבה');
      setWritingFeedback(data.reply);
      if (!customMsg) setWritingQuestion('');
    } catch (err) {
      setWritingError(err instanceof Error ? err.message : 'שגיאה בקבלת משוב');
    } finally {
      setWritingLoading(false);
    }
  };

  // Handlers: Sequential Web Speech Audio for Listening
  const handlePlayListening = async () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    stopAudioRef.current = false;
    setIsPlayingAudio(true);

    for (let i = 0; i < activeListening.transcriptLines.length; i++) {
      if (stopAudioRef.current) break;
      setActiveLineIdx(i);
      const line = activeListening.transcriptLines[i];
      await new Promise<void>((resolve) => {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(line.text);
        utter.lang = 'en-US';
        utter.rate = playbackRate;
        utter.pitch = i % 2 === 0 ? 1.0 : 1.08;
        utter.onend = () => resolve();
        utter.onerror = () => resolve();
        window.speechSynthesis.speak(utter);
      });
    }

    setIsPlayingAudio(false);
    setActiveLineIdx(null);
  };

  const handleStopListening = () => {
    stopAudioRef.current = true;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlayingAudio(false);
    setActiveLineIdx(null);
  };

  return (
    <div className="space-y-6">
      {/* Studio Banner */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-8 p-5 sm:p-6 flex flex-col justify-between gap-4">
          <div className="space-y-1.5">
            <div className="text-xs text-slate-500">
              4 מיומנויות השפה · כיתה {selectedGrade} · {DIFFICULTY_LABELS[selectedLevel].shortHe}
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
              מעבדת מיומנויות שפה: קריאה, כתיבה, האזנה ודיבור (COBE)
            </h1>
            <p className="text-sm text-slate-600">
              אימון מעשי ומובנה בארבעת התחומים המרכזיים של תוכנית הלימודים 2020 וחוברת ההערכה 2025.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'reading', label: 'מעבדת קריאה (Reading)', icon: BookOpen },
                { id: 'writing', label: 'סטודיו כתיבה 8 שלבים', icon: PenTool },
                { id: 'listening', label: 'מעבדת האזנה (Listening)', icon: Headphones },
                { id: 'speaking', label: 'תרגול דיבור ו-COBE', icon: Mic },
              ] as const
            ).map((t) => {
              const Icon = t.icon;
              const active = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTab(t.id)}
                  className={`min-h-[44px] px-4 py-2 rounded-xl text-xs sm:text-sm font-medium flex items-center gap-2 transition-colors cursor-pointer ${
                    active
                      ? 'bg-blue-700 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{t.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-4 bg-slate-100 min-h-[160px] lg:min-h-full relative">
          {!bannerError ? (
            <img
              src="/src/assets/images/skills_communication_banner_1795274370823.jpg"
              alt="תרגול מיומנויות קריאה, כתיבה, האזנה ודיבור באנגלית"
              referrerPolicy="no-referrer"
              onError={() => setBannerError(true)}
              className="w-full h-full object-cover max-h-56 lg:max-h-full"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center p-6 text-center text-xs text-slate-500">
              מעבדת תקשורת ומיומנויות שפה · 4-Skills EFL Studio
            </div>
          )}
        </div>
      </div>

      {/* TAB 1: READING LAB */}
      {activeTab === 'reading' && (
        <div className="space-y-5">
          <div className="flex flex-wrap gap-2">
            {READING_PASSAGES.map((passage) => (
              <button
                key={passage.id}
                type="button"
                onClick={() => {
                  setSelectedReadingId(passage.id);
                  setShowReferences(false);
                }}
                className={`min-h-[42px] px-4 py-2 rounded-xl border text-xs sm:text-sm font-medium cursor-pointer transition-colors ${
                  activeReading.id === passage.id
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {passage.titleHe} (כיתות {passage.grades.join(', ')})
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <div className="text-xs text-slate-500">
                    אסטרטגיות: {activeReading.strategies.join(' · ')}
                  </div>
                  <h2 className="font-en text-xl font-bold text-slate-900 mt-1" dir="ltr">
                    {activeReading.titleEn}
                  </h2>
                  {activeReading.bagrutStyle && (
                    <p className="text-xs text-blue-800 mt-1">{activeReading.bagrutStyle}</p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => speakEnglishText(activeReading.textParagraphs.join(' '))}
                  className="min-h-[40px] px-3 rounded-xl border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-1.5 cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>השמעת הטקסט</span>
                </button>
              </div>

              <div className="space-y-3 text-sm sm:text-base leading-relaxed text-slate-800 font-en" dir="ltr">
                {activeReading.textParagraphs.map((para, i) => (
                  <p key={i} className="bg-slate-50 border border-slate-100 rounded-xl p-3.5">
                    <span className="text-xs font-mono text-slate-400 mr-2">[{i + 1}]</span>
                    {para}
                  </p>
                ))}
              </div>

              {activeReading.referenceHighlights && activeReading.referenceHighlights.length > 0 && (
                <div className="pt-2 space-y-2">
                  <button
                    type="button"
                    onClick={() => setShowReferences((v) => !v)}
                    className="min-h-[40px] px-3.5 py-1.5 rounded-xl bg-blue-50 text-blue-800 text-xs font-medium hover:bg-blue-100 cursor-pointer"
                  >
                    {showReferences ? 'הסתרת מילות אזכור (Reference Words)' : 'הצגת מילות אזכור בטקסט (Reference Words)'}
                  </button>
                  {showReferences && (
                    <div className="bg-blue-50/60 border border-blue-200 rounded-xl p-3 space-y-1.5 text-xs">
                      {activeReading.referenceHighlights.map((ref, idx) => (
                        <div key={idx} className="font-en text-slate-800" dir="ltr">
                          <span className="font-semibold text-blue-900">{ref.pronoun}</span> → {ref.refersTo}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              <div className="pt-2 border-t border-slate-100 text-xs text-slate-500 flex items-center justify-between">
                <span>מקור: {activeReading.source.documentName}</span>
                <a
                  href={activeReading.source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 hover:underline inline-flex items-center gap-1"
                >
                  <span>צפייה במסמך</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              {activeReading.questions.map((q, idx) => (
                <ExerciseCard
                  key={q.id}
                  exercise={q}
                  indexNumber={idx + 1}
                  onAskAiMistake={onAskAiMistake}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: PROCESS WRITING STUDIO */}
      {activeTab === 'writing' && (
        <div className="space-y-5">
          <div className="flex flex-wrap gap-2">
            {WRITING_TASKS.map((task) => (
              <button
                key={task.id}
                type="button"
                onClick={() => {
                  setSelectedWritingId(task.id);
                  setWritingFeedback(null);
                  setWritingError(null);
                }}
                className={`min-h-[42px] px-4 py-2 rounded-xl border text-xs sm:text-sm font-medium cursor-pointer transition-colors ${
                  activeWriting.id === task.id
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {task.titleHe}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Left/Main Writing Editor */}
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
              <div className="space-y-1">
                <div className="text-xs text-slate-500">
                  {activeWriting.taskType} · {activeWriting.targetWordsLabelHe}
                </div>
                <div className="font-en bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-sm text-slate-900 font-medium" dir="ltr">
                  {activeWriting.promptEn}
                </div>
              </div>

              {/* 8-Stage Step Selector */}
              <div>
                <div className="text-xs font-semibold text-slate-700 mb-2">
                  תהליך הכתיבה המודרך (8 שלבים — בחרו היכן אתם נמצאים):
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                  {WRITING_STAGES.map((st) => (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => setWritingStage(st.id)}
                      className={`px-2.5 py-2 rounded-xl border text-right text-xs font-medium cursor-pointer transition-colors ${
                        writingStage === st.id
                          ? 'bg-blue-700 text-white border-blue-700'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {st.titleHe}
                    </button>
                  ))}
                </div>
              </div>

              {/* Connectors Bank */}
              <div>
                <div className="text-xs text-slate-500 mb-1.5">הוספת מילות קישור לטיוטה (לחיצה להוספה):</div>
                <div className="flex flex-wrap gap-1.5" dir="ltr">
                  {activeWriting.connectorsBank.map((conn) => (
                    <button
                      key={conn}
                      type="button"
                      onClick={() =>
                        setStudentDraft((prev) => `${prev}${prev && !prev.endsWith(' ') ? ' ' : ''}${conn}, `)
                      }
                      className="font-en px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-xs font-medium text-slate-800 hover:bg-blue-50 hover:border-blue-300 cursor-pointer"
                    >
                      + {conn}
                    </button>
                  ))}
                </div>
              </div>

              {/* Draft Textarea */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-700">הטיוטה שלי באנגלית:</span>
                  <span
                    className={`tabular-nums font-semibold ${
                      activeWriting.id.includes('module-g')
                        ? draftWordCount >= 120 && draftWordCount <= 145
                          ? 'text-emerald-700'
                          : draftWordCount > 0
                            ? 'text-amber-700'
                            : 'text-slate-500'
                        : 'text-slate-600'
                    }`}
                  >
                    ספירת מילים: {draftWordCount}
                    {activeWriting.id.includes('module-g') ? ' (יעד: 120–140)' : ''}
                  </span>
                </div>
                <textarea
                  dir="ltr"
                  rows={8}
                  value={studentDraft}
                  onChange={(e) => setStudentDraft(e.target.value)}
                  placeholder="Start planning or writing your English paragraph/essay here..."
                  className="font-en w-full p-3.5 rounded-xl border border-slate-300 text-sm leading-relaxed text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              {/* Checklist */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-2">
                <div className="text-xs font-semibold text-slate-800 flex items-center gap-1.5">
                  <CheckSquare className="w-4 h-4 text-blue-700" />
                  <span>צ׳ק-ליסט לבדיקה עצמית לפני הגשה:</span>
                </div>
                <div className="space-y-1.5">
                  {activeWriting.checklistHe.map((item, idx) => (
                    <label key={idx} className="flex items-start gap-2 text-xs text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={Boolean(checkedChecklist[idx])}
                        onChange={(e) =>
                          setCheckedChecklist((prev) => ({ ...prev, [idx]: e.target.checked }))
                        }
                        className="mt-0.5 rounded border-slate-300"
                      />
                      <span>{item}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: AI Process Writing Tutor */}
            <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-blue-700" />
                  <h2 className="text-base font-bold text-slate-900">מנחה כתיבה AI (ללא כתיבה במקומך)</h2>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  המנחה בודק את הטיוטה בהתאם לשלב שבחרת ({WRITING_STAGES[writingStage - 1]?.titleHe}), מצביע על נקודות לשיפור ומכוון אותך לשכתוב עצמי.
                </p>

                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    disabled={writingLoading}
                    onClick={() =>
                      handleAskWritingTutor('עזור לי לבנות ראשי פרקים ומשפט פתיחה מתאים למשימה בלי לכתוב את החיבור כולו.')
                    }
                    className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-medium text-slate-800 cursor-pointer"
                  >
                    עזרה בתכנון ומבנה
                  </button>
                  <button
                    type="button"
                    disabled={writingLoading || !studentDraft.trim()}
                    onClick={() =>
                      handleAskWritingTutor('בדוק את הטיוטה שלי מבחינת מענה למטלה, קישוריות, משלב שפה ודקדוק — ותן תיקון מכוון.')
                    }
                    className="px-3 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-xs font-medium text-blue-900 disabled:opacity-40 cursor-pointer"
                  >
                    משוב על הטיוטה שלי
                  </button>
                </div>

                {writingLoading && (
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs text-slate-600">
                    מנתח את הטיוטה שלך לפי השלב הנוכחי...
                  </div>
                )}

                {writingError && (
                  <div className="bg-rose-50 border border-rose-200 rounded-xl p-3 text-xs text-rose-900">
                    {writingError}
                  </div>
                )}

                {writingFeedback && !writingLoading && (
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs sm:text-sm leading-relaxed text-slate-900 whitespace-pre-wrap max-h-[340px] overflow-y-auto">
                    {writingFeedback}
                  </div>
                )}
              </div>

              <div className="pt-3 border-t border-slate-100 flex gap-2">
                <input
                  type="text"
                  value={writingQuestion}
                  onChange={(e) => setWritingQuestion(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && writingQuestion.trim() && !writingLoading) {
                      handleAskWritingTutor();
                    }
                  }}
                  placeholder="שאלה ספציפית על הכתיבה שלך..."
                  className="flex-1 min-h-[44px] px-3 rounded-xl border border-slate-300 text-xs sm:text-sm text-slate-900"
                />
                <button
                  type="button"
                  disabled={writingLoading}
                  onClick={() => handleAskWritingTutor()}
                  className="min-h-[44px] px-4 rounded-xl bg-blue-700 text-white text-xs sm:text-sm font-medium hover:bg-blue-800 disabled:opacity-40 flex items-center gap-1.5 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>משוב</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: LISTENING LAB */}
      {activeTab === 'listening' && (
        <div className="space-y-5">
          <div className="flex flex-wrap gap-2">
            {LISTENING_ACTIVITIES.map((act) => (
              <button
                key={act.id}
                type="button"
                onClick={() => {
                  handleStopListening();
                  setSelectedListeningId(act.id);
                  setShowTranscript(false);
                }}
                className={`min-h-[42px] px-4 py-2 rounded-xl border text-xs sm:text-sm font-medium cursor-pointer transition-colors ${
                  activeListening.id === act.id
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {act.titleHe}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
              <div className="space-y-1">
                <div className="text-xs text-slate-500">
                  כיתות {activeListening.grades.join(', ')} · {activeListening.focusSkillHe}
                </div>
                <h2 className="font-en text-lg font-bold text-slate-900" dir="ltr">
                  {activeListening.titleEn}
                </h2>
                <p className="text-xs text-slate-600">{activeListening.speakerContextHe}</p>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  {!isPlayingAudio ? (
                    <button
                      type="button"
                      onClick={handlePlayListening}
                      className="min-h-[44px] px-5 py-2 rounded-xl bg-blue-700 text-white text-sm font-medium hover:bg-blue-800 flex items-center gap-2 cursor-pointer"
                    >
                      <Play className="w-4 h-4" />
                      <span>הפעלת קטע השמע</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleStopListening}
                      className="min-h-[44px] px-5 py-2 rounded-xl bg-rose-600 text-white text-sm font-medium hover:bg-rose-700 flex items-center gap-2 cursor-pointer"
                    >
                      <Square className="w-4 h-4" />
                      <span>עצירת השמעה</span>
                    </button>
                  )}

                  <div className="flex items-center gap-1 text-xs">
                    <span className="text-slate-500">קצב דיבור:</span>
                    {([0.8, 1.0] as const).map((rate) => (
                      <button
                        key={rate}
                        type="button"
                        onClick={() => setPlaybackRate(rate)}
                        className={`px-2.5 py-1.5 rounded-lg border cursor-pointer ${
                          playbackRate === rate
                            ? 'bg-slate-900 text-white border-slate-900'
                            : 'bg-white text-slate-700 border-slate-200'
                        }`}
                      >
                        {rate === 0.8 ? 'איטי (0.8x)' : 'רגיל (1.0x)'}
                      </button>
                    ))}
                  </div>
                </div>

                {isPlayingAudio && activeLineIdx !== null && (
                  <div className="text-xs text-blue-800 font-medium">
                    מתנגנת שורה {activeLineIdx + 1} מתוך {activeListening.transcriptLines.length} (דובר:{' '}
                    {activeListening.transcriptLines[activeLineIdx]?.speaker})...
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => setShowTranscript((v) => !v)}
                  className="min-h-[40px] px-3.5 py-1.5 rounded-xl border border-slate-300 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  {showTranscript ? 'הסתרת התמליל' : 'הצגת תמליל (לאחר האזנה / לתמיכה)'}
                </button>

                {showTranscript && (
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-2" dir="ltr">
                    {activeListening.transcriptLines.map((line, idx) => (
                      <p
                        key={idx}
                        className={`font-en text-xs sm:text-sm leading-relaxed ${
                          activeLineIdx === idx ? 'text-blue-900 font-semibold' : 'text-slate-800'
                        }`}
                      >
                        <span className="font-bold">{line.speaker}: </span>
                        {line.text}
                      </p>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              {activeListening.questions.map((q, idx) => (
                <ExerciseCard
                  key={q.id}
                  exercise={q}
                  indexNumber={idx + 1}
                  onAskAiMistake={onAskAiMistake}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: SPEAKING & COBE STUDIO */}
      {activeTab === 'speaking' && (
        <div className="space-y-5">
          <div className="flex flex-wrap gap-2">
            {SPEAKING_PROMPTS.map((sp) => (
              <button
                key={sp.id}
                type="button"
                onClick={() => {
                  setSelectedSpeakingId(sp.id);
                  setSpokenText('');
                }}
                className={`min-h-[42px] px-4 py-2 rounded-xl border text-xs sm:text-sm font-medium cursor-pointer transition-colors ${
                  activeSpeaking.id === sp.id
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {sp.titleHe}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
              <div className="space-y-1.5">
                <div className="text-xs text-slate-500">
                  {activeSpeaking.cobePart ? `מתכונת בגרות COBE (16586) · ${activeSpeaking.cobePart}` : 'תקשורת בעל-פה'} · כיתות{' '}
                  {activeSpeaking.grades.join(', ')}
                </div>
                <h2 className="text-lg font-bold text-slate-900">{activeSpeaking.titleHe}</h2>
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2" dir="ltr">
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-en text-sm sm:text-base font-medium text-slate-900">{activeSpeaking.promptEn}</p>
                    <button
                      type="button"
                      onClick={() => speakEnglishText(activeSpeaking.promptEn)}
                      className="text-slate-600 hover:text-blue-700 p-1 shrink-0 cursor-pointer"
                      aria-label="השמעת השאלה באנגלית"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-semibold text-slate-700">נקודות מנחות לתשובה מלאה:</div>
                <ul className="space-y-1 text-xs sm:text-sm text-slate-700 font-en" dir="ltr">
                  {activeSpeaking.guidingBulletsEn.map((b, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-blue-700 font-bold">•</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-semibold text-slate-700">פתיחי משפטים לעזרה (Sentence Starters):</div>
                <div className="flex flex-wrap gap-1.5" dir="ltr">
                  {activeSpeaking.sentenceStartersEn.map((st, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() =>
                        setSpokenText((prev) => `${prev ? prev + ' ' : ''}${st.replace(/\.\.\.$/, '')} `)
                      }
                      className="font-en text-xs px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-slate-800 hover:bg-blue-50 cursor-pointer"
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              {/* Official COBE Rubric Reference */}
              <div className="bg-blue-50/60 border border-blue-200 rounded-xl p-3.5 text-xs text-slate-800 space-y-1">
                <div className="font-semibold text-blue-950">מחוון ההערכה של בגרות COBE (חוברת 2025):</div>
                <div>תוכן והיקף פירוט: 50% · אוצר מילים: 20% · שטף דיבור (Fluency): 15% · דיוק לשוני (Grammar): 15%</div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <VoiceSpeakingRecorder
                prompt={activeSpeaking}
                grade={selectedGrade}
                level={selectedLevel}
                transcript={spokenText}
                onTranscriptChange={setSpokenText}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
