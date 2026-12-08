export type GradeLevel = 7 | 8 | 9 | 10 | 11 | 12;

export type DifficultyLevel = 'foundation' | 'standard' | 'advanced';

export type SkillDomain =
  | 'grammar'
  | 'reading'
  | 'writing'
  | 'listening'
  | 'speaking'
  | 'vocabulary'
  | 'mediation'
  | 'bagrut';

export type RequirementOrigin =
  | 'official_requirement'
  | 'pedagogical_recommendation'
  | 'enrichment';

export type SourceVerificationState = 'verified' | 'not_yet_verified';

export type TeacherReviewStatus = 'verified' | 'edited' | 'pending_review';

export type ProgressionStage =
  | 'recognition'
  | 'controlled_practice'
  | 'independent_use'
  | 'extended_communication';

export interface CurriculumSourceRef {
  documentName: string;
  section: string;
  url: string;
  origin: RequirementOrigin;
  verificationState: SourceVerificationState;
  verificationNote?: string;
}

export interface CurriculumTopicNode {
  id: string;
  titleHe: string;
  titleEn: string;
  grades: GradeLevel[];
  domain: SkillDomain;
  cefrLevel: 'A2' | 'A2+' | 'B1' | 'B1+' | 'B2';
  bandReference: string;
  canDoStatementEn: string;
  canDoStatementHe: string;
  progressionByGrade: Partial<
    Record<
      GradeLevel,
      {
        stage: ProgressionStage;
        whatsNewHe: string;
        reinforcedHe: string;
        expectedMasteryHe: string;
      }
    >
  >;
  prerequisites: string[];
  leadsTo: string[];
  higherOrderThinkingSkills?: string[];
  bagrutLink?: string;
  source: CurriculumSourceRef;
  linkedUnitId?: string;
}

export type ExerciseType =
  | 'mcq'
  | 'fill_blank'
  | 'error_correction'
  | 'word_order'
  | 'matching'
  | 'transformation'
  | 'short_answer';

export interface PracticeExercise {
  id: string;
  type: ExerciseType;
  promptHe: string;
  promptEn: string;
  options?: string[];
  pairs?: { left: string; right: string }[];
  wordBank?: string[];
  correctAnswer: string;
  acceptedAlternatives?: string[];
  explanationHe: string;
  errorCategory:
    | 'rule_gap'
    | 'rule_application'
    | 'vocabulary_gap'
    | 'reading_comprehension'
    | 'writing_mechanics'
    | 'careless_mistake';
  hintHe: string;
}

export interface DifferentiatedExplanation {
  summaryHe: string;
  explanationEn: string;
  supportNotesHe: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
  examples: { en: string; he: string; highlight?: string }[];
  commonMistakes: { wrong: string; right: string; reasonHe: string }[];
  wordBank?: string[];
}

export interface WorksheetQuestion {
  id: string;
  typeLabelHe: string;
  instructionHe: string;
  questionEn: string;
  answerEn: string;
  wordBank?: string[];
}

export interface MicroLearningUnit {
  id: string;
  titleHe: string;
  titleEn: string;
  topicId: string;
  domain: SkillDomain;
  grades: GradeLevel[];
  estimatedMinutes: number;
  cefrLevel: 'A2' | 'A2+' | 'B1' | 'B1+' | 'B2';
  bagrutTag?: string;
  source: CurriculumSourceRef;
  learningObjectiveHe: string;
  canDoEn: string;
  diagnosticQuestions: {
    id: string;
    questionEn: string;
    options: string[];
    correctIndex: number;
    levelWeight: DifficultyLevel;
  }[];
  explanations: Record<DifficultyLevel, DifferentiatedExplanation>;
  guidedPractice: Record<DifficultyLevel, PracticeExercise[]>;
  finalQuiz: Record<DifficultyLevel, PracticeExercise[]>;
  worksheets?: Record<
    DifficultyLevel,
    {
      titleHe: string;
      instructionsHe: string;
      questions: WorksheetQuestion[];
    }
  >;
  isCustom?: boolean;
  createdByTeacher?: string;
}

export interface LexicalItem {
  id: string;
  word: string;
  partOfSpeech: string;
  band: 'Band II (Junior High)' | 'Band III (High School / Module E)';
  grades: GradeLevel[];
  meaningHe: string;
  exampleEn: string;
  exampleHe: string;
  wordFamily: string[];
  collocations: string[];
  commonConfusion?: string;
  source: CurriculumSourceRef;
}

export interface ReadingPassage {
  id: string;
  titleEn: string;
  titleHe: string;
  grades: GradeLevel[];
  level: DifficultyLevel;
  strategies: string[];
  textParagraphs: string[];
  referenceHighlights?: { pronoun: string; refersTo: string }[];
  questions: PracticeExercise[];
  bagrutStyle?: string;
  source: CurriculumSourceRef;
}

export interface ListeningActivity {
  id: string;
  titleEn: string;
  titleHe: string;
  grades: GradeLevel[];
  level: DifficultyLevel;
  focusSkillHe: string;
  speakerContextHe: string;
  transcriptLines: { speaker: string; text: string }[];
  questions: PracticeExercise[];
  source: CurriculumSourceRef;
}

export interface SpeakingPrompt {
  id: string;
  titleHe: string;
  titleEn: string;
  category: 'personal' | 'project' | 'opinion' | 'situation' | 'cobe_clip';
  grades: GradeLevel[];
  level: DifficultyLevel;
  promptEn: string;
  guidingBulletsEn: string[];
  sentenceStartersEn: string[];
  cobePart?: 'Part A' | 'Part B' | 'Part C';
  source: CurriculumSourceRef;
}

export interface TeacherAssignment {
  id: string;
  unitId: string;
  unitTitleHe: string;
  targetGrade: GradeLevel;
  targetLevel: DifficultyLevel;
  teacherNoteHe: string;
  dueDate: string;
  createdAt: string;
}

export interface QuizSubmission {
  id: string;
  studentName: string;
  grade: GradeLevel;
  unitId: string;
  unitTitleHe: string;
  level: DifficultyLevel;
  score: number;
  total: number;
  mistakes: {
    questionEn: string;
    userAnswer: string;
    correctAnswer: string;
    errorCategory: string;
  }[];
  submittedAt: string;
}

export interface SavedWordRecord {
  wordId: string;
  word: string;
  meaningHe: string;
  savedAt: string;
  reviewCount: number;
  easeRating: 'hard' | 'medium' | 'easy';
  nextReviewAt: string;
}

export interface UnitStatusOverride {
  status: TeacherReviewStatus;
  noteHe?: string;
  customObjectiveHe?: string;
  updatedAt: string;
}

export interface PlatformStoreState {
  assignments: TeacherAssignment[];
  customUnits: MicroLearningUnit[];
  unitOverrides: Record<string, UnitStatusOverride>;
  quizSubmissions: QuizSubmission[];
  savedWords: SavedWordRecord[];
  diagnosticResults: Record<string, DifficultyLevel>;
}
