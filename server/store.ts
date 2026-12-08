import fs from 'node:fs/promises';
import path from 'node:path';
import type {
  DifficultyLevel,
  MicroLearningUnit,
  PlatformStoreState,
  QuizSubmission,
  SavedWordRecord,
  TeacherAssignment,
  TeacherReviewStatus,
} from '../src/types/curriculum.ts';

const DATA_DIR = path.resolve(process.cwd(), 'data');
const STORE_PATH = path.resolve(DATA_DIR, 'store.json');

const DEFAULT_STORE: PlatformStoreState = {
  assignments: [
    {
      id: 'assign-default-1',
      unitId: 'unit-present-simple-affirmative',
      unitTitleHe: 'Present Simple – משפטים חיוביים והתאמת פועל',
      targetGrade: 7,
      targetLevel: 'standard',
      teacherNoteHe: 'להשלים את התרגול המודרך ואת הבוחן עד יום חמישי.',
      dueDate: '2026-11-28',
      createdAt: '2026-11-20T09:00:00.000Z',
    },
    {
      id: 'assign-default-2',
      unitId: 'unit-module-g-opinion-essay',
      unitTitleHe: 'כתיבת חיבור דעה (Module G – 120–140 מילים)',
      targetGrade: 12,
      targetLevel: 'standard',
      teacherNoteHe: 'שימו לב למגבלת המילים (120–140 מילים) ולשימוש במילות קישור.',
      dueDate: '2026-11-30',
      createdAt: '2026-11-20T10:30:00.000Z',
    },
  ],
  customUnits: [],
  unitOverrides: {
    'unit-present-simple-affirmative': {
      status: 'verified',
      noteHe: 'נבדק והותאם לדרישות Band II לכיתה ז׳.',
      updatedAt: '2026-11-20T08:00:00.000Z',
    },
    'unit-module-g-opinion-essay': {
      status: 'verified',
      noteHe: 'מותאם למחוון שאלון 16582 בחוברת 2025.',
      updatedAt: '2026-11-20T08:00:00.000Z',
    },
  },
  quizSubmissions: [
    {
      id: 'sub-demo-1',
      studentName: 'נועה לוי',
      grade: 8,
      unitId: 'unit-past-simple-irregular',
      unitTitleHe: 'Past Simple – פעלים יוצאי דופן',
      level: 'standard',
      score: 4,
      total: 5,
      mistakes: [
        {
          questionEn: 'Yesterday she ___ (buy) a new notebook.',
          userAnswer: 'buyed',
          correctAnswer: 'bought',
          errorCategory: 'rule_application',
        },
      ],
      submittedAt: '2026-11-19T14:20:00.000Z',
    },
    {
      id: 'sub-demo-2',
      studentName: 'איתי כהן',
      grade: 11,
      unitId: 'unit-passive-voice-tenses',
      unitTitleHe: 'Passive Voice – סביל בזמנים שונים',
      level: 'standard',
      score: 3,
      total: 5,
      mistakes: [
        {
          questionEn: 'The bridge ___ (build) in 2018.',
          userAnswer: 'was build',
          correctAnswer: 'was built',
          errorCategory: 'rule_application',
        },
        {
          questionEn: 'New laws ___ (pass) every year.',
          userAnswer: 'are passing',
          correctAnswer: 'are passed',
          errorCategory: 'rule_gap',
        },
      ],
      submittedAt: '2026-11-20T16:45:00.000Z',
    },
  ],
  savedWords: [
    {
      wordId: 'lex-b3-1',
      word: 'consequence',
      meaningHe: 'תוצאה, השלכה',
      savedAt: '2026-11-20T12:00:00.000Z',
      reviewCount: 1,
      easeRating: 'medium',
      nextReviewAt: '2026-11-21T12:00:00.000Z',
    },
  ],
  diagnosticResults: {},
};

let cachedStore: PlatformStoreState | null = null;
let writeQueue: Promise<void> = Promise.resolve();

async function ensureDataDir(): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

