import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Mic,
  RotateCcw,
  Sparkles,
  Square,
  Volume2,
} from 'lucide-react';
import type { DifficultyLevel, GradeLevel, SpeakingPrompt } from '../types/curriculum';
import { speakEnglishText } from '../utils/tutorPrompt';

interface SpeakingEvaluationResult {
  recognizedTranscriptEn: string;
  overallFeedbackHe: string;
  pronunciationFeedback: {
    assessedFromAudio: boolean;
    scoreLabelHe: string;
    assessmentHe: string;
    wordsToPractice: { word: string; tipHe: string }[];
  };
  grammarFeedback: {
    scoreLabelHe: string;
    assessmentHe: string;
    corrections: { original: string; corrected: string; ruleHe: string }[];
  };
  cobeCriteria: {
    contentHe: string;
    vocabularyHe: string;
    fluencyHe: string;
  };
  upgradedSentenceEn: string;
}

interface VoiceSpeakingRecorderProps {
  prompt: SpeakingPrompt;
  grade: GradeLevel;
  level: DifficultyLevel;
  transcript: string;
  onTranscriptChange: (val: string) => void;
}

interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult: (e: {
    resultIndex: number;
    results: ArrayLike<{ 0: { transcript: string }; isFinal: boolean }>;
  }) => void;
  onerror: () => void;
  onend: () => void;
  start: () => void;
  stop: () => void;
}

function pickSupportedAudioMime(): string {
  if (typeof MediaRecorder === 'undefined') return '';
  const candidates = [
    'audio/webm;codecs=opus',
    'audio/webm',
    'audio/mp4',
    'audio/ogg;codecs=opus',
    'audio/ogg',
  ];
  for (const mime of candidates) {
    if (MediaRecorder.isTypeSupported(mime)) return mime;
  }
  return '';
}

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      const commaIdx = result.indexOf(',');
      resolve(commaIdx >= 0 ? result.slice(commaIdx + 1) : result);
    };
    reader.onerror = () => reject(new Error('שגיאה בקריאת קובץ השמע'));
    reader.readAsDataURL(blob);
  });
}

