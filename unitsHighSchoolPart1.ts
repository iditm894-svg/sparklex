import type { MicroLearningUnit } from '../types/curriculum';
import { OFFICIAL_SOURCES } from './curriculumMap';

export const HIGH_SCHOOL_UNITS_PART1: MicroLearningUnit[] = [
  {
    id: 'unit-passive-voice-tenses',
    titleHe: 'Passive Voice – סביל בזמנים שונים ועם Modals (Band II → III)',
    titleEn: 'Passive Voice Across Tenses & Modals',
    topicId: 'topic-passive-voice',
    domain: 'grammar',
    grades: [9, 10, 11, 12],
    estimatedMinutes: 14,
    cefrLevel: 'B1+',
    bagrutTag: 'רלוונטי ל-Module E & Module G',
    source: OFFICIAL_SOURCES.curriculum2020,
    learningObjectiveHe:
      'תוכלו לזהות ולהמיר משפטים מפעיל לסביל בזמני הווה, עבר, עתיד, Perfect ו-Modals, ולדעת מתי כדאי לבחור בסביל בכתיבה פורמלית.',
    canDoEn: 'I can recognize and form passive voice constructions accurately across tenses and modals.',
    diagnosticQuestions: [
      { id: 'diag-pas-1', questionEn: 'English ___ in many countries around the world.', options: ['speaks', 'is spoken', 'is speaking', 'spoken'], correctIndex: 1, levelWeight: 'foundation' },
      { id: 'diag-pas-2', questionEn: 'The school library ___ renovated last summer.', options: ['was', 'were', 'has', 'is'], correctIndex: 0, levelWeight: 'standard' },
      { id: 'diag-pas-3', questionEn: 'This issue must ___ addressed before final exams begin.', options: ['to be', 'be', 'being', 'been'], correctIndex: 1, levelWeight: 'advanced' },
    ],
    explanations: {
      foundation: {
        summaryHe: 'בסביל הדגש הוא על הפעולה או מי שמקבל אותה, ולא על מי שביצע אותה. הנוסחה הקבועה: הפועל be (בזמן המתאים) + V3!',
        explanationEn: 'Passive = be (in the right tense) + Past Participle (V3). Use "by" only if the doer is important.',
        supportNotesHe: [
          'הווה פשוט: am / is / are + V3.',
          'עבר פשוט: was / were + V3.',
          'אל תשכחו להפוך את הפועל ל-V3 (למשל: built, written, made).',
        ],
        table: {
          headers: ['זמן', 'פעיל (Active)', 'סביל (Passive)'],
          rows: [
            ['Present Simple', 'Students use tablets.', 'Tablets are used by students.'],
            ['Past Simple', 'They built the lab in 2022.', 'The lab was built in 2022.'],
            ['Future (will)', 'We will check the drafts.', 'The drafts will be checked.'],
          ],
        },
        examples: [
          { en: 'The homework is checked every morning.', he: 'שיעורי הבית נבדקים בכל בוקר.', highlight: 'is checked' },
          { en: 'This poem was written in 1920.', he: 'השיר הזה נכתב ב-1920.', highlight: 'was written' },
        ],
        commonMistakes: [
          { wrong: 'The bridge was build in 2018.', right: 'The bridge was built in 2018.', reasonHe: 'לאחר was/is חייבים צורת V3 (built), לא צורת בסיס (build).' },
        ],
      },
      standard: {
        summaryHe: 'נרחיב לסביל עם Present Perfect (has/have been + V3), Progressive (is/was being + V3) ו-Modals (can/must/should be + V3).',
        explanationEn: 'Form passives in Perfect (has/have been + V3), Continuous (is being + V3), and Modal structures (must be + V3).',
        supportNotesHe: ['בסביל של Perfect חייבים לכלול את המילה been לפני V3!'],
        examples: [
          { en: 'A new policy has been approved by the ministry.', he: 'מדיניות חדשה אושרה על ידי המשרד.', highlight: 'has been approved' },
          { en: 'Dictionaries may not be used in Module E.', he: 'אין להשתמש במילונים בשאלון E.', highlight: 'may not be used' },
        ],
        commonMistakes: [
          { wrong: 'The report has already finished.', right: 'The report has already been finished.', reasonHe: 'הדוח אינו מבצע פעולה אלא נעשה — חובה להוסיף been לסביל!' },
        ],
      },
      advanced: {
        summaryHe: 'בכתיבת מאמרים (Module G) משתמשים בסביל להבעת עמדות אובייקטיביות ("It is widely believed that...") ונזהרים מלהפוך פעלים עומדים (intransitive: happen, occur, arrive) לסביל.',
        explanationEn: 'Use impersonal passive ("It is argued that...") in formal essays and remember that intransitive verbs (occur, happen, exist) cannot be made passive.',
        supportNotesHe: ['לעולם אל תכתבו "was happened" או "was occurred" — אלה פעלים ללא מושא!'],
        examples: [
          { en: 'It is widely acknowledged that early preparation reduces anxiety.', he: 'מקובל להכיר בכך שהכנה מוקדמת מפחיתה חרדה.', highlight: 'is widely acknowledged' },
        ],
        commonMistakes: [
          { wrong: 'The accident was happened near the junction.', right: 'The accident happened near the junction.', reasonHe: 'happen הוא פועל עומד — לעולם אינו מקבל צורת סביל.' },
        ],
      },
    },
    guidedPractice: {
      foundation: [
        { id: 'gp-pas-f1', type: 'fill_blank', promptHe: 'השלימו סביל בהווה (speak):', promptEn: 'English ___ (speak) in over fifty countries.', correctAnswer: 'is spoken', explanationHe: 'English (יחיד) → is + V3 (spoken).', errorCategory: 'rule_application', hintHe: 'is + V3.' },
        { id: 'gp-pas-f2', type: 'transformation', promptHe: 'הפכו לסביל (Past Simple):', promptEn: 'Someone invented the telephone in 1876. → The telephone ___ in 1876.', correctAnswer: 'was invented', explanationHe: 'המצאה בעבר יחיד → was invented.', errorCategory: 'rule_application', hintHe: 'was + V3.' },
      ],
      standard: [
        { id: 'gp-pas-s1', type: 'fill_blank', promptHe: 'השלימו Present Perfect Passive (announce):', promptEn: 'The exam dates ___ (already / announce) on the portal.', correctAnswer: 'have already been announced', acceptedAlternatives: ['have been already announced'], explanationHe: 'רבים + Perfect סביל: have been + V3.', errorCategory: 'rule_application', hintHe: 'dates (רבים) → have + ... + been + V3.' },
        { id: 'gp-pas-s2', type: 'error_correction', promptHe: 'תקנו:', promptEn: 'The homework must submitted by Friday.', correctAnswer: 'The homework must be submitted by Friday.', explanationHe: 'אחרי must חסר הפועל be לפני V3.', errorCategory: 'rule_gap', hintHe: 'must + ___ + V3.' },
      ],
      advanced: [
        { id: 'gp-pas-a1', type: 'error_correction', promptHe: 'תקנו את הטעות בפועל עומד:', promptEn: 'A major change was occurred in the 2020 curriculum.', correctAnswer: 'A major change occurred in the 2020 curriculum.', explanationHe: 'occur לא יכול להיות בסביל.', errorCategory: 'rule_gap', hintHe: 'הפכו לפעיל.' },
        { id: 'gp-pas-a2', type: 'transformation', promptHe: 'שכתבו לסביל אקדמי פורמלי (התחילו ב-It is):', promptEn: 'Many experts argue that sleep improves recall. → It is ___ that sleep improves recall.', correctAnswer: 'argued by many experts', acceptedAlternatives: ['widely argued', 'argued'], explanationHe: 'It is argued (by many experts) that...', errorCategory: 'writing_mechanics', hintHe: 'is + V3.' },
      ],
    },
    finalQuiz: {
      foundation: [
        { id: 'fq-pas-f1', type: 'mcq', promptHe: 'בחרו:', promptEn: 'These cars ___ in Japan.', options: ['make', 'are made', 'made', 'is made'], correctAnswer: 'are made', explanationHe: 'רבים בהווה → are + V3.', errorCategory: 'rule_application', hintHe: 'cars = רבים.' },
        { id: 'fq-pas-f2', type: 'fill_blank', promptHe: 'השלימו (send):', promptEn: 'The invitations ___ (send) yesterday.', correctAnswer: 'were sent', explanationHe: 'עבר רבים + V3 של send.', errorCategory: 'rule_application', hintHe: 'were + sent.' },
        { id: 'fq-pas-f3', type: 'error_correction', promptHe: 'תקנו:', promptEn: 'The window was broke during the storm.', correctAnswer: 'The window was broken during the storm.', acceptedAlternatives: ['broken'], explanationHe: 'V3 של break הוא broken.', errorCategory: 'rule_gap', hintHe: 'break-broke-___.' },
        { id: 'fq-pas-f4', type: 'mcq', promptHe: 'בחרו עתיד סביל:', promptEn: 'The results ___ next Monday.', options: ['will publish', 'will be published', 'are publish', 'published'], correctAnswer: 'will be published', explanationHe: 'will be + V3.', errorCategory: 'rule_application', hintHe: 'התוצאות יפורסמו.' },
        { id: 'fq-pas-f5', type: 'fill_blank', promptHe: 'השלימו (write):', promptEn: 'This essay ___ (write) by a 12th grader.', correctAnswer: 'was written', acceptedAlternatives: ['is written'], explanationHe: 'was/is + written.', errorCategory: 'rule_application', hintHe: 'V3 של write.' },
      ],
      standard: [
        { id: 'fq-pas-s1', type: 'mcq', promptHe: 'בחרו:', promptEn: 'All the tickets ___ since this morning.', options: ['have sold', 'have been sold', 'were selling', 'are sold been'], correctAnswer: 'have been sold', explanationHe: 'Perfect סביל: have been + V3.', errorCategory: 'rule_application', hintHe: 'since.' },
        { id: 'fq-pas-s2', type: 'fill_blank', promptHe: 'השלימו עם modal (solve):', promptEn: 'This problem can ___ (solve) together.', correctAnswer: 'be solved', explanationHe: 'can be + V3.', errorCategory: 'rule_application', hintHe: 'be + V3.' },
        { id: 'fq-pas-s3', type: 'mcq', promptHe: 'סביל מתמשך כרגע:', promptEn: 'Please wait outside; the lab ___ right now.', options: ['is cleaning', 'is being cleaned', 'cleans', 'was cleaned'], correctAnswer: 'is being cleaned', explanationHe: 'Present Progressive Passive: is being + V3.', errorCategory: 'rule_gap', hintHe: 'right now.' },
        { id: 'fq-pas-s4', type: 'error_correction', promptHe: 'תקנו:', promptEn: 'New books have ordered for the library.', correctAnswer: 'New books have been ordered for the library.', explanationHe: 'חסר been.', errorCategory: 'rule_application', hintHe: 'have + been + V3.' },
        { id: 'fq-pas-s5', type: 'transformation', promptHe: 'הפכו לסביל:', promptEn: 'Teachers must check the answers. → The answers ___.', correctAnswer: 'must be checked', explanationHe: 'must be checked.', errorCategory: 'rule_application', hintHe: 'must be + V3.' },
      ],
      advanced: [
        { id: 'fq-pas-a1', type: 'mcq', promptHe: 'בחרו את המשפט התקין:', promptEn: 'Which sentence is grammatically sound?', options: ['A strange event was happened.', 'The issue should have been discussed earlier.', 'The students were arrived late.', 'It was seeming obvious.'], correctAnswer: 'The issue should have been discussed earlier.', explanationHe: 'happen, arrive, seem הם פעלים עומדים ואינם מקבלים סביל.', errorCategory: 'rule_gap', hintHe: 'אתרו את הפועל שמקבל מושא.' },
        { id: 'fq-pas-a2', type: 'fill_blank', promptHe: 'השלימו (believe):', promptEn: 'It ___ (widely / believe) that reading boosts empathy.', correctAnswer: 'is widely believed', explanationHe: 'סביל לא-אישי פורמלי.', errorCategory: 'rule_application', hintHe: 'is widely + V3.' },
        { id: 'fq-pas-a3', type: 'error_correction', promptHe: 'תקנו:', promptEn: 'The prize gave to the most creative project.', correctAnswer: 'The prize was given to the most creative project.', explanationHe: 'הפרס ניתן (סביל), לא נתן.', errorCategory: 'rule_application', hintHe: 'was + V3.' },
        { id: 'fq-pas-a4', type: 'mcq', promptHe: 'בחרו:', promptEn: 'Had the warning ___ earlier, damage would have been minimal.', options: ['issued', 'been issued', 'be issued', 'was issued'], correctAnswer: 'been issued', explanationHe: 'Past Perfect Passive: had + been + V3.', errorCategory: 'rule_application', hintHe: 'been + V3.' },
        { id: 'fq-pas-a5', type: 'short_answer', promptHe: 'כתבו משפט פורמלי הפותח ב-It is often argued that...:', promptEn: 'Write one formal passive sentence starting with "It is often argued that...".', correctAnswer: 'It is often argued that daily practice improves fluency.', acceptedAlternatives: ['it is often argued that'], explanationHe: 'מבנה אקדמי מצוין לחיבורי Module G.', errorCategory: 'writing_mechanics', hintHe: 'It is often argued that...' },
      ],
    },
    worksheets: {
      foundation: {
        titleHe: 'דף עבודה: Passive Voice (הווה ועבר)',
        instructionsHe: 'השלימו והמירו לסביל.',
        questions: [
          { id: 'ws-pas-f1', typeLabelHe: 'הווה', instructionHe: 'השלימו:', questionEn: '1. Olive oil ___ (produce) in the Galilee.', answerEn: 'is produced' },
          { id: 'ws-pas-f2', typeLabelHe: 'עבר', instructionHe: 'השלימו:', questionEn: '2. These photos ___ (take) last summer.', answerEn: 'were taken' },
          { id: 'ws-pas-f3', typeLabelHe: 'עתיד', instructionHe: 'השלימו:', questionEn: '3. The winners ___ (announce) tomorrow.', answerEn: 'will be announced' },
          { id: 'ws-pas-f4', typeLabelHe: 'תיקון', instructionHe: 'תקנו:', questionEn: '4. The door was lock.', answerEn: 'The door was locked.' },
          { id: 'ws-pas-f5', typeLabelHe: 'המרה', instructionHe: 'הפכו לסביל:', questionEn: '5. Maya wrote this note. → This note ________________.', answerEn: 'was written by Maya.' },
        ],
      },
      standard: {
        titleHe: 'דף עבודה: Passive בזמני Perfect ו-Modals',
        instructionsHe: 'השלימו ותקנו.',
        questions: [
          { id: 'ws-pas-s1', typeLabelHe: 'Perfect', instructionHe: 'השלימו:', questionEn: '1. The grades ___ (already / upload).', answerEn: 'have already been uploaded' },
          { id: 'ws-pas-s2', typeLabelHe: 'Modal', instructionHe: 'השלימו:', questionEn: '2. Rules must ___ (follow).', answerEn: 'be followed' },
          { id: 'ws-pas-s3', typeLabelHe: 'ממושך', instructionHe: 'השלימו:', questionEn: '3. The road ___ (repair) right now.', answerEn: 'is being repaired' },
          { id: 'ws-pas-s4', typeLabelHe: 'תיקון', instructionHe: 'תקנו:', questionEn: '4. The essay should checked carefully.', answerEn: 'The essay should be checked carefully.' },
          { id: 'ws-pas-s5', typeLabelHe: 'המרה', instructionHe: 'הפכו לסביל:', questionEn: '5. They will offer a new course. → A new course __________.', answerEn: 'will be offered.' },
        ],
      },
      advanced: {
        titleHe: 'דף עבודה מתקדם: סביל אקדמי ופעלים עומדים',
        instructionsHe: 'תקנו ושכתבו לסגנון בגרות 5 יח״ל.',
        questions: [
          { id: 'ws-pas-a1', typeLabelHe: 'פועל עומד', instructionHe: 'תקנו:', questionEn: '1. The mistake was occurred in paragraph two.', answerEn: 'The mistake occurred in paragraph two.' },
          { id: 'ws-pas-a2', typeLabelHe: 'לא-אישי', instructionHe: 'שכתבו:', questionEn: '2. People widely accept that exercise aids sleep. → It is...', answerEn: 'It is widely accepted that exercise aids sleep.' },
          { id: 'ws-pas-a3', typeLabelHe: 'Past Perfect', instructionHe: 'השלימו:', questionEn: '3. Before noon, all seats ___ (reserve).', answerEn: 'had been reserved' },
          { id: 'ws-pas-a4', typeLabelHe: 'סגנון', instructionHe: 'השלימו:', questionEn: '4. Solutions need ___ (implement) swiftly.', answerEn: 'to be implemented' },
          { id: 'ws-pas-a5', typeLabelHe: 'חיבור', instructionHe: 'כתבו משפט פתיחה פורמלי לחיבור בסביל:', questionEn: '5. __________________________________________', answerEn: 'תשובה פתוחה.' },
        ],
      },
    },
  },
  {
    id: 'unit-conditionals-all',
    titleHe: 'Conditionals – משפטי תנאי (First, Second, Third)',
    titleEn: 'Conditionals – Real, Hypothetical & Past Unreal',
    topicId: 'topic-conditionals',
    domain: 'grammar',
    grades: [8, 9, 10, 11, 12],
    estimatedMinutes: 15,
    cefrLevel: 'B1+',
    bagrutTag: 'Grammar Band II → III',
    source: OFFICIAL_SOURCES.curriculum2020,
    learningObjectiveHe:
      'תוכלו לבנות משפטי תנאי לתוצאות אפשריות בעתיד (1st), מצבים דמיוניים בהווה (2nd) ומצבים שלא קרו בעבר (3rd), ולהימנע משימוש ב-will/would בתוך פסוקית ה-if.',
    canDoEn: 'I can express real conditions, hypothetical situations, and unrealized past scenarios accurately.',
    diagnosticQuestions: [
      { id: 'diag-con-1', questionEn: 'If it ___ tomorrow, we will stay inside.', options: ['rain', 'rains', 'will rain', 'rained'], correctIndex: 1, levelWeight: 'foundation' },
      { id: 'diag-con-2', questionEn: 'If I ___ more free time, I would learn Japanese.', options: ['have', 'had', 'will have', 'would have'], correctIndex: 1, levelWeight: 'standard' },
      { id: 'diag-con-3', questionEn: 'If they ___ earlier, they wouldn’t have missed the opening.', options: ['left', 'had left', 'would leave', 'have left'], correctIndex: 1, levelWeight: 'advanced' },
    ],
    explanations: {
      foundation: {
        summaryHe: 'תנאי ראשון (1st Conditional) מתאר מצב אפשרי בעתיד: If + Present Simple, will + V1. זכרו: בתוך פסוקית ה-if אף פעם לא שמים will!',
        explanationEn: 'First Conditional (real future): If + Present Simple, will + V1.',
        supportNotesHe: ['unless = if ... not (לדוגמה: Unless you study = If you don’t study).'],
        table: {
          headers: ['סוג תנאי', 'חלק ה-If', 'חלק התוצאה'],
          rows: [
            ['1st (מציאותי)', 'If + Present Simple', 'will / can + V1'],
            ['2nd (דמיוני/עצה)', 'If + Past Simple (were)', 'would / could + V1'],
            ['3rd (עבר שלא קרה)', 'If + Past Perfect (had + V3)', 'would have + V3'],
          ],
        },
        examples: [
          { en: 'If you practice daily, your score will rise.', he: 'אם תתרגל מדי יום, הציון שלך יעלה.', highlight: 'practice ... will rise' },
        ],
        commonMistakes: [
          { wrong: 'If it will rain, I will stay home.', right: 'If it rains, I will stay home.', reasonHe: 'אסור לשים will בפסוקית של If.' },
        ],
      },
      standard: {
        summaryHe: 'תנאי שני (2nd Conditional) מתאר מצבים דמיוניים בהווה/עתיד או מתן עצה ("If I were you, I would...").',
        explanationEn: 'Second Conditional (unreal present/future): If + Past Simple, would + V1. Use "were" for all subjects in formal style.',
        supportNotesHe: ['בפסוקית התנאי ה-Past Simple אינו מציין עבר, אלא ריחוק מהמציאות!'],
        examples: [
          { en: 'If I were you, I would outline the essay first.', he: 'לו הייתי במקומך, הייתי מתכנן קודם את ראשי הפרקים לחיבור.', highlight: 'were ... would outline' },
        ],
        commonMistakes: [
          { wrong: 'If I would have time, I would join.', right: 'If I had time, I would join.', reasonHe: 'אסור לשים would בפסוקית של If.' },
        ],
      },
      advanced: {
        summaryHe: 'תנאי שלישי (3rd Conditional) מנתח עבר שכבר קרה ואי אפשר לשנות ("לו הייתי יודע אז..."), וכן נשתמש ב-Mixed Conditionals.',
        explanationEn: 'Third Conditional (unreal past): If + had + V3, would have + V3.',
        supportNotesHe: ['אפשר לשלב השמטת if במשלב גבוה: Had I known... = If I had known...'],
        examples: [
          { en: 'If she had checked the word count, she wouldn’t have lost points.', he: 'אילו היא הייתה בודקת את מספר המילים, היא לא הייתה מאבדת נקודות.', highlight: 'had checked ... wouldn’t have lost' },
        ],
        commonMistakes: [
          { wrong: 'If he would have studied, he would have passed.', right: 'If he had studied, he would have passed.', reasonHe: 'בחלק ה-if של תנאי שלישי שמים had + V3, לעולם לא would have.' },
        ],
      },
    },
    guidedPractice: {
      foundation: [
        { id: 'gp-con-f1', type: 'fill_blank', promptHe: 'השלימו תנאי ראשון (help):', promptEn: 'If you ask nicely, Dan ___ (help) you.', correctAnswer: 'will help', explanationHe: '1st Conditional: will + V1.', errorCategory: 'rule_application', hintHe: 'will + פועל בסיס.' },
        { id: 'gp-con-f2', type: 'error_correction', promptHe: 'תקנו:', promptEn: 'If she will come early, we will start.', correctAnswer: 'If she comes early, we will start.', acceptedAlternatives: ['comes'], explanationHe: 'בלי will ב-if clause.', errorCategory: 'rule_gap', hintHe: 'she + Present Simple.' },
      ],
      standard: [
        { id: 'gp-con-s1', type: 'fill_blank', promptHe: 'השלימו תנאי שני (know / call):', promptEn: 'If I ___ (know) his number, I ___ (call) him right now.', correctAnswer: 'knew / would call', acceptedAlternatives: ['knew, would call'], explanationHe: 'מצב היפותטי בהווה → Past Simple + would V1.', errorCategory: 'rule_application', hintHe: '2nd Conditional.' },
        { id: 'gp-con-s2', type: 'transformation', promptHe: 'שכתבו באמצעות "unless":', promptEn: 'If you don’t water the plants, they will dry out. → Unless ___, they will dry out.', correctAnswer: 'you water the plants', explanationHe: 'unless = if not, ולכן הפועל שאחריו בחיוב.', errorCategory: 'rule_gap', hintHe: 'Unless + חיוב.' },
      ],
      advanced: [
        { id: 'gp-con-a1', type: 'fill_blank', promptHe: 'השלימו תנאי שלישי (take / arrive):', promptEn: 'If we ___ (take) the earlier train, we ___ (arrive) before the rain.', correctAnswer: 'had taken / would have arrived', acceptedAlternatives: ['had taken, would have arrived'], explanationHe: 'had + V3 / would have + V3.', errorCategory: 'rule_application', hintHe: '3rd Conditional.' },
        { id: 'gp-con-a2', type: 'error_correction', promptHe: 'תקנו:', promptEn: 'If I would have known about the seminar, I would have registered.', correctAnswer: 'If I had known about the seminar, I would have registered.', acceptedAlternatives: ['had known'], explanationHe: 'ללא would בתוך ה-if clause.', errorCategory: 'rule_application', hintHe: 'had known.' },
      ],
    },
    finalQuiz: {
      foundation: [
        { id: 'fq-con-f1', type: 'mcq', promptHe: 'בחרו:', promptEn: 'If it ___ sunny tomorrow, we will go hiking.', options: ['is', 'will be', 'was', 'be'], correctAnswer: 'is', explanationHe: 'If + Present Simple.', errorCategory: 'rule_application', hintHe: 'בלי will אחרי If.' },
        { id: 'fq-con-f2', type: 'fill_blank', promptHe: 'השלימו (not / pass):', promptEn: 'If you don’t review, you ___ (not / pass) easily.', correctAnswer: 'won’t pass', acceptedAlternatives: ['will not pass'], explanationHe: 'won’t + V1.', errorCategory: 'rule_application', hintHe: 'שלילה בעתיד.' },
        { id: 'fq-con-f3', type: 'mcq', promptHe: 'אמת כללית (Zero Conditional):', promptEn: 'If you heat ice, it ___.', options: ['melted', 'melts', 'will melting', 'would melt'], correctAnswer: 'melts', explanationHe: 'עובדה מדעית → Present Simple בשני הצדדים.', errorCategory: 'rule_gap', hintHe: 'עובדה קבועה.' },
        { id: 'fq-con-f4', type: 'error_correction', promptHe: 'תקנו:', promptEn: 'We go to the beach if it will be warm.', correctAnswer: 'We will go to the beach if it is warm.', explanationHe: 'if it is warm (ולא will be), ותוצאה עם will.', errorCategory: 'rule_application', hintHe: 'היזהרו מ-will אחרי if.' },
        { id: 'fq-con-f5', type: 'fill_blank', promptHe: 'השלימו (see):', promptEn: 'I will tell Maya if I ___ (see) her.', correctAnswer: 'see', explanationHe: 'I + see (Present Simple).', errorCategory: 'rule_application', hintHe: 'V1.' },
      ],
      standard: [
        { id: 'fq-con-s1', type: 'mcq', promptHe: 'בחרו תנאי שני:', promptEn: 'If I ___ you, I would read the questions first.', options: ['am', 'were', 'will be', 'would be'], correctAnswer: 'were', explanationHe: 'If I were you (עצה).', errorCategory: 'rule_gap', hintHe: 'ביטוי קבוע לעצה.' },
        { id: 'fq-con-s2', type: 'fill_blank', promptHe: 'השלימו (have):', promptEn: 'If schools ___ (have) more audio labs, students would speak more.', correctAnswer: 'had', explanationHe: '2nd Conditional → Past Simple.', errorCategory: 'rule_application', hintHe: 'had.' },
        { id: 'fq-con-s3', type: 'mcq', promptHe: 'בחרו:', promptEn: 'Unless she ___ now, she will miss the bus.', options: ['leaves', 'doesn’t leave', 'will leave', 'left'], correctAnswer: 'leaves', explanationHe: 'unless = if not, משפט חיובי.', errorCategory: 'rule_gap', hintHe: 'יחיד בחיוב.' },
        { id: 'fq-con-s4', type: 'error_correction', promptHe: 'תקנו:', promptEn: 'If we would live closer, we could walk.', correctAnswer: 'If we lived closer, we could walk.', acceptedAlternatives: ['lived'], explanationHe: 'בלי would בפסוקית if.', errorCategory: 'rule_application', hintHe: 'lived.' },
        { id: 'fq-con-s5', type: 'fill_blank', promptHe: 'השלימו (buy):', promptEn: 'What would you ___ (buy) if you won a prize?', correctAnswer: 'buy', explanationHe: 'would + V1.', errorCategory: 'rule_application', hintHe: 'V1.' },
      ],
      advanced: [
        { id: 'fq-con-a1', type: 'mcq', promptHe: 'בחרו תנאי שלישי:', promptEn: 'If the team ___ the data, they wouldn’t have made that error.', options: ['checked', 'had checked', 'would check', 'has checked'], correctAnswer: 'had checked', explanationHe: 'If + had + V3.', errorCategory: 'rule_application', hintHe: 'Past Perfect.' },
        { id: 'fq-con-a2', type: 'fill_blank', promptHe: 'השלימו (not / forget):', promptEn: 'She wouldn’t have been late if she ___ (not / forget) her keys.', correctAnswer: 'hadn’t forgotten', acceptedAlternatives: ['had not forgotten'], explanationHe: 'hadn’t + V3.', errorCategory: 'rule_application', hintHe: 'V3 של forget.' },
        { id: 'fq-con-a3', type: 'mcq', promptHe: 'תנאי מעורב (עבר → הווה):', promptEn: 'If I had taken that course last year, I ___ more confident today.', options: ['will be', 'would be', 'would have been', 'am'], correctAnswer: 'would be', explanationHe: 'תנאי בעבר (had taken) עם תוצאה בהווה (today → would be).', errorCategory: 'rule_gap', hintHe: 'שימו לב למילה today.' },
        { id: 'fq-con-a4', type: 'error_correction', promptHe: 'תקנו:', promptEn: 'Had I knew about the change, I would have prepared.', correctAnswer: 'Had I known about the change, I would have prepared.', acceptedAlternatives: ['known'], explanationHe: 'Had + subject + V3 (known).', errorCategory: 'rule_application', hintHe: 'V3 של know.' },
        { id: 'fq-con-a5', type: 'short_answer', promptHe: 'כתבו משפט תנאי שלישי על טעות או הצלחה בעבר:', promptEn: 'Write one 3rd Conditional sentence.', correctAnswer: 'If I had slept earlier, I would have felt sharper.', acceptedAlternatives: ['if ', 'had ', 'would have'], explanationHe: 'בדקו had + V3 ו-would have + V3.', errorCategory: 'writing_mechanics', hintHe: 'If I had..., I would have...' },
      ],
    },
    worksheets: {
      foundation: {
        titleHe: 'דף עבודה: First Conditional',
        instructionsHe: 'השלימו ותקנו.',
        questions: [
          { id: 'ws-con-f1', typeLabelHe: 'תנאי 1', instructionHe: 'השלימו:', questionEn: '1. If Dan ___ (study), he will succeed.', answerEn: 'studies' },
          { id: 'ws-con-f2', typeLabelHe: 'תוצאה', instructionHe: 'השלימו:', questionEn: '2. We ___ (stay) home if it rains.', answerEn: 'will stay' },
          { id: 'ws-con-f3', typeLabelHe: 'תיקון', instructionHe: 'תקנו:', questionEn: '3. If you will call me, I answer.', answerEn: 'If you call me, I will answer.' },
          { id: 'ws-con-f4', typeLabelHe: 'אמת', instructionHe: 'השלימו:', questionEn: '4. If you mix blue and yellow, you ___ (get) green.', answerEn: 'get' },
          { id: 'ws-con-f5', typeLabelHe: 'אישי', instructionHe: 'השלימו:', questionEn: '5. If I finish early today, I will _______________.', answerEn: 'תשובה פתוחה.' },
        ],
      },
      standard: {
        titleHe: 'דף עבודה: 1st מול 2nd Conditional ו-Unless',
        instructionsHe: 'הבחינו בין מציאות לדמיון.',
        questions: [
          { id: 'ws-con-s1', typeLabelHe: 'עצה', instructionHe: 'השלימו:', questionEn: '1. If I ___ (be) you, I would ask the teacher.', answerEn: 'were' },
          { id: 'ws-con-s2', typeLabelHe: 'תנאי 2', instructionHe: 'השלימו:', questionEn: '2. If we had a car, we ___ (drive) north.', answerEn: 'would drive' },
          { id: 'ws-con-s3', typeLabelHe: 'Unless', instructionHe: 'שכתבו:', questionEn: '3. If he doesn’t hurry, he’ll be late. → Unless...', answerEn: 'Unless he hurries, he’ll be late.' },
          { id: 'ws-con-s4', typeLabelHe: 'תיקון', instructionHe: 'תקנו:', questionEn: '4. If I would win, I would travel.', answerEn: 'If I won, I would travel.' },
          { id: 'ws-con-s5', typeLabelHe: 'כתיבה', instructionHe: 'כתבו משפט היפותטי אחד:', questionEn: '5. If I could..., I would _____________________.', answerEn: 'תשובה פתוחה.' },
        ],
      },
      advanced: {
        titleHe: 'דף עבודה מתקדם: 3rd & Mixed Conditionals',
        instructionsHe: 'השלימו ושכתבו.',
        questions: [
          { id: 'ws-con-a1', typeLabelHe: 'תנאי 3', instructionHe: 'השלימו:', questionEn: '1. If they ___ (check) the map, they ___ (not / get) lost.', answerEn: 'had checked / wouldn’t have gotten' },
          { id: 'ws-con-a2', typeLabelHe: 'השמטת If', instructionHe: 'שכתבו עם Had:', questionEn: '2. If I had noticed the footnote, I would have understood.', answerEn: 'Had I noticed the footnote, I would have understood.' },
          { id: 'ws-con-a3', typeLabelHe: 'מעורב', instructionHe: 'השלימו:', questionEn: '3. If she had saved money, she ___ (be) able to buy it now.', answerEn: 'would be' },
          { id: 'ws-con-a4', typeLabelHe: 'תיקון', instructionHe: 'תקנו:', questionEn: '4. If we would have left earlier, we arrived on time.', answerEn: 'If we had left earlier, we would have arrived on time.' },
          { id: 'ws-con-a5', typeLabelHe: 'כתיבה', instructionHe: 'כתבו משפט תנאי 3:', questionEn: '5. __________________________________________', answerEn: 'תשובה פתוחה.' },
        ],
      },
    },
  },
];