export async function readStore(): Promise<PlatformStoreState> {
  if (cachedStore) {
    return cachedStore;
  }
  await ensureDataDir();
  try {
    const raw = await fs.readFile(STORE_PATH, 'utf8');
    const parsed = JSON.parse(raw) as Partial<PlatformStoreState>;
    cachedStore = {
      assignments: Array.isArray(parsed.assignments) ? parsed.assignments : DEFAULT_STORE.assignments,
      customUnits: Array.isArray(parsed.customUnits) ? parsed.customUnits : [],
      unitOverrides: parsed.unitOverrides && typeof parsed.unitOverrides === 'object' ? parsed.unitOverrides : DEFAULT_STORE.unitOverrides,
      quizSubmissions: Array.isArray(parsed.quizSubmissions) ? parsed.quizSubmissions : DEFAULT_STORE.quizSubmissions,
      savedWords: Array.isArray(parsed.savedWords) ? parsed.savedWords : DEFAULT_STORE.savedWords,
      diagnosticResults: parsed.diagnosticResults && typeof parsed.diagnosticResults === 'object' ? parsed.diagnosticResults : {},
    };
  } catch {
    cachedStore = structuredClone(DEFAULT_STORE);
    await persistStore(cachedStore);
  }
  return cachedStore;
}

async function persistStore(state: PlatformStoreState): Promise<void> {
  await ensureDataDir();
  const safePath = path.resolve(STORE_PATH);
  if (!safePath.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid storage path');
  }
  const tmpPath = safePath + '.tmp';
  await fs.writeFile(tmpPath, JSON.stringify(state, null, 2), 'utf8');
  await fs.rename(tmpPath, safePath);
}

async function mutateStore<T>(fn: (store: PlatformStoreState) => T): Promise<T> {
  let result!: T;
  writeQueue = writeQueue.then(async () => {
    const current = await readStore();
    result = fn(current);
    await persistStore(current);
  });
  await writeQueue;
  return result;
}

export async function addAssignment(item: TeacherAssignment): Promise<TeacherAssignment> {
  return mutateStore((store) => {
    store.assignments.unshift(item);
    return item;
  });
}

export async function removeAssignment(id: string): Promise<boolean> {
  return mutateStore((store) => {
    const before = store.assignments.length;
    store.assignments = store.assignments.filter((a) => a.id !== id);
    return store.assignments.length < before;
  });
}

export async function addCustomUnit(unit: MicroLearningUnit): Promise<MicroLearningUnit> {
  return mutateStore((store) => {
    store.customUnits.unshift(unit);
    store.unitOverrides[unit.id] = {
      status: 'edited',
      noteHe: 'יחידה מותאמת שנוצרה באזור המורה',
      updatedAt: new Date().toISOString(),
    };
    return unit;
  });
}

export async function updateUnitStatus(
  unitId: string,
  status: TeacherReviewStatus,
  noteHe?: string,
  customObjectiveHe?: string
): Promise<PlatformStoreState['unitOverrides'][string]> {
  return mutateStore((store) => {
    const record = {
      status,
      noteHe: noteHe?.trim() || store.unitOverrides[unitId]?.noteHe,
      customObjectiveHe: customObjectiveHe?.trim() || store.unitOverrides[unitId]?.customObjectiveHe,
      updatedAt: new Date().toISOString(),
    };
    store.unitOverrides[unitId] = record;
    return record;
  });
}

export async function addQuizSubmission(sub: QuizSubmission): Promise<QuizSubmission> {
  return mutateStore((store) => {
    store.quizSubmissions.unshift(sub);
    if (store.quizSubmissions.length > 200) {
      store.quizSubmissions = store.quizSubmissions.slice(0, 200);
    }
    return sub;
  });
}

export async function upsertSavedWord(record: SavedWordRecord): Promise<SavedWordRecord[]> {
  return mutateStore((store) => {
    const idx = store.savedWords.findIndex((w) => w.wordId === record.wordId);
    if (idx >= 0) {
      store.savedWords[idx] = record;
    } else {
      store.savedWords.unshift(record);
    }
    return store.savedWords;
  });
}

export async function deleteSavedWord(wordId: string): Promise<SavedWordRecord[]> {
  return mutateStore((store) => {
    store.savedWords = store.savedWords.filter((w) => w.wordId !== wordId);
    return store.savedWords;
  });
}

export async function saveDiagnosticResult(key: string, level: DifficultyLevel): Promise<Record<string, DifficultyLevel>> {
  return mutateStore((store) => {
    store.diagnosticResults[key] = level;
    return store.diagnosticResults;
  });
}
