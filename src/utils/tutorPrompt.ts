import type { DifficultyLevel, GradeLevel, MicroLearningUnit } from '../types/curriculum';

export const DIFFICULTY_LABELS: Record<DifficultyLevel, { he: string; shortHe: string; en: string; descHe: string }> = {
  foundation: {
    he: 'רמה בסיסית (Foundation)',
    shortHe: 'בסיסי',
    en: 'Foundation',
    descHe: 'אנגלית פשוטה, תמיכה מלאה בעברית, מחסן מילים וצעדים קטנים.',
  },
  standard: {
    he: 'רמת כיתה (Standard)',
    shortHe: 'רגיל',
    en: 'Standard',
    descHe: 'הרמה המצופה לשכבת הגיל לפי תוכנית הלימודים.',
  },
  advanced: {
    he: 'רמה מתקדמת (Advanced)',
    shortHe: 'מתקדם',
    en: 'Advanced',
    descHe: 'הקשרים אותנטיים, משפטים מורכבים, חשיבה ביקורתית והפקה עצמאית.',
  },
};

export const DOMAIN_LABELS: Record<string, string> = {
  grammar: 'דקדוק ומבנה שפה',
  reading: 'קריאה והבנת הנקרא',
  writing: 'כתיבה ותהליך כתיבה',
  listening: 'הבנת הנשמע',
  speaking: 'דיבור ותקשורת בעל-פה',
  vocabulary: 'אוצר מילים (Lexical Bands)',
  mediation: 'גישור ותיווך מידע',
  bagrut: 'הכנה לבגרות 5 יח״ל',
};

export const ERROR_CATEGORY_LABELS: Record<string, string> = {
  rule_gap: 'חוסר היכרות עם הכלל',
  rule_application: 'הכרת הכלל אך יישום שגוי',
  vocabulary_gap: 'פער באוצר מילים',
  reading_comprehension: 'קושי בהבנת הנקרא',
  writing_mechanics: 'קושי בכתיבה / פיסוק / סדר מילים',
  careless_mistake: 'טעות חוסר תשומת לב',
};

export function generateAiTutorPrompt(
  unit: MicroLearningUnit,
  grade: GradeLevel,
  level: DifficultyLevel
): string {
  const levelText =
    level === 'foundation'
      ? 'Foundation (Simple English, generous Hebrew support, step-by-step hints)'
      : level === 'standard'
        ? 'Standard (Grade-expected level, balanced Hebrew guidance and English practice)'
        : 'Advanced (Authentic contexts, complex structures, critical thinking, minimal scaffolding)';

  return `Act as my personal English tutor for Israeli EFL (Grades 7–12), aligned with the Israeli Ministry of Education English Curriculum 2020.

STUDENT & LESSON CONTEXT:
- Grade: ${grade} (כיתה ${grade})
- Topic: ${unit.titleEn} (${unit.titleHe})
- Difficulty Level: ${levelText}
- Curriculum Skill & Source: ${DOMAIN_LABELS[unit.domain] || unit.domain} · ${unit.source.documentName} (${unit.source.section})
- Learning Objective (Hebrew): ${unit.learningObjectiveHe}
- Target Can-Do: ${unit.canDoEn}

HOW TO TEACH ME (FOLLOW STRICTLY):
1. Teach the topic step by step. Do NOT dump a long lecture or give all answers at once.
2. Start by asking me 1–2 quick diagnostic questions to check what I already know about this topic.
3. Explain concepts in simple, friendly Hebrew when needed, and keep all examples and practice sentences in natural English.
4. Ask me ONE question at a time and wait for my reply before moving on.
5. When I make a mistake: identify what went wrong (whether it is a rule gap, rule application slip, vocabulary gap, or careless error), give me a clear hint first, and let me try again before revealing the answer.
6. Adapt the difficulty dynamically based on my actual answers, and provide extra examples if I hesitate.
7. Make sure I truly understand before advancing to the next step (do not assume mastery from just one lucky answer).
8. Finish with one short independent production task where I write or say my own English sentence/paragraph, and end with a brief Hebrew summary of what I learned and what to practice next.

Let's begin! Greet me briefly in Hebrew and ask your first diagnostic question in English.`;
}

export function normalizeAnswer(val: string): string {
  return val
    .trim()
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/\s+/g, ' ')
    .replace(/[.!?]+$/, '');
}

export function checkExerciseAnswer(
  userInput: string,
  correctAnswer: string,
  acceptedAlternatives?: string[]
): boolean {
  const userNorm = normalizeAnswer(userInput);
  if (!userNorm) return false;
  if (userNorm === normalizeAnswer(correctAnswer)) return true;
  if (acceptedAlternatives && acceptedAlternatives.length > 0) {
    return acceptedAlternatives.some((alt) => {
      const altNorm = normalizeAnswer(alt);
      return userNorm === altNorm || (altNorm.length >= 4 && userNorm.includes(altNorm));
    });
  }
  return false;
}

export function speakEnglishText(text: string, rate = 0.95): Promise<void> {
  return new Promise((resolve) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      resolve();
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'en-US';
    utter.rate = rate;
    const voices = window.speechSynthesis.getVoices();
    const enVoice = voices.find((v) => v.lang.startsWith('en-US')) || voices.find((v) => v.lang.startsWith('en'));
    if (enVoice) {
      utter.voice = enVoice;
    }
    utter.onend = () => resolve();
    utter.onerror = () => resolve();
    window.speechSynthesis.speak(utter);
  });
}

export function buildUnitShareUrl(unitId: string, grade: GradeLevel, level: DifficultyLevel): string {
  if (typeof window === 'undefined') return '';
  const url = new URL(window.location.href);
  url.searchParams.set('unit', unitId);
  url.searchParams.set('grade', String(grade));
  url.searchParams.set('level', level);
  return url.toString();
}

export function buildWhatsAppShareUrl(unitTitleHe: string, shareUrl: string, noteHe?: string): string {
  const lines = [
    `שלום! הנה יחידת תרגול באנגלית מתוך SparkLex:`,
    `*${unitTitleHe}*`,
    noteHe ? `הערת מורה: ${noteHe}` : '',
    shareUrl,
  ].filter(Boolean);
  return `https://wa.me/?text=${encodeURIComponent(lines.join('\n'))}`;
}
