import type { MicroLearningUnit } from '../types/curriculum';
import { OFFICIAL_SOURCES } from './curriculumMap';

export const HIGH_SCHOOL_UNITS_PART2: MicroLearningUnit[] = [
  {
    id: 'unit-present-perfect-bridge',
    titleHe: 'Present Perfect & Past Perfect – הגשר בין עבר להווה',
    titleEn: 'Present Perfect & Past Perfect',
    topicId: 'topic-perfect-tenses',
    domain: 'grammar',
    grades: [9, 10, 11],
    estimatedMinutes: 13,
    cefrLevel: 'B1',
    source: OFFICIAL_SOURCES.curriculum2020,
    learningObjectiveHe:
      'תוכלו להבחין מתי משתמשים ב-Past Simple (זמן עבר מוגדר) מול Present Perfect (חוויה, רצף עד ההווה או תוצאה עכשיו), ולהשתמש ב-Past Perfect לרצף שני אירועים בעבר.',
    canDoEn: 'I can connect past events to the present using Present Perfect and sequence earlier past events with Past Perfect.',
    diagnosticQuestions: [
      { id: 'diag-perf-1', questionEn: 'Maya ___ in Tel Aviv since 2021.', options: ['lives', 'lived', 'has lived', 'is living'], correctIndex: 2, levelWeight: 'foundation' },
      { id: 'diag-perf-2', questionEn: 'We ___ that film twice, yet we watched it again yesterday.', options: ['already saw', 'have already seen', 'had already seen', 'see'], correctIndex: 1, levelWeight: 'standard' },
      { id: 'diag-perf-3', questionEn: 'By the time the train arrived, Dana ___ her entire chapter.', options: ['has finished', 'finished', 'had finished', 'was finishing'], correctIndex: 2, levelWeight: 'advanced' },
    ],
    explanations: {
      foundation: {
        summaryHe: 'Present Perfect (have/has + V3) מחבר בין העבר להווה: פעולה שהתחילה בעבר ונמשכת עד עכשיו (since / for) או שקרתה בזמן לא מוגדר (already / yet / ever).',
        explanationEn: 'Form: have / has + V3. Use "for" + duration (for 3 years) and "since" + starting point (since 2023).',
        supportNotesHe: ['כשמופיע זמן עבר סגור (yesterday, in 2020, two days ago) — משתמשים ב-Past Simple, לא ב-Present Perfect!'],
        examples: [
          { en: 'I have studied English for five years.', he: 'אני לומד אנגלית כבר חמש שנים (ועדיין לומד).', highlight: 'have studied ... for' },
          { en: 'Have you finished the quiz yet?', he: 'האם סיימת כבר את הבוחן?', highlight: 'Have ... finished ... yet' },
        ],
        commonMistakes: [
          { wrong: 'I have seen him yesterday.', right: 'I saw him yesterday.', reasonHe: 'yesterday הוא זמן מוגדר שנסגר בעבר — חובה Past Simple.' },
        ],
      },
      standard: {
        summaryHe: 'נבדיל בין gone to (הלך ועוד לא חזר) ל-been to (היה וחזר), ונכיר את Present Perfect Continuous לפעולה מתמשכת עד ההווה.',
        explanationEn: 'Present Perfect Continuous (have/has been + V-ing) emphasizes duration of an ongoing activity.',
        supportNotesHe: ['He has been practicing for an hour = הוא מתרגל כבר שעה (דגש על ההתמשכות).'],
        examples: [
          { en: 'She has been writing her essay since 16:00.', he: 'היא כותבת את החיבור שלה מאז השעה 16:00.', highlight: 'has been writing' },
        ],
        commonMistakes: [
          { wrong: 'I am learning English since 2020.', right: 'I have been learning English since 2020.', reasonHe: 'בשימוש עם since/for עד ההווה — לא שמים Present Progressive אלא Present Perfect.' },
        ],
      },
      advanced: {
        summaryHe: 'Past Perfect (had + V3) מתאר "עבר לפני עבר": כשיש שתי פעולות בעבר, המוקדמת מביניהן מקבלת had + V3 והמאוחרת Past Simple.',
        explanationEn: 'Use Past Perfect (had + V3) for the earlier of two past events (often with by the time, before, after, already).',
        supportNotesHe: ['זיהוי ה-"עבר המוקדם" חיוני להבנת רצף אירועים במאמרי Module E ו-G.'],
        examples: [
          { en: 'By the time we checked the portal, the teacher had uploaded the notes.', he: 'עד שבדקנו בפורטל, המורה כבר העלתה את הסיכומים.', highlight: 'had uploaded' },
        ],
        commonMistakes: [
          { wrong: 'Before she arrived, everyone left.', right: 'Before she arrived, everyone had left.', reasonHe: 'העזיבה קדמה להגעה — נדרש had left להדגשת הרצף.' },
        ],
      },
    },
    guidedPractice: {
      foundation: [
        { id: 'gp-perf-f1', type: 'mcq', promptHe: 'בחרו since או for:', promptEn: 'We have lived in Haifa ___ 2019.', options: ['for', 'since', 'ago', 'during'], correctAnswer: 'since', explanationHe: '2019 היא נקודת התחלה → since.', errorCategory: 'rule_gap', hintHe: 'שנת התחלה מדויקת.' },
        { id: 'gp-perf-f2', type: 'fill_blank', promptHe: 'השלימו (not / see):', promptEn: 'I ___ (not / see) that movie yet.', correctAnswer: 'haven’t seen', acceptedAlternatives: ['have not seen'], explanationHe: 'haven’t + V3 (seen).', errorCategory: 'rule_application', hintHe: 'V3 של see.' },
      ],
      standard: [
        { id: 'gp-perf-s1', type: 'error_correction', promptHe: 'תקנו:', promptEn: 'Noa is working on her project for two hours.', correctAnswer: 'Noa has been working on her project for two hours.', explanationHe: 'פעולה שהתחילה בעבר ונמשכת עכשיו עם for → has been working.', errorCategory: 'rule_gap', hintHe: 'יש כאן for two hours.' },
        { id: 'gp-perf-s2', type: 'mcq', promptHe: 'בחרו:', promptEn: 'When ___ you ___ your first English book?', options: ['have / read', 'did / read', 'did / readed', 'have / reading'], correctAnswer: 'did / read', explanationHe: 'שאלה על נקודת זמן סגורה בעבר (When...) → Past Simple.', errorCategory: 'rule_application', hintHe: 'When שואלת על זמן עבר מוגדר.' },
      ],
      advanced: [
        { id: 'gp-perf-a1', type: 'fill_blank', promptHe: 'השלימו (lose):', promptEn: 'Ori couldn’t enter because he ___ (lose) his student card earlier.', correctAnswer: 'had lost', explanationHe: 'אובדן הכרטיס קדם לניסיון הכניסה → Past Perfect.', errorCategory: 'rule_application', hintHe: 'had + V3.' },
      ],
    },
    finalQuiz: {
      foundation: [
        { id: 'fq-perf-f1', type: 'mcq', promptHe: 'בחרו:', promptEn: 'She ___ her homework already.', options: ['finished has', 'has finished', 'have finished', 'is finished'], correctAnswer: 'has finished', explanationHe: 'She → has + V3.', errorCategory: 'rule_application', hintHe: 'יחיד.' },
        { id: 'fq-perf-f2', type: 'fill_blank', promptHe: 'השלימו since / for:', promptEn: 'They have been friends ___ ten years.', correctAnswer: 'for', explanationHe: 'פרק זמן (עשר שנים) → for.', errorCategory: 'rule_gap', hintHe: 'משך זמן.' },
        { id: 'fq-perf-f3', type: 'error_correction', promptHe: 'תקנו:', promptEn: 'We have visited Eilat last August.', correctAnswer: 'We visited Eilat last August.', explanationHe: 'last August = זמן עבר מוגדר → Past Simple.', errorCategory: 'rule_application', hintHe: 'הורידו have.' },
        { id: 'fq-perf-f4', type: 'mcq', promptHe: 'בחרו:', promptEn: 'Have you ___ eaten sushi?', options: ['ever', 'never', 'yesterday', 'ago'], correctAnswer: 'ever', explanationHe: 'בשאלת חוויה משתמשים ב-ever.', errorCategory: 'vocabulary_gap', hintHe: 'אי פעם.' },
        { id: 'fq-perf-f5', type: 'fill_blank', promptHe: 'השלימו (write):', promptEn: 'Dan has ___ (write) three stories.', correctAnswer: 'written', explanationHe: 'V3 של write הוא written.', errorCategory: 'rule_gap', hintHe: 'written.' },
      ],
      standard: [
        { id: 'fq-perf-s1', type: 'mcq', promptHe: 'בחרו:', promptEn: 'How long ___ you ___ English?', options: ['are / learning', 'have / been learning', 'did / learned', 'do / learn'], correctAnswer: 'have / been learning', explanationHe: 'How long עד ההווה → Present Perfect Continuous.', errorCategory: 'rule_application', hintHe: 'פעולה מתמשכת.' },
        { id: 'fq-perf-s2', type: 'fill_blank', promptHe: 'השלימו (be / go):', promptEn: 'Maya isn’t home; she has ___ to the dentist.', correctAnswer: 'gone', explanationHe: 'עדיין שם → gone.', errorCategory: 'vocabulary_gap', hintHe: 'לא חזרה עדיין.' },
        { id: 'fq-perf-s3', type: 'error_correction', promptHe: 'תקנו:', promptEn: 'I know Gal since seventh grade.', correctAnswer: 'I have known Gal since seventh grade.', explanationHe: 'since + פועל מצב know → Present Perfect Simple.', errorCategory: 'rule_gap', hintHe: 'have + V3.' },
        { id: 'fq-perf-s4', type: 'mcq', promptHe: 'בחרו:', promptEn: 'So far this week, our class ___ two essays.', options: ['wrote', 'has written', 'writes', 'is writing'], correctAnswer: 'has written', explanationHe: 'So far this week (פרק זמן שעדיין פתוח).', errorCategory: 'rule_application', hintHe: 'עד כה השבוע.' },
        { id: 'fq-perf-s5', type: 'fill_blank', promptHe: 'השלימו (break):', promptEn: 'Oops, someone has ___ (break) the mug.', correctAnswer: 'broken', explanationHe: 'V3 של break הוא broken.', errorCategory: 'rule_gap', hintHe: 'broken.' },
      ],
      advanced: [
        { id: 'fq-perf-a1', type: 'mcq', promptHe: 'בחרו:', promptEn: 'After the guests ___, we started cleaning up.', options: ['left', 'had left', 'have left', 'were leaving'], correctAnswer: 'had left', explanationHe: 'פעולה מוקדמת בעבר.', errorCategory: 'rule_application', hintHe: 'קודם עזבו, אחר כך ניקינו.' },
        { id: 'fq-perf-a2', type: 'fill_blank', promptHe: 'השלימו (not / hear):', promptEn: 'Until yesterday, I ___ (never / hear) of that author.', correctAnswer: 'had never heard', explanationHe: 'Until + נקודה בעבר → Past Perfect.', errorCategory: 'rule_application', hintHe: 'had never + V3.' },
        { id: 'fq-perf-a3', type: 'error_correction', promptHe: 'תקנו:', promptEn: 'She told me she has already submitted the form.', correctAnswer: 'She told me she had already submitted the form.', explanationHe: 'תיאום זמנים לאחר told → had submitted.', errorCategory: 'rule_application', hintHe: 'had במקום has.' },
        { id: 'fq-perf-a4', type: 'mcq', promptHe: 'בחרו:', promptEn: 'Hardly ___ the exam begun when the fire drill rang.', options: ['did', 'had', 'has', 'was'], correctAnswer: 'had', explanationHe: 'Hardly had + S + V3 when...', errorCategory: 'rule_gap', hintHe: 'מבנה היפוך פורמלי.' },
        { id: 'fq-perf-a5', type: 'short_answer', promptHe: 'כתבו משפט עם Past Perfect + Past Simple:', promptEn: 'Write one sentence showing one past event happened before another.', correctAnswer: 'By the time I arrived, the lesson had started.', acceptedAlternatives: ['had '], explanationHe: 'בדקו שילוב had + V3 ו-V2.', errorCategory: 'writing_mechanics', hintHe: 'By the time...' },
      ],
    },
    worksheets: {
      foundation: {
        titleHe: 'דף עבודה: Present Perfect (since / for)',
        instructionsHe: 'השלימו ותקנו.',
        questions: [
          { id: 'ws-perf-f1', typeLabelHe: 'since/for', instructionHe: 'בחרו:', questionEn: '1. We have lived here (since / for) 2020.', answerEn: 'since' },
          { id: 'ws-perf-f2', typeLabelHe: 'השלמה', instructionHe: 'השלימו:', questionEn: '2. She ___ (finish) her draft already.', answerEn: 'has finished' },
          { id: 'ws-perf-f3', typeLabelHe: 'תיקון', instructionHe: 'תקנו:', questionEn: '3. I have met him yesterday.', answerEn: 'I met him yesterday.' },
          { id: 'ws-perf-f4', typeLabelHe: 'שאלה', instructionHe: 'השלימו:', questionEn: '4. ___ you ever ___ (visit) London?', answerEn: 'Have / visited' },
          { id: 'ws-perf-f5', typeLabelHe: 'אישי', instructionHe: 'ספרו כמה זמן אתם לומדים אנגלית:', questionEn: '5. I have studied English for _______________.', answerEn: 'תשובה פתוחה.' },
        ],
      },
      standard: {
        titleHe: 'דף עבודה: Present Perfect Simple מול Continuous',
        instructionsHe: 'השלימו לפי משך מול תוצאה.',
        questions: [
          { id: 'ws-perf-s1', typeLabelHe: 'משך', instructionHe: 'השלימו:', questionEn: '1. He ___ (practice) speaking since 4:00.', answerEn: 'has been practicing' },
          { id: 'ws-perf-s2', typeLabelHe: 'הבחנה', instructionHe: 'been או gone?', questionEn: '2. Wait here; Dan has ___ to get water.', answerEn: 'gone' },
          { id: 'ws-perf-s3', typeLabelHe: 'פועל מצב', instructionHe: 'תקנו:', questionEn: '3. I am knowing her for years.', answerEn: 'I have known her for years.' },
          { id: 'ws-perf-s4', typeLabelHe: 'שאלה', instructionHe: 'השלימו:', questionEn: '4. How long ___ you ___ (wait)?', answerEn: 'have / been waiting' },
          { id: 'ws-perf-s5', typeLabelHe: 'כתיבה', instructionHe: 'כתבו משפט על מיומנות שפיתחתם השנה:', questionEn: '5. __________________________________________', answerEn: 'תשובה פתוחה.' },
        ],
      },
      advanced: {
        titleHe: 'דף עבודה מתקדם: Past Perfect ורצף זמנים',
        instructionsHe: 'דייקו ברצף האירועים בעבר.',
        questions: [
          { id: 'ws-perf-a1', typeLabelHe: 'רצף', instructionHe: 'השלימו:', questionEn: '1. By the time we arrived, the show ___ (begin).', answerEn: 'had begun' },
          { id: 'ws-perf-a2', typeLabelHe: 'דיווח', instructionHe: 'תקנו:', questionEn: '2. He said he has lost his notes.', answerEn: 'He said he had lost his notes.' },
          { id: 'ws-perf-a3', typeLabelHe: 'שלילה', instructionHe: 'השלימו:', questionEn: '3. Until last month, I ___ (never / try) AI tutors.', answerEn: 'had never tried' },
          { id: 'ws-perf-a4', typeLabelHe: 'היפוך', instructionHe: 'השלימו:', questionEn: '4. No sooner ___ (she / sit) down than the phone rang.', answerEn: 'had she sat' },
          { id: 'ws-perf-a5', typeLabelHe: 'חיבור', instructionHe: 'כתבו משפט המשלב By the time + had + V3:', questionEn: '5. __________________________________________', answerEn: 'תשובה פתוחה.' },
        ],
      },
    },
  },
  {
    id: 'unit-relative-clauses',
    titleHe: 'Relative Clauses – פסוקיות זיקה (Defining & Non-Defining)',
    titleEn: 'Relative Clauses – Who, Which, That, Where, Whose',
    topicId: 'topic-relative-clauses',
    domain: 'grammar',
    grades: [8, 9, 10, 11, 12],
    estimatedMinutes: 12,
    cefrLevel: 'B1',
    bagrutTag: 'גיוון תחבירי בחיבור Module G',
    source: OFFICIAL_SOURCES.curriculum2020,
    learningObjectiveHe:
      'תוכלו לחבר משפטים קצרים למשפט מורכב באמצעות כינויי זיקה, להשתמש נכון ב-whose ו-where, ולהבחין מתי שמים פסיקים ומתי אסור להשתמש ב-that.',
    canDoEn: 'I can combine ideas smoothly using defining and non-defining relative clauses.',
    diagnosticQuestions: [
      { id: 'diag-rel-1', questionEn: 'The teacher ___ helped me yesterday lives in Netanya.', options: ['which', 'who', 'where', 'whose'], correctIndex: 1, levelWeight: 'foundation' },
      { id: 'diag-rel-2', questionEn: 'That is the student ___ essay won first prize.', options: ['who', 'which', 'whose', 'that'], correctIndex: 2, levelWeight: 'standard' },
      { id: 'diag-rel-3', questionEn: 'Haifa, ___ is located in northern Israel, hosts many tech companies.', options: ['that', 'which', 'where', 'what'], correctIndex: 1, levelWeight: 'advanced' },
    ],
    explanations: {
      foundation: {
        summaryHe: 'כינויי זיקה מחברים תיאור לשם העצם: who (אנשים), which (חפצים/רעיונות), that (אנשים או חפצים), where (מקום — כשקורה בו משהו).',
        explanationEn: 'who = people, which = things, that = people or things (in defining clauses), where = place.',
        supportNotesHe: ['טעות נפוצה: לא חוזרים על כינוי הגוף בסוף! (לא אומרים: the boy who I met him).'],
        examples: [
          { en: 'The app that I use helps me review words.', he: 'האפליקציה שבה אני משתמש עוזרת לי לחזור על מילים.', highlight: 'that' },
          { en: 'This is the school where my mom studied.', he: 'זה בית הספר שבו אמא שלי למדה.', highlight: 'where' },
        ],
        commonMistakes: [
          { wrong: 'The girl who I saw her is my cousin.', right: 'The girl who I saw is my cousin.', reasonHe: 'who כבר מחליף את her — אין להוסיף her בסוף!' },
        ],
      },
      standard: {
        summaryHe: 'whose מציין שייכות ("ש... שלו/שלה") ומגיע תמיד מיד לפני שם עצם (the student whose phone...). ושימו לב: מקום שלא קורה בתוכו משהו אלא הוא עצמו הנושא מקבל which/that ולא where!',
        explanationEn: 'Use "whose + noun" for possession. Use "which/that" (not "where") when the place itself is the grammatical subject or object.',
        supportNotesHe: ['Tel Aviv is a city which attracts startups (כי תל אביב מושכת, ולא קורה בה פועל מופרד).'],
        examples: [
          { en: 'I met a writer whose articles appear in Module E.', he: 'פגשתי כותב שמאמריו מופיעים ב-Module E.', highlight: 'whose articles' },
        ],
        commonMistakes: [
          { wrong: 'This is the city where has great museums.', right: 'This is the city which has great museums.', reasonHe: 'אחרי where חייב לבוא נושא (יש כאן פועל has מיד אחריו, ולכן נדרש which/that).' },
        ],
      },
      advanced: {
        summaryHe: 'בפסוקיות זיקה לא-מגדירות (Non-Defining, מופרדות בפסיקים) מוסיפים מידע צדדי על שם ידוע — ובמקרה כזה אסור להשתמש ב-that ואסור להשמיט את הכינוי!',
        explanationEn: 'Non-defining relative clauses (between commas) give extra information. Never use "that" after a comma!',
        supportNotesHe: ['בחיבורי Module G, שילוב פסוקית לא-מגדירה אחת משדרג מיידית את ציון ה-Language Use.'],
        examples: [
          { en: 'The 2020 curriculum, which aligns with the CEFR, emphasizes real communication.', he: 'תוכנית 2020, המתאימה עצמה ל-CEFR, מדגישה תקשורת אמיתית.', highlight: ', which ...,' },
        ],
        commonMistakes: [
          { wrong: 'My English teacher, that studied in Oxford, loves debate.', right: 'My English teacher, who studied in Oxford, loves debate.', reasonHe: 'אחרי פסיק (Non-defining) אסור להשתמש ב-that — רק who / which / whose.' },
        ],
      },
    },
    guidedPractice: {
      foundation: [
        { id: 'gp-rel-f1', type: 'mcq', promptHe: 'בחרו כינוי זיקה מתאים:', promptEn: 'The book ___ is on the table belongs to Ori.', options: ['who', 'which', 'where', 'whose'], correctAnswer: 'which', explanationHe: 'book הוא חפץ → which / that.', errorCategory: 'rule_application', hintHe: 'ספר הוא חפץ.' },
        { id: 'gp-rel-f2', type: 'error_correction', promptHe: 'תקנו את הכפילות:', promptEn: 'That is the podcast which I listen to it daily.', correctAnswer: 'That is the podcast which I listen to daily.', acceptedAlternatives: ['That is the podcast that I listen to daily.'], explanationHe: 'הסירו את it המיותר בסוף.', errorCategory: 'rule_gap', hintHe: 'המילה it מיותרת.' },
      ],
      standard: [
        { id: 'gp-rel-s1', type: 'fill_blank', promptHe: 'השלימו שייכות (whose / who):', promptEn: 'Do you know the girl ___ notebook was found?', correctAnswer: 'whose', explanationHe: 'המחברת שלה → whose + notebook.', errorCategory: 'rule_application', hintHe: 'שייכות.' },
        { id: 'gp-rel-s2', type: 'mcq', promptHe: 'בחרו which או where:', promptEn: 'Jerusalem is a city ___ attracts millions of visitors.', options: ['where', 'which', 'whose', 'whom'], correctAnswer: 'which', explanationHe: 'מיד אחרי הכינוי יש פועל (attracts) — העיר היא הנושא → which.', errorCategory: 'rule_gap', hintHe: 'אין נושא חדש אחרי הכינוי.' },
      ],
      advanced: [
        { id: 'gp-rel-a1', type: 'error_correction', promptHe: 'תקנו את הפסוקית הלא-מגדירה:', promptEn: 'Module G, that includes an essay, is worth 27 percent.', correctAnswer: 'Module G, which includes an essay, is worth 27 percent.', acceptedAlternatives: ['which'], explanationHe: 'לאחר פסיק בפסוקית לא-מגדירה אסור להשתמש ב-that.', errorCategory: 'rule_application', hintHe: 'which במקום that.' },
      ],
    },
    finalQuiz: {
      foundation: [
        { id: 'fq-rel-f1', type: 'mcq', promptHe: 'בחרו:', promptEn: 'A nurse is someone ___ cares for patients.', options: ['which', 'who', 'where', 'whose'], correctAnswer: 'who', explanationHe: 'אדם → who.', errorCategory: 'rule_application', hintHe: 'מישהו.' },
        { id: 'fq-rel-f2', type: 'fill_blank', promptHe: 'השלימו:', promptEn: 'This is the café ___ we met last week.', correctAnswer: 'where', explanationHe: 'מקום שבו נפגשנו → where.', errorCategory: 'rule_application', hintHe: 'מקום.' },
        { id: 'fq-rel-f3', type: 'error_correction', promptHe: 'תקנו:', promptEn: 'The movie who we saw was exciting.', correctAnswer: 'The movie which we saw was exciting.', acceptedAlternatives: ['The movie that we saw was exciting.', 'which', 'that'], explanationHe: 'סרט אינו אדם → which / that.', errorCategory: 'rule_application', hintHe: 'סרט = חפץ/יצירה.' },
        { id: 'fq-rel-f4', type: 'mcq', promptHe: 'בחרו משפט תקין:', promptEn: 'Choose the correct sentence:', options: ['The friend who I called him answered.', 'The friend who I called answered.', 'The friend which I called answered.', 'The friend where I called answered.'], correctAnswer: 'The friend who I called answered.', explanationHe: 'ללא him כפול.', errorCategory: 'rule_gap', hintHe: 'בלי כינוי מיותר.' },
        { id: 'fq-rel-f5', type: 'fill_blank', promptHe: 'השלימו:', promptEn: 'I need a dictionary ___ explains idioms clearly.', correctAnswer: 'that', acceptedAlternatives: ['which'], explanationHe: 'חפץ → that / which.', errorCategory: 'rule_application', hintHe: 'which / that.' },
      ],
      standard: [
        { id: 'fq-rel-s1', type: 'mcq', promptHe: 'בחרו:', promptEn: 'The author ___ novel we studied visited our school.', options: ['who', 'whose', 'which', 'that'], correctAnswer: 'whose', explanationHe: 'הרומן שלו/שלה → whose.', errorCategory: 'rule_application', hintHe: 'שייכות.' },
        { id: 'fq-rel-s2', type: 'mcq', promptHe: 'בחרו:', promptEn: 'This is the lab ___ won an innovation award.', options: ['where', 'that', 'whose', 'whom'], correctAnswer: 'that', explanationHe: 'יש פועל מיד אחרי הכינוי (won) → that / which.', errorCategory: 'rule_gap', hintHe: 'המעבדה היא הנושא של won.' },
        { id: 'fq-rel-s3', type: 'fill_blank', promptHe: 'השלימו:', promptEn: 'I remember the day ___ we finished the project.', correctAnswer: 'when', acceptedAlternatives: ['that'], explanationHe: 'זמן → when.', errorCategory: 'rule_gap', hintHe: 'יום = זמן.' },
        { id: 'fq-rel-s4', type: 'error_correction', promptHe: 'תקנו:', promptEn: 'The park where is near my house has free Wi-Fi.', correctAnswer: 'The park which is near my house has free Wi-Fi.', acceptedAlternatives: ['that'], explanationHe: 'לפני is צריך which / that ולא where.', errorCategory: 'rule_application', hintHe: 'where דורש נושא אחריו.' },
        { id: 'fq-rel-s5', type: 'transformation', promptHe: 'חברו למשפט אחד עם whose:', promptEn: 'I spoke to a student. Her project won a prize.', correctAnswer: 'I spoke to a student whose project won a prize.', explanationHe: 'whose מחליף את Her.', errorCategory: 'writing_mechanics', hintHe: 'whose project.' },
      ],
      advanced: [
        { id: 'fq-rel-a1', type: 'mcq', promptHe: 'בחרו:', promptEn: 'Tel Aviv, ___ never seems to sleep, is Israel’s cultural hub.', options: ['that', 'which', 'where', 'what'], correctAnswer: 'which', explanationHe: 'אחרי פסיק (Non-defining) + פועל never seems → which.', errorCategory: 'rule_application', hintHe: 'אסור that אחרי פסיק.' },
        { id: 'fq-rel-a2', type: 'error_correction', promptHe: 'תקנו:', promptEn: 'Dr. Farah, that oversees the English inspectorate, published guidelines.', correctAnswer: 'Dr. Farah, who oversees the English inspectorate, published guidelines.', acceptedAlternatives: ['who'], explanationHe: 'אדם + פסיקים → who.', errorCategory: 'rule_application', hintHe: 'who.' },
        { id: 'fq-rel-a3', type: 'mcq', promptHe: 'בחרו:', promptEn: 'She completed the task on time, ___ impressed the entire panel.', options: ['that', 'which', 'what', 'whose'], correctAnswer: 'which', explanationHe: ', which מתייחס למשפט הקודם כולו ("וזה מה שהרשים...").', errorCategory: 'rule_gap', hintHe: 'התייחסות לכל הרעיון הקודם.' },
        { id: 'fq-rel-a4', type: 'fill_blank', promptHe: 'השלימו (whose / in which):', promptEn: 'The environment ___ students practice matters greatly.', correctAnswer: 'in which', acceptedAlternatives: ['where'], explanationHe: 'משלב רשמי: in which (= where).', errorCategory: 'vocabulary_gap', hintHe: 'מילת יחס + which.' },
        { id: 'fq-rel-a5', type: 'short_answer', promptHe: 'כתבו משפט עם פסוקית לא-מגדירה (עם פסיקים):', promptEn: 'Write one sentence using a non-defining relative clause with commas.', correctAnswer: 'My school, which sits near the sea, offers robotics.', acceptedAlternatives: [', which ', ', who '], explanationHe: 'ודאו זוג פסיקים ושימוש ב-which/who (ללא that).', errorCategory: 'writing_mechanics', hintHe: 'Noun, which..., verb.' },
      ],
    },
    worksheets: {
      foundation: {
        titleHe: 'דף עבודה: Relative Clauses (who, which, where)',
        instructionsHe: 'השלימו ותקנו.',
        questions: [
          { id: 'ws-rel-f1', typeLabelHe: 'אדם', instructionHe: 'השלימו:', questionEn: '1. The girl ___ sits next to me is from Ashdod.', answerEn: 'who / that' },
          { id: 'ws-rel-f2', typeLabelHe: 'חפץ', instructionHe: 'השלימו:', questionEn: '2. Here is the file ___ you asked for.', answerEn: 'which / that' },
          { id: 'ws-rel-f3', typeLabelHe: 'מקום', instructionHe: 'השלימו:', questionEn: '3. That’s the room ___ we record podcasts.', answerEn: 'where' },
          { id: 'ws-rel-f4', typeLabelHe: 'תיקון', instructionHe: 'תקנו:', questionEn: '4. The book which I read it was short.', answerEn: 'The book which I read was short.' },
          { id: 'ws-rel-f5', typeLabelHe: 'חיבור', instructionHe: 'חברו משפטים:', questionEn: '5. I have a friend. He speaks four languages.', answerEn: 'I have a friend who speaks four languages.' },
        ],
      },
      standard: {
        titleHe: 'דף עבודה: whose ו-which מול where',
        instructionsHe: 'השלימו ושכתבו.',
        questions: [
          { id: 'ws-rel-s1', typeLabelHe: 'שייכות', instructionHe: 'השלימו:', questionEn: '1. A teacher ___ explanations are clear helps everyone.', answerEn: 'whose' },
          { id: 'ws-rel-s2', typeLabelHe: 'which/where', instructionHe: 'בחרו:', questionEn: '2. Eilat is a city (where / which) welcomes tourists.', answerEn: 'which' },
          { id: 'ws-rel-s3', typeLabelHe: 'which/where', instructionHe: 'בחרו:', questionEn: '3. Eilat is a city (where / which) tourists relax.', answerEn: 'where' },
          { id: 'ws-rel-s4', typeLabelHe: 'חיבור', instructionHe: 'חברו עם whose:', questionEn: '4. We met a student. Her essay won.', answerEn: 'We met a student whose essay won.' },
          { id: 'ws-rel-s5', typeLabelHe: 'כתיבה', instructionHe: 'כתבו משפט עם whose:', questionEn: '5. __________________________________________', answerEn: 'תשובה פתוחה.' },
        ],
      },
      advanced: {
        titleHe: 'דף עבודה מתקדם: Non-Defining Clauses',
        instructionsHe: 'תקנו ושלבו פסיקים.',
        questions: [
          { id: 'ws-rel-a1', typeLabelHe: 'פסיקים', instructionHe: 'תקנו:', questionEn: '1. English, that is a global language, opens doors.', answerEn: 'English, which is a global language, opens doors.' },
          { id: 'ws-rel-a2', typeLabelHe: 'רעיון שלם', instructionHe: 'השלימו:', questionEn: '2. She revised twice, ___ improved her grade.', answerEn: 'which' },
          { id: 'ws-rel-a3', typeLabelHe: 'משלב', instructionHe: 'השלימו מילת יחס:', questionEn: '3. The topic ___ we focused was sustainability.', answerEn: 'on which' },
          { id: 'ws-rel-a4', typeLabelHe: 'חיבור', instructionHe: 'חברו בפסוקית לא-מגדירה:', questionEn: '4. Haifa has a major port. It is home to the Technion.', answerEn: 'Haifa, which has a major port, is home to the Technion.' },
          { id: 'ws-rel-a5', typeLabelHe: 'חיבור', instructionHe: 'כתבו משפט דעה עם פסוקית לא-מגדירה:', questionEn: '5. __________________________________________', answerEn: 'תשובה פתוחה.' },
        ],
      },
    },
  },
  {
    id: 'unit-reading-inference-reference',
    titleHe: 'אסטרטגיות הבנת הנקרא – מילות אזכור (Reference) והסקת מסקנות',
    titleEn: 'Reading Strategies: Reference Words, Inference & Purpose',
    topicId: 'topic-reading-strategies',
    domain: 'reading',
    grades: [8, 9, 10, 11],
    estimatedMinutes: 14,
    cefrLevel: 'B1',
    bagrutTag: 'מיומנות ליבה ל-Module E & Module G',
    source: OFFICIAL_SOURCES.bagrut2025,
    learningObjectiveHe:
      'תוכלו לזהות בדיוק למה מתייחסות מילות אזכור (it, they, these, such a step), להבחין בין מידע מפורש להסקת מסקנות (Inference), ולזהות את מטרת הכותב.',
    canDoEn: 'I can resolve reference words in context, infer implicit meaning, and identify the writer’s purpose.',
    diagnosticQuestions: [
      { id: 'diag-rd-1', questionEn: '"The new app tracks reading speed. It also suggests simpler synonyms." What does "It" refer to?', options: ['reading speed', 'the new app', 'synonyms', 'the student'], correctIndex: 1, levelWeight: 'foundation' },
      { id: 'diag-rd-2', questionEn: '"Although the pilot was expensive, officials plan to expand it." What can we infer?', options: ['The pilot failed completely.', 'The officials saw strong positive results.', 'Money is no longer needed.', 'Students disliked it.'], correctIndex: 1, levelWeight: 'standard' },
      { id: 'diag-rd-3', questionEn: 'When an article presents both benefits and cautions without picking sides, the tone is:', options: ['sarcastic', 'objective / balanced', 'angry', 'humorous'], correctIndex: 1, levelWeight: 'advanced' },
    ],
    explanations: {
      foundation: {
        summaryHe: 'מילות אזכור (they, it, this, those) חוסכות חזרה על אותן מילים. כדי למצוא את התשובה — קוראים את המשפט שלפני ומוודאים התאמה ביחיד/רבים.',
        explanationEn: 'Reference words (it, they, this, those) point back to a noun or idea mentioned earlier. Always check singular vs. plural!',
        supportNotesHe: ['it / this → יחיד או רעיון שלם · they / these / those → רבים בלבד.'],
        examples: [
          { en: 'Electric buses are quieter. They also lower pollution.', he: 'אוטובוסים חשמליים שקטים יותר. הם (They = electric buses) גם מפחיתים זיהום.', highlight: 'They' },
        ],
        commonMistakes: [
          { wrong: 'לבחור מילה ביחיד כתשובה עבור "they".', right: 'להתאים רבים לרבים (students, buses) ויחיד ליחיד.', reasonHe: 'התאמה מספרית תמיד חושפת את התשובה המדויקת.' },
        ],
      },
      standard: {
        summaryHe: 'הסקת מסקנות (Inference) היא קריאה "בין השורות": הכותב אינו כותב במפורש את המסקנה, אך הרמזים בטקסט מוכיחים אותה.',
        explanationEn: 'Inferring means drawing a logical conclusion supported directly by clues in the text—not guessing from personal opinion.',
        supportNotesHe: ['שימו לב למילות ניגוד (however, yet, despite) — שם לרוב מסתתר המסר המרכזי!'],
        examples: [
          { en: '"Maya checked her watch three times during the speech." → Inference: Maya was waiting for the speech to end or was in a hurry.', he: 'מאיה הציצה בשעון שלוש פעמים → מסקנה: היא מיהרה או חיכתה שהנאום יסתיים.', highlight: 'checked her watch' },
        ],
        commonMistakes: [
          { wrong: 'להכניס ידע אישי שלא מופיע ברמזי הטקסט.', right: 'להוכיח כל מסקנה מציטוט או רמז מפורש בפסקה.', reasonHe: 'בבגרות תשובה נכונה נשענת רק על הטקסט.' },
        ],
      },
      advanced: {
        summaryHe: 'בטקסטים ברמת Module E/G נזהה מטרת כותב (to inform, to warn, to criticize, to compare) ומילות אזכור מורכבות המתייחסות לתהליך שלם ("Such measures...").',
        explanationEn: 'Identify writer purpose, tone, and complex conceptual references ("this shift", "such policies").',
        supportNotesHe: ['"Such policies" מתייחס לרוב למהלך או מדיניות שתוארו במשפט הקודם — נסחו את הרעיון המלא, לא רק מילה בודדת!'],
        examples: [
          { en: '"Replacing tests with portfolios takes time. Yet such an approach fosters deep reflection." ("such an approach" = replacing tests with portfolios)', he: 'זיהוי מושג שלם מאחורי ביטוי אזכור.', highlight: 'such an approach' },
        ],
        commonMistakes: [
          { wrong: 'להעתיק משפט שלם מהטקסט בתשובה פתוחה בלי לענות ממוקד.', right: 'לנסח את הרעיון בקצרה ובמדויק.', reasonHe: 'בשאלון E ו-G יש להימנע מהעתקה עיוורת (lifting).' },
        ],
      },
    },
    guidedPractice: {
      foundation: [
        { id: 'gp-rd-f1', type: 'short_answer', promptHe: 'למה מתייחסת המילה "They" בקטע: "Teenagers spend hours on phones. However, they often forget to rest their eyes."?', promptEn: 'What does "they" refer to?', correctAnswer: 'teenagers', acceptedAlternatives: ['teens'], explanationHe: 'they ברבים מתייחס לנושא המשפט הקודם: Teenagers.', errorCategory: 'reading_comprehension', hintHe: 'מי ברבים במשפט הראשון?' },
        { id: 'gp-rd-f2', type: 'mcq', promptHe: 'מהו הרעיון המרכזי של קטע קצר על שעות שינה, פעילות גופנית ושתיית מים?', promptEn: 'What is the main idea of a passage describing sleep, exercise, and hydration?', options: ['Why water bottles are expensive', 'Simple daily habits that support student health', 'How to run a marathon', 'Why teenagers hate mornings'], correctAnswer: 'Simple daily habits that support student health', explanationHe: 'הרעיון המרכזי כולל את שלושת המרכיבים יחד.', errorCategory: 'reading_comprehension', hintHe: 'חפשו כותרת שמכסה את כל הדוגמאות.' },
      ],
      standard: [
        { id: 'gp-rd-s1', type: 'mcq', promptHe: 'מה ניתן להסיק מהמשפט?', promptEn: '"Although the museum raised ticket prices, attendance actually doubled this year." What can we infer?', options: ['Visitors felt the museum was worth the higher price.', 'The museum lost money.', 'No one noticed the change.', 'Tickets became free.'], correctAnswer: 'Visitors felt the museum was worth the higher price.', explanationHe: 'למרות העלייה במחיר, הקהל הוכפל — סימן שהמבקרים ראו בכך ערך רב.', errorCategory: 'reading_comprehension', hintHe: 'שימו לב למילת הניגוד Although.' },
      ],
      advanced: [
        { id: 'gp-rd-a1', type: 'short_answer', promptHe: 'למה מתייחס הביטוי "This shift"? "Schools are moving away from rote memorization toward project-based learning. This shift demands stronger time-management skills."', promptEn: 'What does "This shift" refer to?', correctAnswer: 'moving away from rote memorization toward project-based learning', acceptedAlternatives: ['project-based learning', 'moving to project-based learning'], explanationHe: 'זהו אזכור לרעיון/מעבר שלם שתואר במשפט הקודם.', errorCategory: 'reading_comprehension', hintHe: 'סכמו את המעבר מהמשפט הראשון.' },
      ],
    },
    finalQuiz: {
      foundation: [
        { id: 'fq-rd-f1', type: 'mcq', promptHe: 'מה בודקים כשעושים Scanning?', promptEn: 'When you scan a text, what are you looking for?', options: ['Every single grammar rule', 'Specific details like names, numbers, or dates', 'A dictionary definition', 'The author’s childhood'], correctAnswer: 'Specific details like names, numbers, or dates', explanationHe: 'Scanning = סריקה מהירה לאיתור פרט ספציפי.', errorCategory: 'reading_comprehension', hintHe: 'סריקה מהירה.' },
        { id: 'fq-rd-f2', type: 'short_answer', promptHe: 'למה מתייחס "It": "Our town built a new bike lane. It connects the high school to the train station."', promptEn: 'What does "It" refer to?', correctAnswer: 'a new bike lane', acceptedAlternatives: ['the new bike lane', 'bike lane'], explanationHe: 'It מתייחס ל-a new bike lane.', errorCategory: 'reading_comprehension', hintHe: 'מה מחבר בין התיכון לרכבת?' },
        { id: 'fq-rd-f3', type: 'mcq', promptHe: 'הבחנה בין עובדה לדעה:', promptEn: 'Which statement is a FACT?', options: ['English is the most enjoyable subject.', 'The Bagrut Module E exam lasts 75 minutes.', 'Podcasts are always better than books.', 'Winter is depressing.'], correctAnswer: 'The Bagrut Module E exam lasts 75 minutes.', explanationHe: 'משך הבחינה הוא עובדה ניתנת לבדיקה.', errorCategory: 'reading_comprehension', hintHe: 'מה ניתן למדוד ולאמת?' },
        { id: 'fq-rd-f4', type: 'mcq', promptHe: 'מה משמעות המילה מהקשר: "The instructions were concise, using only three short lines."?', promptEn: 'What does "concise" mean here?', options: ['long and confusing', 'short and clear', 'written in French', 'hidden'], correctAnswer: 'short and clear', explanationHe: 'הרמז "only three short lines" מראה שמדובר בקצר ולעניין.', errorCategory: 'vocabulary_gap', hintHe: 'שלוש שורות קצרות.' },
        { id: 'fq-rd-f5', type: 'mcq', promptHe: 'למה מומלץ לקרוא את הכותרת ואת הפסקה הראשונה לפני הכל (Skimming)?', promptEn: 'Why do we skim a text first?', options: ['To memorize every word', 'To get the general idea and structure quickly', 'To count commas', 'To translate word by word'], correctAnswer: 'To get the general idea and structure quickly', explanationHe: 'Skimming נותן תמונה כללית לפני הצלילה לפרטים.', errorCategory: 'reading_comprehension', hintHe: 'רפרוף להבנה כללית.' },
      ],
      standard: [
        { id: 'fq-rd-s1', type: 'mcq', promptHe: 'הסקת מסקנות:', promptEn: '"Every seat in the hall was taken twenty minutes before the lecture began." We can infer that:', options: ['The speaker was late.', 'There was high interest in the lecture.', 'The hall was very small.', 'Tickets were too expensive.'], correctAnswer: 'There was high interest in the lecture.', explanationHe: 'האולם התמלא זמן רב מראש — עניין רב.', errorCategory: 'reading_comprehension', hintHe: 'למה שאולם יתמלא 20 דקות מוקדם?' },
        { id: 'fq-rd-s2', type: 'short_answer', promptHe: 'למה מתייחס "them": "Students often skip unfamiliar words, yet guessing them from context saves time."', promptEn: 'What does "them" refer to?', correctAnswer: 'unfamiliar words', acceptedAlternatives: ['words'], explanationHe: 'them (רבים) = unfamiliar words.', errorCategory: 'reading_comprehension', hintHe: 'שם עצם ברבים במשפט.' },
        { id: 'fq-rd-s3', type: 'mcq', promptHe: 'זיהוי מטרת הכותב:', promptEn: 'A guide listing "3 steps to avoid careless errors on exams" is written mainly to:', options: ['entertain with jokes', 'advise and help students improve', 'criticize teachers', 'sell stationery'], correctAnswer: 'advise and help students improve', explanationHe: 'מתן שלבים מעשיים נועד לייעץ ולסייע.', errorCategory: 'reading_comprehension', hintHe: 'מה מטרת מדריך מעשי?' },
        { id: 'fq-rd-s4', type: 'mcq', promptHe: 'הבנת ניגוד:', promptEn: 'If a paragraph starts with "While digital tools accelerate feedback...", what will probably follow?', options: ['A limitation or caution about digital tools', 'A recipe for breakfast', 'The history of paper', 'Nothing related'], correctAnswer: 'A limitation or caution about digital tools', explanationHe: 'While בפתיחה מאותת על ניגוד בהמשך המשפט.', errorCategory: 'reading_comprehension', hintHe: 'While = אמנם... אך...' },
        { id: 'fq-rd-s5', type: 'fill_blank', promptHe: 'מילה מהקשר ("reluctant"): "At first he was reluctant to speak, but after two warm-up questions he shared eagerly."', promptEn: 'Here, "reluctant" means ___ (hesitant / thrilled).', correctAnswer: 'hesitant', explanationHe: 'הניגוד עם "but ... shared eagerly" מראה שבהתחלה היסס.', errorCategory: 'vocabulary_gap', hintHe: 'ההפך מ-eagerly.' },
      ],
      advanced: [
        { id: 'fq-rd-a1', type: 'mcq', promptHe: 'בחרו סיכום מדויק:', promptEn: '"Critics warn that short clips weaken attention spans; however, educators note that brief, focused micro-lessons actually boost completion rates." Best summary:', options: ['Educators want to ban short clips.', 'While brief videos have risks, structured micro-lessons can improve persistence.', 'Attention spans are impossible to improve.', 'Short clips are identical to long lectures.'], correctAnswer: 'While brief videos have risks, structured micro-lessons can improve persistence.', explanationHe: 'כולל גם את ההסתייגות וגם את הטיעון הנגדי בצורה מאוזנת.', errorCategory: 'reading_comprehension', hintHe: 'חפשו את האיזון של שני הצדדים.' },
        { id: 'fq-rd-a2', type: 'short_answer', promptHe: 'למה מתייחס "this phenomenon": "Many teens check notifications even during silent study. Researchers link this phenomenon to fear of missing out."', promptEn: 'What does "this phenomenon" refer to?', correctAnswer: 'checking notifications even during silent study', acceptedAlternatives: ['teens checking notifications', 'checking notifications'], explanationHe: 'נוסח כתהליך/תופעה ולא רק מילה בודדת.', errorCategory: 'reading_comprehension', hintHe: 'הפעולה המתוארת במשפט הראשון.' },
        { id: 'fq-rd-a3', type: 'mcq', promptHe: 'זיהוי נימה (Tone):', promptEn: '"Without immediate investment in school labs, students will fall behind." The writer’s tone is:', options: ['indifferent', 'urgent / concerned', 'nostalgic', 'playful'], correctAnswer: 'urgent / concerned', explanationHe: 'הביטוי "Without immediate investment ... fall behind" משדר דחיפות ודאגה.', errorCategory: 'reading_comprehension', hintHe: 'שימו לב למילה immediate.' },
        { id: 'fq-rd-a4', type: 'mcq', promptHe: 'הימנעות מ-Lifting:', promptEn: 'Which answer best avoids copying whole irrelevant sentences?', options: ['Copy the whole 4-line paragraph.', 'Extract only the specific cause requested in clear, concise words.', 'Translate into Hebrew.', 'Write one unrelated word.'], correctAnswer: 'Extract only the specific cause requested in clear, concise words.', explanationHe: 'בשאלות פתוחות ב-5 יח״ל נדרשת תשובה ממוקדת.', errorCategory: 'reading_comprehension', hintHe: 'תמציתיות ודיוק.' },
        { id: 'fq-rd-a5', type: 'short_answer', promptHe: 'הסיקו מסקנה מהמשפט: "Out of 25 students who completed the diagnostic first, 23 finished the unit on time."', promptEn: 'State one reasonable conclusion supported by that sentence.', correctAnswer: 'Taking the diagnostic first helped most students finish the unit on time.', acceptedAlternatives: ['diagnostic', 'on time', 'most students'], explanationHe: '92% הצלחה בהשלמה בזמן מעידים על התאמה יעילה.', errorCategory: 'reading_comprehension', hintHe: 'קשרו בין האבחון לסיום בזמן.' },
      ],
    },
    worksheets: {
      foundation: {
        titleHe: 'דף עבודה: מילות אזכור ועובדה מול דעה',
        instructionsHe: 'אתרו את המילה שאליה מפנה האזכור.',
        questions: [
          { id: 'ws-rd-f1', typeLabelHe: 'אזכור', instructionHe: 'למה מתייחס "They"?', questionEn: '1. "Solar panels are popular in Israel. They turn sunlight into electricity."', answerEn: 'Solar panels' },
          { id: 'ws-rd-f2', typeLabelHe: 'אזכור', instructionHe: 'למה מתייחס "it"?', questionEn: '2. "Reading aloud takes courage, yet it improves fluency."', answerEn: 'Reading aloud' },
          { id: 'ws-rd-f3', typeLabelHe: 'עובדה/דעה', instructionHe: 'Fact or Opinion?', questionEn: '3. "Module E is worth 27% of the 5-point English grade."', answerEn: 'Fact' },
          { id: 'ws-rd-f4', typeLabelHe: 'הקשר', instructionHe: 'פרשו "essential":', questionEn: '4. "Water is essential for survival; without it, plants die."', answerEn: 'necessary / very important' },
          { id: 'ws-rd-f5', typeLabelHe: 'סיכום', instructionHe: 'כתבו במשפט אחד מהו Scanning:', questionEn: '5. __________________________________________', answerEn: 'חיפוש מהיר של פרטים ספציפיים כמו מספרים ושמות.' },
        ],
      },
      standard: {
        titleHe: 'דף עבודה: הסקת מסקנות ומטרת כותב',
        instructionsHe: 'ענו במילים ממוקדות.',
        questions: [
          { id: 'ws-rd-s1', typeLabelHe: 'הסקה', instructionHe: 'מה ניתן להסיק?', questionEn: '1. "Even after the bell rang, ten students stayed to debate the poem."', answerEn: 'The students were deeply engaged in the poem.' },
          { id: 'ws-rd-s2', typeLabelHe: 'אזכור', instructionHe: 'למה מתייחס "those"?', questionEn: '2. "Compare your new drafts with those from September."', answerEn: 'drafts' },
          { id: 'ws-rd-s3', typeLabelHe: 'ניגוד', instructionHe: 'מה תפקיד "Nevertheless"?', questionEn: '3. "The text is dense. Nevertheless, its structure is clear."', answerEn: 'מציג ניגוד / מעבר מקושי ליתרון.' },
          { id: 'ws-rd-s4', typeLabelHe: 'הקשר', instructionHe: 'פרשו "drawback":', questionEn: '4. "One drawback of studying late is morning fatigue."', answerEn: 'disadvantage / negative side' },
          { id: 'ws-rd-s5', typeLabelHe: 'יישום', instructionHe: 'כתבו דוגמה למשפט עם רמז להסקה:', questionEn: '5. __________________________________________', answerEn: 'תשובה פתוחה.' },
        ],
      },
      advanced: {
        titleHe: 'דף עבודה מתקדם: אזכורים מורכבים ונימה (Module E/G)',
        instructionsHe: 'נתחו ותמצתו בדיוק.',
        questions: [
          { id: 'ws-rd-a1', typeLabelHe: 'אזכור רעיוני', instructionHe: 'למה מתייחס "This trend"?', questionEn: '1. "More teens now listen to audiobooks while commuting. This trend boosts exposure to English."', answerEn: 'teens listening to audiobooks while commuting' },
          { id: 'ws-rd-a2', typeLabelHe: 'נימה', instructionHe: 'מהי נימת הכותב?', questionEn: '2. "Unless we rethink testing, creativity will shrink."', answerEn: 'Concerned / warning' },
          { id: 'ws-rd-a3', typeLabelHe: 'הבחנה', instructionHe: 'איזה חלק הוא הסתייגות?', questionEn: '3. "While AI speeds drafting, human editing remains crucial."', answerEn: 'While AI speeds drafting' },
          { id: 'ws-rd-a4', typeLabelHe: 'שכתוב תמציתי', instructionHe: 'תמצתו ל-8 מילים:', questionEn: '4. "Students who organize notes before exams perform significantly better."', answerEn: 'Organized study notes lead to stronger exam performance.' },
          { id: 'ws-rd-a5', typeLabelHe: 'ניתוח', instructionHe: 'מדוע חשוב לזהות מילות קישור לפני תשובה?', questionEn: '5. __________________________________________', answerEn: 'כי הן מסמנות סיבה, ניגוד, תוצאה או הסתייגות.' },
        ],
      },
    },
  },
];