function formatDuration(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const VoiceSpeakingRecorder: React.FC<VoiceSpeakingRecorderProps> = ({
  prompt,
  grade,
  level,
  transcript,
  onTranscriptChange,
}) => {
  const [isRecording, setIsRecording] = useState(false);
  const [autoAnalyzeOnStop, setAutoAnalyzeOnStop] = useState(true);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [interimText, setInterimText] = useState('');
  const [audioLevels, setAudioLevels] = useState<number[]>([12, 16, 12, 18, 14, 16, 12]);
  const [recordedBlob, setRecordedBlob] = useState<Blob | null>(null);
  const [recordedMime, setRecordedMime] = useState<string>('audio/webm');
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [evaluation, setEvaluation] = useState<SpeakingEvaluationResult | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const timerRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const transcriptRef = useRef(transcript);
  const autoAnalyzeRef = useRef(autoAnalyzeOnStop);

  useEffect(() => {
    transcriptRef.current = transcript;
  }, [transcript]);

  useEffect(() => {
    autoAnalyzeRef.current = autoAnalyzeOnStop;
  }, [autoAnalyzeOnStop]);

  // Reset feedback/recording when guided question changes
  useEffect(() => {
    setEvaluation(null);
    setErrorMsg(null);
    setStatusMessage(null);
    setInterimText('');
    setElapsedSec(0);
    setRecordedBlob(null);
    setAudioUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return null;
    });
  }, [prompt.id]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
      mediaStreamRef.current?.getTracks().forEach((t) => t.stop());
      audioCtxRef.current?.close().catch(() => undefined);
    };
  }, []);

  const stopMeterAndTimer = () => {
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => undefined);
      audioCtxRef.current = null;
    }
    setAudioLevels([12, 16, 12, 18, 14, 16, 12]);
  };

  const submitEvaluation = async (blobToSend: Blob | null, mimeToSend: string, textToSend: string) => {
    if (!blobToSend && !textToSend.trim()) {
      setErrorMsg('לא נקלטה הקלטה או תשובה כתובה. הקליטו בקול או הקלידו משפט באנגלית.');
      return;
    }
    setLoading(true);
    setErrorMsg(null);
    setEvaluation(null);

    try {
      let audioBase64: string | undefined;
      let audioMimeType: string | undefined;
      if (blobToSend && blobToSend.size > 0) {
        audioBase64 = await blobToBase64(blobToSend);
        audioMimeType = mimeToSend.split(';')[0].trim() || 'audio/webm';
      }

      const res = await fetch('/api/ai/speaking-feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          grade,
          level,
          promptEn: prompt.promptEn,
          cobePart: prompt.cobePart,
          transcript: textToSend.trim() || undefined,
          audioBase64,
          audioMimeType,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'שגיאה בקבלת משוב על הדיבור');
      }
      setEvaluation(data as SpeakingEvaluationResult);
      if (!textToSend.trim() && data.recognizedTranscriptEn) {
        onTranscriptChange(data.recognizedTranscriptEn);
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'שגיאה בניתוח ההקלטה');
    } finally {
      setLoading(false);
    }
  };

  const stopRecording = () => {
    setIsRecording(false);
    setInterimText('');
    stopMeterAndTimer();

    try {
      recognitionRef.current?.stop();
    } catch {
      // Ignore if recognition already stopped
    }
    recognitionRef.current = null;

    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    } else {
      mediaStreamRef.current?.getTracks().forEach((t) => t.stop());
    }
  };

  const startRecording = async () => {
    setErrorMsg(null);
    setEvaluation(null);
    setInterimText('');
    setElapsedSec(0);
    audioChunksRef.current = [];

    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
      setStatusMessage(
        'הקלטת שמע ישירה אינה זמינה בדפדפן זה. תוכלו להקליד את תשובתכם באנגלית למטה ולקבל משוב דקדוקי ותוכני.'
      );
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaStreamRef.current = stream;

      const mime = pickSupportedAudioMime();
      const recorder = mime ? new MediaRecorder(stream, { mimeType: mime }) : new MediaRecorder(stream);
      const actualMime = recorder.mimeType || mime || 'audio/webm';
      setRecordedMime(actualMime);

      recorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) {
          audioChunksRef.current.push(e.data);
        }
      };

      recorder.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        const blob = new Blob(audioChunksRef.current, { type: actualMime });
        setRecordedBlob(blob);
        setAudioUrl((prev) => {
          if (prev) URL.revokeObjectURL(prev);
          return URL.createObjectURL(blob);
        });
        setStatusMessage('ההקלטה נשמרה. ניתן להאזין לעצמך או לבדוק את המשוב.');
        if (autoAnalyzeRef.current && blob.size > 0) {
          void submitEvaluation(blob, actualMime, transcriptRef.current);
        }
      };

      mediaRecorderRef.current = recorder;
      recorder.start(250);
      setIsRecording(true);
      setStatusMessage('המיקרופון פעיל — דברו באנגלית בבירור, וכשסיימתם לחצו על "סיום הקלטה".');

      // Live volume bars via Web Audio API
      try {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        const ctx = new AudioCtx();
        audioCtxRef.current = ctx;
        const source = ctx.createMediaStreamSource(stream);
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 32;
        source.connect(analyser);
        const dataArr = new Uint8Array(analyser.frequencyBinCount);

        const updateBars = () => {
          analyser.getByteFrequencyData(dataArr);
          const bars = [0, 1, 2, 3, 4, 5, 6].map((idx) => {
            const raw = dataArr[idx % dataArr.length] ?? 0;
            return Math.max(12, Math.min(100, Math.round((raw / 255) * 100)));
          });
          setAudioLevels(bars);
          rafRef.current = window.requestAnimationFrame(updateBars);
        };
        rafRef.current = window.requestAnimationFrame(updateBars);
      } catch {
        // Visual meter is optional
      }

      // Recording timer (auto-stop at 90 seconds to keep audio payload crisp)
      timerRef.current = window.setInterval(() => {
        setElapsedSec((prev) => {
          if (prev + 1 >= 90) {
            stopRecording();
            return 90;
          }
          return prev + 1;
        });
      }, 1000);

      // Simultaneous browser SpeechRecognition for real-time English preview
      const win = window as unknown as {
        SpeechRecognition?: new () => SpeechRecognitionInstance;
        webkitSpeechRecognition?: new () => SpeechRecognitionInstance;
      };
      const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition;
      if (SpeechRec) {
        try {
          const rec = new SpeechRec();
          rec.lang = 'en-US';
          rec.interimResults = true;
          rec.continuous = true;
          rec.onresult = (event) => {
            let finalChunk = '';
            let interimChunk = '';
            for (let i = event.resultIndex; i < event.results.length; i++) {
              const seg = event.results[i][0]?.transcript ?? '';
              if (event.results[i].isFinal) {
                finalChunk += seg + ' ';
              } else {
                interimChunk += seg + ' ';
              }
            }
            if (finalChunk.trim()) {
              const updated = `${transcriptRef.current ? transcriptRef.current + ' ' : ''}${finalChunk.trim()}`;
              transcriptRef.current = updated;
              onTranscriptChange(updated);
            }
            setInterimText(interimChunk.trim());
          };
          rec.onerror = () => {
            // Audio recording continues safely even if browser SpeechRecognition errors
          };
          rec.onend = () => {
            setInterimText('');
          };
          recognitionRef.current = rec;
          rec.start();
        } catch {
          // Audio recording still works cleanly via Gemini multimodal audio
        }
      }
    } catch {
      setIsRecording(false);
      stopMeterAndTimer();
      setErrorMsg('הגישה למיקרופון נדחתה או אינה זמינה. אשרו גישה למיקרופון בדפדפן או הקלידו את תשובתכם באנגלית.');
    }
  };

  const handleReset = () => {
    if (isRecording) stopRecording();
    onTranscriptChange('');
    setInterimText('');
    setRecordedBlob(null);
    setEvaluation(null);
    setErrorMsg(null);
    setStatusMessage(null);
    setElapsedSec(0);
    setAudioUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return null;
    });
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-bold text-slate-900">הקלטה וזיהוי קול — משוב מיידי על הגייה ודקדוק</h3>
          <p className="text-xs text-slate-500">
            ענו בקול באנגלית על השאלה המונחית משמאל. המערכת מאזינה להגייה ולדיוק הדקדוקי שלך.
          </p>
        </div>

        {(recordedBlob || transcript.trim()) && !isRecording && (
          <button
            type="button"
            onClick={handleReset}
            className="min-h-[40px] px-3 rounded-xl border border-slate-200 text-xs font-medium text-slate-600 hover:bg-slate-50 flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>ניקוי והקלטה מחדש</span>
          </button>
        )}
      </div>

      {/* Voice Recording Control Card */}
      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            disabled={loading}
            onClick={isRecording ? stopRecording : startRecording}
            className={`min-h-[46px] px-5 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2 transition-colors cursor-pointer disabled:opacity-50 ${
              isRecording
                ? 'bg-rose-600 text-white hover:bg-rose-700'
                : 'bg-slate-900 text-white hover:bg-slate-800'
            }`}
          >
            {isRecording ? <Square className="w-4 h-4 fill-current" /> : <Mic className="w-4 h-4" />}
            <span>{isRecording ? 'סיום הקלטה וקבלת משוב' : 'התחלת הקלטה קולית באנגלית'}</span>
          </button>

          <div className="flex items-center gap-3">
            {/* Live Audio Bars */}
            <div className="flex items-end gap-1 h-7 px-2" aria-hidden="true">
              {audioLevels.map((lvl, idx) => (
                <div
                  key={idx}
                  className={`w-1.5 rounded-sm transition-all duration-100 ${
                    isRecording ? 'bg-rose-600' : 'bg-slate-300'
                  }`}
                  style={{ height: `${isRecording ? lvl : 22}%` }}
                />
              ))}
            </div>
            <span className="font-mono text-sm font-bold text-slate-800 tabular-nums">
              {formatDuration(elapsedSec)}
            </span>
          </div>
        </div>

        <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
          <input
            type="checkbox"
            checked={autoAnalyzeOnStop}
            onChange={(e) => setAutoAnalyzeOnStop(e.target.checked)}
            className="rounded border-slate-300"
          />
          <span>נתח את ההקלטה אוטומטית ותן משוב הגייה ודקדוק מיד בסיום</span>
        </label>

        {statusMessage && (
          <p className="text-xs text-slate-600">{statusMessage}</p>
        )}

        {audioUrl && !isRecording && (
          <div className="pt-1 space-y-1">
            <div className="text-xs font-medium text-slate-700">האזנה להקלטה שלך:</div>
            <audio controls src={audioUrl} className="w-full h-10" />
          </div>
        )}
      </div>

      {/* Live Speech-to-Text Preview + Editable English Fallback */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-slate-700">תמלול חי של התשובה באנגלית (ניתן לעריכה או להקלדה):</span>
          {isRecording && interimText && (
            <span className="font-en text-blue-700 italic truncate max-w-[55%]" dir="ltr">
              {interimText}...
            </span>
          )}
        </div>
        <textarea
          dir="ltr"
          rows={4}
          value={transcript}
          onChange={(e) => onTranscriptChange(e.target.value)}
          placeholder="Click 'התחלת הקלטה קולית' above and speak in English, or type/edit your answer here..."
          className="font-en w-full p-3.5 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
        />
      </div>

      {/* Explicit Analyze Action */}
      <button
        type="button"
        disabled={(!recordedBlob && !transcript.trim()) || loading || isRecording}
        onClick={() => submitEvaluation(recordedBlob, recordedMime, transcript)}
        className="w-full min-h-[46px] px-5 py-2.5 rounded-xl bg-blue-700 text-white text-sm font-medium hover:bg-blue-800 disabled:opacity-40 flex items-center justify-center gap-2 cursor-pointer"
      >
        <Sparkles className="w-4 h-4" />
        <span>
          {loading
            ? 'ה-AI מאזין ומנתח הגייה ודקדוק...'
            : recordedBlob
              ? 'קבלת משוב מיידי על הגייה, דקדוק ו-COBE'
              : 'קבלת משוב AI על דקדוק ו-COBE'}
        </span>
      </button>

      {errorMsg && (
        <div className="bg-rose-50 border border-rose-200 rounded-xl p-3.5 text-xs sm:text-sm text-rose-900 flex items-start gap-2">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Structured AI Pronunciation & Grammar Feedback */}
      {evaluation && (
        <div className="space-y-4 pt-2 border-t border-slate-200">
          {/* Overall + Recognized Speech */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
              <span>סיכום משוב מיידי</span>
            </div>
            <p className="text-sm text-slate-800 leading-relaxed">{evaluation.overallFeedbackHe}</p>
            {evaluation.recognizedTranscriptEn && (
              <div className="bg-white border border-slate-200 rounded-lg p-3 space-y-1">
                <div className="text-[11px] font-semibold text-slate-500">מה שה-AI שמע / קלט:</div>
                <p className="font-en text-xs sm:text-sm text-slate-800" dir="ltr">
                  &ldquo;{evaluation.recognizedTranscriptEn}&rdquo;
                </p>
              </div>
            )}
          </div>

          {/* 1. Pronunciation Card */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-sm font-bold text-slate-900">
                משוב הגייה ושטף ({evaluation.pronunciationFeedback.assessedFromAudio ? 'מבוסס האזנה להקלטה' : 'הערכת טקסט'})
              </h4>
              <span className="text-xs font-semibold text-blue-800">
                {evaluation.pronunciationFeedback.scoreLabelHe}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              {evaluation.pronunciationFeedback.assessmentHe}
            </p>

            {evaluation.pronunciationFeedback.wordsToPractice.length > 0 && (
              <div className="space-y-2">
                <div className="text-xs font-semibold text-slate-700">מילים מומלצות לתרגול הגייה (לחצו להשמעה מדויקת):</div>
                <div className="grid grid-cols-1 gap-2">
                  {evaluation.pronunciationFeedback.wordsToPractice.map((item, idx) => (
                    <div
                      key={idx}
                      className="bg-slate-50 border border-slate-200 rounded-lg p-2.5 flex items-center justify-between gap-3"
                    >
                      <div className="space-y-0.5">
                        <div className="font-en text-sm font-bold text-slate-900" dir="ltr">
                          {item.word}
                        </div>
                        <div className="text-xs text-slate-600">{item.tipHe}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => speakEnglishText(item.word, 0.85)}
                        aria-label={`השמעת הגייה נכונה למילה ${item.word}`}
                        className="min-h-[38px] px-3 rounded-lg border border-slate-200 bg-white text-xs font-medium text-blue-800 hover:bg-blue-50 flex items-center gap-1.5 shrink-0 cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>השמעה</span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* 2. Grammar Accuracy Card */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-sm font-bold text-slate-900">דיוק דקדוקי ומבנה משפט</h4>
              <span className="text-xs font-semibold text-blue-800">
                {evaluation.grammarFeedback.scoreLabelHe}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              {evaluation.grammarFeedback.assessmentHe}
            </p>

            {evaluation.grammarFeedback.corrections.length > 0 && (
              <div className="space-y-2">
                <div className="text-xs font-semibold text-slate-700">תיקוני דקדוק ממוקדים:</div>
                {evaluation.grammarFeedback.corrections.map((c, idx) => (
                  <div key={idx} className="bg-slate-50 border border-slate-200 rounded-lg p-3 space-y-1 text-xs">
                    <div className="font-en flex flex-wrap items-center gap-2" dir="ltr">
                      <span className="line-through text-rose-700">{c.original}</span>
                      <span className="text-slate-400">→</span>
                      <span className="font-semibold text-emerald-800">{c.corrected}</span>
                    </div>
                    <div className="text-slate-600">{c.ruleHe}</div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* 3. COBE Criteria & Model Upgrade */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2.5 text-xs">
            <div className="font-semibold text-slate-900">פירוט לפי קריטריוני COBE:</div>
            <div className="space-y-1 text-slate-700">
              <div><span className="font-semibold">תוכן (50%):</span> {evaluation.cobeCriteria.contentHe}</div>
              <div><span className="font-semibold">אוצר מילים (20%):</span> {evaluation.cobeCriteria.vocabularyHe}</div>
              <div><span className="font-semibold">שטף דיבור (15%):</span> {evaluation.cobeCriteria.fluencyHe}</div>
            </div>
            {evaluation.upgradedSentenceEn && (
              <div className="bg-white border border-slate-200 rounded-lg p-3 space-y-1.5 mt-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-blue-800">ניסוח משודרג לדוגמה:</span>
                  <button
                    type="button"
                    onClick={() => speakEnglishText(evaluation.upgradedSentenceEn, 0.92)}
                    className="text-xs text-blue-700 hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>השמעת המשפט</span>
                  </button>
                </div>
                <p className="font-en text-sm text-slate-900" dir="ltr">
                  {evaluation.upgradedSentenceEn}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
