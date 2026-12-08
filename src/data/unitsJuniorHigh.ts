import type { MicroLearningUnit } from '../types/curriculum';
import { OFFICIAL_SOURCES } from './curriculumMap';

export const JUNIOR_HIGH_UNITS: MicroLearningUnit[] = [
  {
    id: 'unit-present-simple-affirmative',
    titleHe: 'Present Simple – משפטים חיוביים והתאמת פועל',
    titleEn: 'Present Simple – Affirmative & Subject-Verb Agreement',
    topicId: 'topic-present-tenses',
    domain: 'grammar',
    grades: [7, 8],
    estimatedMinutes: 12,
    cefrLevel: 'A2',
    source: OFFICIAL_SOURCES.juniorHigh,
    learningObjectiveHe:
      'בסיום היחידה תוכלו לתאר שגרה יומיומית ועובדות כלליות במשפטים חיוביים, ולבחור נכון מתי מוסיפים -s/-es/-ies לפועל.',
    canDoEn: 'I can describe daily habits and general facts accurately in affirmative Present Simple sentences.',
    diagnosticQuestions: [
      {
        id: 'diag-ps-1',
        questionEn: 'My sister ___ to school by bus every morning.',
        options: ['go', 'goes', 'going', 'is go'],
        correctIndex: 1,
        levelWeight: 'foundation',
      },
      {
        id: 'diag-ps-2',
        questionEn: 'The library ___ at 08:00, and students ___ quietly there.',
        options: ['open / studies', 'opens / study', 'opens / studies', 'open / study'],
        correctIndex: 1,
        levelWeight: 'standard',
      },
      {
        id: 'diag-ps-3',
        questionEn: 'Everyone in our English group ___ that regular practice ___ confidence.',
        options: ['know / build', 'knows / builds', 'know / builds', 'knows / build'],
        correctIndex: 1,
        levelWeight: 'advanced',
      },
    ],
    explanations: {
      foundation: {
        summaryHe: 'משתמשים ב-Present Simple לתיאור שגרה והרגלים. עם He / She / It מוסיפים -s או -es לפועל.',
        explanationEn: 'Use the base verb with I, you, we, they. Add -s (or -es) with he, she, it.',
        supportNotesHe: [
          'עם מילים כמו every day, usually, always נשתמש ב-Present Simple.',
          'פעלים המסתיימים ב-s, sh, ch, x, o מקבלים -es (למשל: goes, watches).',
        ],
        table: {
          headers: ['כינוי גוף', 'פועל', 'דוגמה'],
          rows: [
            ['I / You / We / They', 'V1 (בסיס)', 'They play soccer every Tuesday.'],
            ['He / She / It', 'V1 + s / es', 'She plays soccer every Tuesday.'],
          ],
        },
        wordBank: ['usually', 'every day', 'plays', 'goes', 'studies', 'watches'],
        examples: [
          { en: 'I walk to school every morning.', he: 'אני הולך לבית הספר כל בוקר.', highlight: 'walk' },
          { en: 'Maya studies English on Sundays.', he: 'מאיה לומדת אנגלית בימי ראשון.', highlight: 'studies' },
        ],
        commonMistakes: [
          { wrong: 'She is go to school at 8:00.', right: 'She goes to school at 8:00.', reasonHe: 'לא מוסיפים is לפני פועל רגיל ב-Present Simple.' },
          { wrong: 'Dan play basketball.', right: 'Dan plays basketball.', reasonHe: 'Dan הוא גוף שלישי יחיד (He), ולכן הפועל מקבל -s.' },
        ],
      },
      standard: {
        summaryHe: 'Present Simple מתאר הרגלים, עובדות ולוחות זמנים קבועים. שימו לב לכללי האיות (-ies) ולכינויים כמו everyone.',
        explanationEn: 'Present Simple expresses routines, permanent truths, and schedules. Watch -y → -ies spelling and singular indefinite pronouns.',
        supportNotesHe: [
          'עיצור + y הופכת ל-ies (try → tries), אך אות ניקוד + y נשארת רגילה (play → plays).',
          'מילים כמו everyone, someone, nobody נחשבות יחיד ומקבלות +s.',
        ],
        table: {
          headers: ['כלל איות', 'בסיס', 'גוף שלישי יחיד'],
          rows: [
            ['רגיל', 'work / read', 'works / reads'],
            ['s, sh, ch, x, o', 'fix / go / watch', 'fixes / goes / watches'],
            ['עיצור + y', 'study / carry', 'studies / carries'],
          ],
        },
        examples: [
          { en: 'The train leaves Haifa at 07:15.', he: 'הרכבת יוצאת מחיפה ב-07:15.', highlight: 'leaves' },
          { en: 'Everyone enjoys group projects.', he: 'כולם נהנים מפרויקטים קבוצתיים.', highlight: 'enjoys' },
        ],
        commonMistakes: [
          { wrong: 'He studys before the test.', right: 'He studies before the test.', reasonHe: 'לפני y יש עיצור (d), ולכן ה-y הופכת ל-ies.' },
        ],
      },
      advanced: {
        summaryHe: 'ברמה המתקדמת נתמקד בהתאמת נושא-פועל במשפטים עם ראש נושא מורחק ובפעלי מצב (Stative Verbs).',
        explanationEn: 'Identify the head noun of complex subject phrases and keep stative verbs in simple aspect.',
        supportNotesHe: [
          'במשפט "A list of rules helps students", הנושא הוא A list (יחיד) ולא rules.',
          'פעלי מצב (believe, consist of, belong, depend on) מופיעים לרוב ב-Present Simple.',
        ],
        examples: [
          { en: 'The quality of these podcasts improves every semester.', he: 'איכות הפודקאסטים האלה משתפרת בכל סמסטר.', highlight: 'improves' },
        ],
        commonMistakes: [
          { wrong: 'The students in the robotics team works hard.', right: 'The students in the robotics team work hard.', reasonHe: 'ראש הנושא הוא The students (רבים), ולא team.' },
        ],
      },
    },
    guidedPractice: {
      foundation: [
        { id: 'gp-ps-f1', type: 'mcq', promptHe: 'בחרו את הצורה הנכונה:', promptEn: 'My brother ___ his homework after lunch.', options: ['do', 'does', 'doing', 'is do'], correctAnswer: 'does', explanationHe: 'My brother = He → does.', errorCategory: 'rule_application', hintHe: 'בדקו יחיד מול רבים.' },
        { id: 'gp-ps-f2', type: 'fill_blank', promptHe: 'השלימו (watch):', promptEn: 'Tom ___ (watch) the news every evening.', correctAnswer: 'watches', explanationHe: 'סיומת ch עם יחיד מקבלת -es.', errorCategory: 'rule_application', hintHe: 'סיומת ch.' },
        { id: 'gp-ps-f3', type: 'error_correction', promptHe: 'תקנו את הפועל השגוי:', promptEn: 'Noa is like reading comic books.', correctAnswer: 'Noa likes reading comic books.', acceptedAlternatives: ['likes'], explanationHe: 'ב-Present Simple לא שמים is לפני like; מוסיפים s → likes.', errorCategory: 'rule_gap', hintHe: 'הסירו את is.' },
        { id: 'gp-ps-f4', type: 'word_order', promptHe: 'סדרו למשפט תקין:', promptEn: 'Arrange the words:', wordBank: ['every day.', 'English', 'practices', 'Yael'], correctAnswer: 'Yael practices English every day.', explanationHe: 'נושא + פועל + מושא + זמן.', errorCategory: 'writing_mechanics', hintHe: 'מתחילים ב-Yael.' },
      ],
      standard: [
        { id: 'gp-ps-s1', type: 'fill_blank', promptHe: 'השלימו (try):', promptEn: 'Our coach always ___ (try) to encourage players.', correctAnswer: 'tries', explanationHe: 'עיצור r + y → ies.', errorCategory: 'rule_application', hintHe: 'מה קורה ל-y אחרי עיצור?' },
        { id: 'gp-ps-s2', type: 'error_correction', promptHe: 'תקנו:', promptEn: 'Everyone in our class know the password.', correctAnswer: 'Everyone in our class knows the password.', acceptedAlternatives: ['knows'], explanationHe: 'Everyone הוא גוף שלישי יחיד → knows.', errorCategory: 'rule_gap', hintHe: 'Everyone = יחיד.' },
        {
          id: 'gp-ps-s3',
          type: 'matching',
          promptHe: 'התאימו בין הנושא להמשך הנכון:',
          promptEn: 'Match each subject to the accurate predicate:',
          pairs: [
            { left: 'The English club', right: 'meets every Wednesday.' },
            { left: 'Both of my cousins', right: 'live near Beer Sheva.' },
            { left: 'Nobody in the room', right: 'knows the answer yet.' },
          ],
          correctAnswer: 'matched',
          explanationHe: 'club ו-nobody הם יחיד; both of my cousins הם רבים.',
          errorCategory: 'rule_application',
          hintHe: 'יחיד מול רבים.',
        },
      ],
      advanced: [
        { id: 'gp-ps-a1', type: 'fill_blank', promptHe: 'השלימו (require):', promptEn: 'A series of short quizzes ___ (require) less time than one exam.', correctAnswer: 'requires', explanationHe: 'הנושא הוא A series (יחיד) → requires.', errorCategory: 'rule_application', hintHe: 'מה ראש הנושא?' },
        { id: 'gp-ps-a2', type: 'transformation', promptHe: 'שכתבו כך שיתחיל ב-Every student:', promptEn: 'All students in the program receive weekly tips.', correctAnswer: 'Every student in the program receives weekly tips.', explanationHe: 'Every student (יחיד) דורש receives.', errorCategory: 'rule_application', hintHe: 'שנו לרבים→יחיד.' },
      ],
    },
    finalQuiz: {
      foundation: [
        { id: 'fq-ps-f1', type: 'mcq', promptHe: 'בחרו את המשפט הנכון:', promptEn: 'Which sentence is correct?', options: ['Amit play guitar.', 'Amit is play guitar.', 'Amit plays guitar.', 'Amit playing guitar.'], correctAnswer: 'Amit plays guitar.', explanationHe: 'Amit (יחיד) מקבל -s ללא is.', errorCategory: 'rule_application', hintHe: 'מועדון ה-S.' },
        { id: 'fq-ps-f2', type: 'fill_blank', promptHe: 'השלימו (go):', promptEn: 'My sister ___ (go) to dance class twice a week.', correctAnswer: 'goes', explanationHe: 'go + es = goes.', errorCategory: 'rule_application', hintHe: 'סיום o.' },
        { id: 'fq-ps-f3', type: 'mcq', promptHe: 'בחרו:', promptEn: 'We usually ___ breakfast together.', options: ['has', 'have', 'having', 'are have'], correctAnswer: 'have', explanationHe: 'עם We הפועל נשאר have.', errorCategory: 'rule_application', hintHe: 'We = רבים.' },
        { id: 'fq-ps-f4', type: 'error_correction', promptHe: 'תקנו:', promptEn: 'The baby crys when she is hungry.', correctAnswer: 'The baby cries when she is hungry.', acceptedAlternatives: ['cries'], explanationHe: 'r + y → ies.', errorCategory: 'writing_mechanics', hintHe: 'איות y.' },
        { id: 'fq-ps-f5', type: 'fill_blank', promptHe: 'השלימו (wash):', promptEn: 'Dad always ___ (wash) the dishes.', correctAnswer: 'washes', explanationHe: 'סיום sh → -es.', errorCategory: 'rule_application', hintHe: 'סיום sh.' },
      ],
      standard: [
        { id: 'fq-ps-s1', type: 'mcq', promptHe: 'בחרו:', promptEn: 'Nobody in my class ___ to miss the trip.', options: ['want', 'wants', 'are wanting', 'wanting'], correctAnswer: 'wants', explanationHe: 'Nobody נחשב יחיד.', errorCategory: 'rule_gap', hintHe: 'Nobody = יחיד.' },
        { id: 'fq-ps-s2', type: 'fill_blank', promptHe: 'השלימו (fix):', promptEn: 'The technician ___ (fix) tablets every Thursday.', correctAnswer: 'fixes', explanationHe: 'סיום x → -es.', errorCategory: 'rule_application', hintHe: 'סיום x.' },
        { id: 'fq-ps-s3', type: 'error_correction', promptHe: 'תקנו:', promptEn: 'My friends and I enjoys music.', correctAnswer: 'My friends and I enjoy music.', acceptedAlternatives: ['enjoy'], explanationHe: 'My friends and I = We (רבים).', errorCategory: 'rule_application', hintHe: 'רבים.' },
        { id: 'fq-ps-s4', type: 'mcq', promptHe: 'לוח זמנים קבוע:', promptEn: 'The museum ___ at 09:00 tomorrow.', options: ['open', 'opens', 'opening', 'is open to'], correctAnswer: 'opens', explanationHe: 'לוח זמנים קבוע → Present Simple.', errorCategory: 'rule_gap', hintHe: 'יחיד.' },
        { id: 'fq-ps-s5', type: 'fill_blank', promptHe: 'השלימו (carry):', promptEn: 'She ___ (carry) a notebook everywhere.', correctAnswer: 'carries', explanationHe: 'r + y → ies.', errorCategory: 'writing_mechanics', hintHe: 'איות y.' },
      ],
      advanced: [
        { id: 'fq-ps-a1', type: 'mcq', promptHe: 'בחרו:', promptEn: 'The main advantage of these exercises ___ clearer syntax.', options: ['include', 'includes', 'are including', 'including'], correctAnswer: 'includes', explanationHe: 'ראש הנושא: The main advantage (יחיד).', errorCategory: 'rule_application', hintHe: 'בדקו את ראש הנושא.' },
        { id: 'fq-ps-a2', type: 'error_correction', promptHe: 'תקנו:', promptEn: 'This folder is containing all our Band II lists.', correctAnswer: 'This folder contains all our Band II lists.', acceptedAlternatives: ['contains'], explanationHe: 'contain הוא פועל מצב.', errorCategory: 'rule_gap', hintHe: 'Stative verb.' },
        { id: 'fq-ps-a3', type: 'fill_blank', promptHe: 'השלימו (consist):', promptEn: 'The exam ___ (consist) of two sections.', correctAnswer: 'consists', explanationHe: 'The exam (יחיד) → consists.', errorCategory: 'rule_application', hintHe: 'יחיד.' },
        { id: 'fq-ps-a4', type: 'mcq', promptHe: 'בחרו את המשפט המדויק:', promptEn: 'Choose the accurate sentence:', options: ['Each of the articles contain examples.', 'The price of books varies online.', 'Physics are interesting.', 'Neither team want to lose.'], correctAnswer: 'The price of books varies online.', explanationHe: 'The price (יחיד) → varies.', errorCategory: 'rule_application', hintHe: 'יחיד מול רבים.' },
        { id: 'fq-ps-a5', type: 'short_answer', promptHe: 'כתבו משפט אחד ב-Present Simple על הרגל למידה:', promptEn: 'Write one Present Simple sentence about a study habit.', correctAnswer: 'I usually review new words every evening.', acceptedAlternatives: ['usually', 'every', 'always', 'often'], explanationHe: 'ודאו התאמת פועל וביטוי זמן.', errorCategory: 'writing_mechanics', hintHe: 'השתמשו ב-usually / every day.' },
      ],
    },
    worksheets: {
      foundation: {
        titleHe: 'דף עבודה: Present Simple – משפטים חיוביים',
        instructionsHe: 'השלימו את הפעלים בסוגריים ותקנו את הטעות.',
        questions: [
          { id: 'ws-ps-f1', typeLabelHe: 'השלמה', instructionHe: 'הטו:', questionEn: '1. Gal ___ (play) tennis every Sunday.', answerEn: 'plays' },
          { id: 'ws-ps-f2', typeLabelHe: 'סיומת -es', instructionHe: 'הטו:', questionEn: '2. My mom ___ (go) to work by train.', answerEn: 'goes' },
          { id: 'ws-ps-f3', typeLabelHe: 'רבים', instructionHe: 'השלימו:', questionEn: '3. We ___ (study) English three times a week.', answerEn: 'study' },
          { id: 'ws-ps-f4', typeLabelHe: 'תיקון', instructionHe: 'תקנו:', questionEn: '4. Dana is watch movies on Fridays.', answerEn: 'Dana watches movies on Fridays.' },
          { id: 'ws-ps-f5', typeLabelHe: 'כתיבה', instructionHe: 'השלימו משפט אישי:', questionEn: '5. Every morning, I ___________________________.', answerEn: 'תשובה פתוחה תקינה.' },
        ],
      },
      standard: {
        titleHe: 'דף עבודה: Present Simple ואיות (-es / -ies)',
        instructionsHe: 'השלימו מתוך הבנה דקדוקית.',
        questions: [
          { id: 'ws-ps-s1', typeLabelHe: 'מחסן מילים', instructionHe: 'השלימו:', wordBank: ['teaches', 'fixes', 'carries'], questionEn: '1. Mr. Cohen ___ biology, and his assistant ___ the equipment.', answerEn: 'teaches / fixes' },
          { id: 'ws-ps-s2', typeLabelHe: 'יחיד/רבים', instructionHe: 'בחרו:', questionEn: '2. Everyone in our grade (know / knows) the rules.', answerEn: 'knows' },
          { id: 'ws-ps-s3', typeLabelHe: 'איות', instructionHe: 'הטו:', questionEn: '3. Lior always ___ (try) to read one article a week.', answerEn: 'tries' },
          { id: 'ws-ps-s4', typeLabelHe: 'תיקון', instructionHe: 'תקנו:', questionEn: '4. Both my brother and my sister goes to scouts.', answerEn: 'Both my brother and my sister go to scouts.' },
          { id: 'ws-ps-s5', typeLabelHe: 'כתיבה', instructionHe: 'כתבו 2 משפטים על שגרת הכיתה:', questionEn: '5. __________________________________________', answerEn: 'תשובה פתוחה.' },
        ],
      },
      advanced: {
        titleHe: 'דף עבודה מתקדם: התאמת נושא-פועל',
        instructionsHe: 'אתרו את ראש הנושא ותקנו פעלי מצב.',
        questions: [
          { id: 'ws-ps-a1', typeLabelHe: 'ניתוח נושא', instructionHe: 'השלימו:', questionEn: '1. The purpose of these exercises ___ (be) to build speed.', answerEn: 'is' },
          { id: 'ws-ps-a2', typeLabelHe: 'פועל מצב', instructionHe: 'תקנו:', questionEn: '2. This folder is containing Band II lists.', answerEn: 'This folder contains Band II lists.' },
          { id: 'ws-ps-a3', typeLabelHe: 'כמתים', instructionHe: 'בחרו:', questionEn: '3. Each of the participants (receive / receives) feedback.', answerEn: 'receives' },
          { id: 'ws-ps-a4', typeLabelHe: 'המרה', instructionHe: 'שכתבו ל-Every teacher:', questionEn: '4. All teachers encourage independent reading.', answerEn: 'Every teacher encourages independent reading.' },
          { id: 'ws-ps-a5', typeLabelHe: 'הפקה', instructionHe: 'כתבו משפט עם The quality of...:', questionEn: '5. __________________________________________', answerEn: 'תשובה פתוחה.' },
        ],
      },
    },
  },
  {
    id: 'unit-past-simple-irregular',
    titleHe: 'Past Simple – פעלים רגילים ויוצאי דופן, שלילה ושאלה',
    titleEn: 'Past Simple – Regular, Irregular, Negatives & Questions',
    topicId: 'topic-past-tenses',
    domain: 'grammar',
    grades: [7, 8, 9],
    estimatedMinutes: 14,
    cefrLevel: 'A2',
    source: OFFICIAL_SOURCES.juniorHigh,
    learningObjectiveHe:
      'תוכלו לספר על אירועים בעבר עם פעלים יוצאי דופן שכיחים, ולנסח שלילה ושאלות עם did מבלי להשאיר V2 פעמיים.',
    canDoEn: 'I can narrate past events and form negative sentences and questions accurately in Past Simple.',
    diagnosticQuestions: [
      { id: 'diag-past-1', questionEn: 'Yesterday we ___ a great movie at school.', options: ['see', 'saw', 'seed', 'did saw'], correctIndex: 1, levelWeight: 'foundation' },
      { id: 'diag-past-2', questionEn: 'Why ___ you ___ early last Tuesday?', options: ['did / left', 'were / leave', 'did / leave', 'did / leaving'], correctIndex: 2, levelWeight: 'standard' },
      { id: 'diag-past-3', questionEn: 'While I ___ home, I realized I ___ my keys.', options: ['walked / leave', 'was walking / left', 'was walking / was leaving', 'walk / left'], correctIndex: 1, levelWeight: 'advanced' },
    ],
    explanations: {
      foundation: {
        summaryHe: 'ב-Past Simple פעלים רגילים מקבלים -ed, ויוצאי דופן משנים צורה (go → went). בשלילה ובשאלה עם did הפועל חוזר לבסיס (V1)!',
        explanationEn: 'Regular verbs take -ed. Irregular verbs change form (V2). After did / didn’t, always return to the base verb (V1).',
        supportNotesHe: [
          'אחרי didn’t או Did הפועל חוזר לצורת בסיס: didn’t go (ולא didn’t went).',
          'לפועל be בעבר משתמשים ב-was / were (ולא ב-did).',
        ],
        table: {
          headers: ['צורה', 'נוסחה', 'דוגמה'],
          rows: [
            ['חיוב יוצא דופן', 'Subject + V2', 'He bought new shoes yesterday.'],
            ['שלילה', 'Subject + didn’t + V1', 'He didn’t buy a jacket.'],
            ['שאלה', 'Did + Subject + V1?', 'Did you see the game?'],
          ],
        },
        wordBank: ['went', 'saw', 'bought', 'wrote', 'took', 'found', 'spoke'],
        examples: [
          { en: 'We went to Jerusalem last Friday.', he: 'נסענו לירושלים ביום שישי שעבר.', highlight: 'went' },
          { en: 'Did she finish her project on time?', he: 'האם היא סיימה את הפרויקט בזמן?', highlight: 'Did ... finish' },
        ],
        commonMistakes: [
          { wrong: 'I didn’t went to the mall.', right: 'I didn’t go to the mall.', reasonHe: 'אחרי didn’t חוזרים לפועל בסיס (go).' },
          { wrong: 'Did you was at home?', right: 'Were you at home?', reasonHe: 'ל-was/were לא מוסיפים did.' },
        ],
      },
      standard: {
        summaryHe: 'נשלב בין Past Simple (אירוע קצר) ל-Past Progressive (פעולה מתמשכת ברקע עם while / when).',
        explanationEn: 'Combine Past Simple for completed events with Past Progressive (was/were + V-ing) for background actions.',
        supportNotesHe: [
          'While + Past Progressive (רקע מתמשך), When + Past Simple (קטיעה קצרה).',
        ],
        examples: [
          { en: 'While Tamar was reading, her brother cooked dinner.', he: 'בזמן שתמר קראה, אחיה הכין ארוחת ערב.', highlight: 'was reading' },
        ],
        commonMistakes: [
          { wrong: 'She taked a photo.', right: 'She took a photo.', reasonHe: 'take הוא יוצא דופן → took.' },
        ],
      },
      advanced: {
        summaryHe: 'נדייק בהבדלים בין פעלים מבלבלים (feel→felt מול fall→fell) ובשאלות עקיפות בעבר.',
        explanationEn: 'Watch easily confused irregulars (feel/felt vs fall/fell) and embedded past questions without "did".',
        supportNotesHe: [
          'בשאלה עקיפה (Do you know where she went?) לא מוסיפים did.',
        ],
        examples: [
          { en: 'Do you remember who wrote this story?', he: 'האם אתם זוכרים מי כתב את הסיפור הזה?', highlight: 'wrote' },
        ],
        commonMistakes: [
          { wrong: 'I asked him where did he put the book.', right: 'I asked him where he put the book.', reasonHe: 'שאלה עקיפה אינה משתמשת ב-did.' },
        ],
      },
    },
    guidedPractice: {
      foundation: [
        { id: 'gp-past-f1', type: 'fill_blank', promptHe: 'השלימו (buy):', promptEn: 'Yesterday Ori ___ (buy) a dictionary.', correctAnswer: 'bought', explanationHe: 'buy → bought.', errorCategory: 'rule_gap', hintHe: 'מתחיל ב-b.' },
        { id: 'gp-past-f2', type: 'error_correction', promptHe: 'תקנו:', promptEn: 'We didn’t saw our teacher.', correctAnswer: 'We didn’t see our teacher.', acceptedAlternatives: ['see', "didn't see"], explanationHe: 'אחרי didn’t חוזרים ל-see.', errorCategory: 'rule_application', hintHe: 'V1 אחרי didn’t.' },
        { id: 'gp-past-f3', type: 'word_order', promptHe: 'סדרו לשאלה:', promptEn: 'Order the words:', wordBank: ['yesterday?', 'you', 'Did', 'call', 'Noam'], correctAnswer: 'Did you call Noam yesterday?', explanationHe: 'Did + נושא + V1.', errorCategory: 'writing_mechanics', hintHe: 'מתחילים ב-Did.' },
      ],
      standard: [
        { id: 'gp-past-s1', type: 'mcq', promptHe: 'בחרו:', promptEn: 'While we ___ for the bus, it ___ to rain.', options: ['waited / started', 'were waiting / started', 'were waiting / was starting', 'wait / started'], correctAnswer: 'were waiting / started', explanationHe: 'המתנה מתמשכת שנקטעה בגשם.', errorCategory: 'rule_application', hintHe: 'פעולת רקע מול קטיעה.' },
        { id: 'gp-past-s2', type: 'transformation', promptHe: 'נסחו שאלה עם Where:', promptEn: 'They found the dog near the park.', correctAnswer: 'Where did they find the dog?', explanationHe: 'Where + did + they + find.', errorCategory: 'rule_application', hintHe: 'V1 אחרי did.' },
      ],
      advanced: [
        { id: 'gp-past-a1', type: 'error_correction', promptHe: 'תקנו שתי טעויות:', promptEn: 'I felt down on the stairs and didn’t knew what to do.', correctAnswer: 'I fell down on the stairs and didn’t know what to do.', explanationHe: 'נפלתי = fell; אחרי didn’t → know.', errorCategory: 'vocabulary_gap', hintHe: 'fall vs feel.' },
        { id: 'gp-past-a2', type: 'fill_blank', promptHe: 'השלימו שאלה עקיפה (cancel):', promptEn: 'Could you tell me why the principal ___ (cancel) the meeting?', correctAnswer: 'canceled', acceptedAlternatives: ['cancelled'], explanationHe: 'ללא did בשאלה עקיפה.', errorCategory: 'rule_application', hintHe: 'V2 רגיל.' },
      ],
    },
    finalQuiz: {
      foundation: [
        { id: 'fq-past-f1', type: 'mcq', promptHe: 'בחרו:', promptEn: 'Choose the correct sentence:', options: ['She didn’t went to Eilat.', 'She didn’t go to Eilat.', 'She not went to Eilat.', 'She wasn’t go to Eilat.'], correctAnswer: 'She didn’t go to Eilat.', explanationHe: 'didn’t + V1.', errorCategory: 'rule_application', hintHe: 'בסיס אחרי didn’t.' },
        { id: 'fq-past-f2', type: 'fill_blank', promptHe: 'השלימו (write):', promptEn: 'He ___ (write) three emails.', correctAnswer: 'wrote', explanationHe: 'write → wrote.', errorCategory: 'rule_gap', hintHe: 'יוצא דופן.' },
        { id: 'fq-past-f3', type: 'fill_blank', promptHe: 'השלימו (be):', promptEn: 'They ___ (be) excited after the match.', correctAnswer: 'were', explanationHe: 'They → were.', errorCategory: 'rule_application', hintHe: 'was/were.' },
        { id: 'fq-past-f4', type: 'mcq', promptHe: 'בחרו שאלה תקינה:', promptEn: 'Which question is correct?', options: ['Did you watched it?', 'Were you watch it?', 'Did you watch it?', 'Watched you it?'], correctAnswer: 'Did you watch it?', explanationHe: 'Did + subject + V1.', errorCategory: 'rule_application', hintHe: 'בלי -ed עם did.' },
        { id: 'fq-past-f5', type: 'error_correction', promptHe: 'תקנו:', promptEn: 'Yesterday I gived my friend a pen.', correctAnswer: 'Yesterday I gave my friend a pen.', acceptedAlternatives: ['gave'], explanationHe: 'give → gave.', errorCategory: 'rule_gap', hintHe: 'יוצא דופן.' },
      ],
      standard: [
        { id: 'fq-past-s1', type: 'mcq', promptHe: 'בחרו:', promptEn: 'When the teacher entered, the students ___ quietly.', options: ['worked', 'were working', 'are working', 'did working'], correctAnswer: 'were working', explanationHe: 'פעולה מתמשכת בזמן הכניסה.', errorCategory: 'rule_application', hintHe: 'פעולת רקע.' },
        { id: 'fq-past-s2', type: 'fill_blank', promptHe: 'השלימו (teach):', promptEn: 'Our guide ___ (teach) us useful phrases.', correctAnswer: 'taught', explanationHe: 'teach → taught.', errorCategory: 'rule_gap', hintHe: 'עבר של teach.' },
        { id: 'fq-past-s3', type: 'error_correction', promptHe: 'תקנו:', promptEn: 'Why you didn’t bring headphones?', correctAnswer: 'Why didn’t you bring headphones?', explanationHe: 'didn’t קודם ל-you בשאלה.', errorCategory: 'writing_mechanics', hintHe: 'סדר שאלה.' },
        { id: 'fq-past-s4', type: 'fill_blank', promptHe: 'השלימו (choose):', promptEn: 'Maya ___ (choose) the harder level.', correctAnswer: 'chose', explanationHe: 'choose → chose.', errorCategory: 'writing_mechanics', hintHe: 'עם o אחת.' },
        { id: 'fq-past-s5', type: 'mcq', promptHe: 'בחרו:', promptEn: 'Where ___ you born?', options: ['did', 'was', 'were', 'are'], correctAnswer: 'were', explanationHe: 'was/were born.', errorCategory: 'rule_gap', hintHe: 'you + were.' },
      ],
      advanced: [
        { id: 'fq-past-a1', type: 'mcq', promptHe: 'בחרו את המשפט התקין:', promptEn: 'Which sentence is completely accurate?', options: ['She asked why did I leave.', 'I laid on the bed.', 'The speaker spoke clearly and held attention.', 'Nobody didn’t notice it.'], correctAnswer: 'The speaker spoke clearly and held attention.', explanationHe: 'speak→spoke, hold→held.', errorCategory: 'rule_application', hintHe: 'ללא שלילה כפולה.' },
        { id: 'fq-past-a2', type: 'fill_blank', promptHe: 'השלימו (bring):', promptEn: 'The news ___ (bring) relief to everyone.', correctAnswer: 'brought', explanationHe: 'bring → brought.', errorCategory: 'rule_gap', hintHe: 'יוצא דופן.' },
        { id: 'fq-past-a3', type: 'error_correction', promptHe: 'תקנו:', promptEn: 'Did the committee knew about it?', correctAnswer: 'Did the committee know about it?', acceptedAlternatives: ['know'], explanationHe: 'אחרי Did → V1.', errorCategory: 'rule_application', hintHe: 'know.' },
        { id: 'fq-past-a4', type: 'mcq', promptHe: 'בחרו:', promptEn: 'While the principal ___ the award, everyone ___ quietly.', options: ['was presenting / listened', 'presented / was listening', 'was presenting / was listening', 'presents / listened'], correctAnswer: 'was presenting / was listening', explanationHe: 'שתי פעולות מתמשכות במקביל.', errorCategory: 'rule_application', hintHe: 'במקביל.' },
        { id: 'fq-past-a5', type: 'short_answer', promptHe: 'נסחו משפט עם While + Past Simple:', promptEn: 'Write one sentence starting with "While I was...".', correctAnswer: 'While I was walking to school, I met my neighbor.', acceptedAlternatives: ['while'], explanationHe: 'בדקו שילוב was/were + V-ing עם V2.', errorCategory: 'writing_mechanics', hintHe: 'While I was...' },
      ],
    },
    worksheets: {
      foundation: {
        titleHe: 'דף עבודה: Past Simple ו-didn’t',
        instructionsHe: 'השלימו ותקנו.',
        questions: [
          { id: 'ws-past-f1', typeLabelHe: 'יוצאי דופן', instructionHe: 'השלימו:', questionEn: '1. Yesterday we ___ (go) to the park and ___ (swim).', answerEn: 'went / swam' },
          { id: 'ws-past-f2', typeLabelHe: 'שלילה', instructionHe: 'הפכו לשלילה:', questionEn: '2. Dan saw the movie.', answerEn: 'Dan didn’t see the movie.' },
          { id: 'ws-past-f3', typeLabelHe: 'שאלה', instructionHe: 'השלימו:', questionEn: '3. ___ you ___ (finish) the task?', answerEn: 'Did / finish' },
          { id: 'ws-past-f4', typeLabelHe: 'was/were', instructionHe: 'בחרו:', questionEn: '4. The questions (was / were) clear.', answerEn: 'were' },
          { id: 'ws-past-f5', typeLabelHe: 'כתיבה', instructionHe: 'ספרו משפט בעבר:', questionEn: '5. Last weekend, I _____________________.', answerEn: 'תשובה פתוחה.' },
        ],
      },
      standard: {
        titleHe: 'דף עבודה: Past Simple מול Past Progressive',
        instructionsHe: 'בחרו בזמן המתאים.',
        questions: [
          { id: 'ws-past-s1', typeLabelHe: 'רצף', instructionHe: 'השלימו:', questionEn: '1. While Noa ___ (study), her phone ___ (ring).', answerEn: 'was studying / rang' },
          { id: 'ws-past-s2', typeLabelHe: 'שאלה', instructionHe: 'חברו שאלה (Where):', questionEn: '2. They traveled to Haifa.', answerEn: 'Where did they travel?' },
          { id: 'ws-past-s3', typeLabelHe: 'יוצאי דופן', instructionHe: 'השלימו:', questionEn: '3. The coach ___ (teach) us well.', answerEn: 'taught' },
          { id: 'ws-past-s4', typeLabelHe: 'תיקון', instructionHe: 'תקנו:', questionEn: '4. Did Maya took her umbrella?', answerEn: 'Did Maya take her umbrella?' },
          { id: 'ws-past-s5', typeLabelHe: 'כתיבה', instructionHe: 'כתבו 2 משפטים בעבר:', questionEn: '5. ______________________________________', answerEn: 'תשובה פתוחה.' },
        ],
      },
      advanced: {
        titleHe: 'דף עבודה מתקדם: דיוק זמני עבר',
        instructionsHe: 'תקנו והשלימו.',
        questions: [
          { id: 'ws-past-a1', typeLabelHe: 'שאלה עקיפה', instructionHe: 'השלימו:', questionEn: '1. Do you know when he ___ (write) it?', answerEn: 'wrote' },
          { id: 'ws-past-a2', typeLabelHe: 'feel/fall', instructionHe: 'בחרו:', questionEn: '2. She ___ (fall) and ___ (feel) embarrassed.', answerEn: 'fell / felt' },
          { id: 'ws-past-a3', typeLabelHe: 'מקבילות', instructionHe: 'השלימו:', questionEn: '3. While I ___ (read), he ___ (take) notes.', answerEn: 'was reading / was taking' },
          { id: 'ws-past-a4', typeLabelHe: 'תיקון', instructionHe: 'תקנו:', questionEn: '4. Nobody didn’t notice.', answerEn: 'Nobody noticed.' },
          { id: 'ws-past-a5', typeLabelHe: 'כתיבה', instructionHe: 'כתבו פסקת נרטיב קצרה:', questionEn: '5. ______________________________________', answerEn: 'תשובה פתוחה.' },
        ],
      },
    },
  },
  {
    id: 'unit-modals-advice-obligation',
    titleHe: 'Modal Verbs – יכולת, עצה, חובה ואיסור (Band II → III)',
    titleEn: 'Modal Verbs – Can, Could, Should, Must, Have to',
    topicId: 'topic-modals',
    domain: 'grammar',
    grades: [8, 9, 10],
    estimatedMinutes: 12,
    cefrLevel: 'B1',
    source: OFFICIAL_SOURCES.curriculum2020,
    learningObjectiveHe:
      'תלמדו להביע עצה, חובה, איסור ויכולת, ולהבחין בהבדל הקריטי בין mustn’t (אסור) ל-don’t have to (לא חייבים).',
    canDoEn: 'I can give advice, express obligation, and distinguish prohibition from lack of necessity.',
    diagnosticQuestions: [
      { id: 'diag-mod-1', questionEn: 'You ___ wear a helmet when riding a bike.', options: ['must', 'must to', 'can to', 'shoulds'], correctIndex: 0, levelWeight: 'foundation' },
      { id: 'diag-mod-2', questionEn: 'Entrance is free on Tuesdays, so we ___ pay.', options: ['mustn’t', 'don’t have to', 'shouldn’t', 'can’t'], correctIndex: 1, levelWeight: 'standard' },
      { id: 'diag-mod-3', questionEn: 'Dana looks exhausted. She ___ stayed up too late.', options: ['must have', 'should', 'has to', 'might to have'], correctIndex: 0, levelWeight: 'advanced' },
    ],
    explanations: {
      foundation: {
        summaryHe: 'אחרי Modal רגיל (can, could, should, must) הפועל תמיד נשאר בצורת בסיס (בלי to ובלי s!).',
        explanationEn: 'Modal + Base Verb (V1). Never add -s or "to" after can, should, or must.',
        supportNotesHe: ['can = יכול/ה · should = כדאי · must = חייב/ת.', 'שלילה: can’t, shouldn’t, mustn’t.'],
        table: {
          headers: ['Modal', 'משמעות', 'דוגמה'],
          rows: [
            ['can / could', 'יכולת / בקשה', 'Can you help me?'],
            ['should', 'עצה', 'You should sleep early.'],
            ['must', 'חובה', 'Students must bring an ID.'],
          ],
        },
        examples: [
          { en: 'You should review five words daily.', he: 'כדאי לך לחזור על חמש מילים ביום.', highlight: 'should review' },
          { en: 'We mustn’t use phones during the quiz.', he: 'אסור לנו להשתמש בטלפונים בבוחן.', highlight: 'mustn’t use' },
        ],
        commonMistakes: [
          { wrong: 'She musts to finish today.', right: 'She must finish today.', reasonHe: 'ל-must לא מוסיפים s ולא to.' },
        ],
      },
      standard: {
        summaryHe: 'mustn’t פירושו "אסור", בעוד don’t have to פירושו "לא חייבים — בחירה חופשית". בעבר של חובה משתמשים ב-had to.',
        explanationEn: 'Mustn’t = forbidden. Don’t have to = optional. Past obligation = had to.',
        supportNotesHe: ['בעבר: had to (ולא musted).'],
        examples: [
          { en: 'You don’t have to print it; you can read on your phone.', he: 'אתם לא חייבים להדפיס; אפשר לקרוא בטלפון.', highlight: 'don’t have to' },
        ],
        commonMistakes: [
          { wrong: 'It’s Saturday, so we mustn’t wake up early.', right: 'It’s Saturday, so we don’t have to wake up early.', reasonHe: 'אין איסור לקום מוקדם — פשוט אין חובה.' },
        ],
      },
      advanced: {
        summaryHe: 'בתיכון (Band III) משתמשים ב-Past Modals: must have + V3 (מסקנה חזקה), should have + V3 (חרטה/ביקורת), couldn’t have + V3 (לא ייתכן).',
        explanationEn: 'Use Modal + have + V3 for past deduction, possibility, or regret.',
        supportNotesHe: ['should have + V3 = חבל שלא עשית.'],
        examples: [
          { en: 'The ground is wet; it must have rained overnight.', he: 'הקרקע רטובה; בטח ירד גשם בלילה.', highlight: 'must have rained' },
        ],
        commonMistakes: [
          { wrong: 'He must left his bag on the bus.', right: 'He must have left his bag on the bus.', reasonHe: 'חייבים לכלול have + V3.' },
        ],
      },
    },
    guidedPractice: {
      foundation: [
        { id: 'gp-mod-f1', type: 'mcq', promptHe: 'בחרו עצה:', promptEn: 'Your eyes are tired. You ___ take a break.', options: ['should', 'should to', 'musts', 'coulds'], correctAnswer: 'should', explanationHe: 'should + V1 ללא to.', errorCategory: 'rule_application', hintHe: 'עצה.' },
        { id: 'gp-mod-f2', type: 'error_correction', promptHe: 'תקנו:', promptEn: 'He can speaks three languages.', correctAnswer: 'He can speak three languages.', acceptedAlternatives: ['speak'], explanationHe: 'בלי s אחרי can.', errorCategory: 'rule_application', hintHe: 'V1.' },
      ],
      standard: [
        { id: 'gp-mod-s1', type: 'mcq', promptHe: 'בחרו:', promptEn: 'Lunch is free, so students ___ pay, but they ___ eat in the lab.', options: ['mustn’t / don’t have to', 'don’t have to / mustn’t', 'shouldn’t / don’t have to', 'can’t / shouldn’t'], correctAnswer: 'don’t have to / mustn’t', explanationHe: 'לא חייבים לשלם, אסור במעבדה.', errorCategory: 'rule_gap', hintHe: 'הבחינו בין רשות לאיסור.' },
        { id: 'gp-mod-s2', type: 'fill_blank', promptHe: 'השלימו עבר (have to):', promptEn: 'Yesterday we ___ (have to) walk home.', correctAnswer: 'had to', explanationHe: 'עבר של חובה = had to.', errorCategory: 'rule_gap', hintHe: 'had.' },
      ],
      advanced: [
        { id: 'gp-mod-a1', type: 'fill_blank', promptHe: 'השלימו חרטה (should / practice):', promptEn: 'We ___ (should / practice) our timing earlier.', correctAnswer: 'should have practiced', acceptedAlternatives: ['should have practised'], explanationHe: 'should have + V3.', errorCategory: 'rule_application', hintHe: 'Past modal.' },
        { id: 'gp-mod-a2', type: 'transformation', promptHe: 'שכתבו עם must have:', promptEn: 'I am sure Maya forgot her key.', correctAnswer: 'Maya must have forgotten her key.', explanationHe: 'must have + V3 (forgotten).', errorCategory: 'rule_application', hintHe: 'V3 של forget.' },
      ],
    },
    finalQuiz: {
      foundation: [
        { id: 'fq-mod-f1', type: 'mcq', promptHe: 'בחרו:', promptEn: 'Which is correct?', options: ['You must to listen.', 'You must listen.', 'You must listening.', 'You musts listen.'], correctAnswer: 'You must listen.', explanationHe: 'must + V1.', errorCategory: 'rule_application', hintHe: 'בלי to.' },
        { id: 'fq-mod-f2', type: 'fill_blank', promptHe: 'השלימו (should/shouldn’t):', promptEn: 'You ___ stay up all night before a test.', correctAnswer: 'shouldn’t', acceptedAlternatives: ['should not'], explanationHe: 'עצה שלילית.', errorCategory: 'vocabulary_gap', hintHe: 'שלילה.' },
        { id: 'fq-mod-f3', type: 'mcq', promptHe: 'יכולת בעבר:', promptEn: 'When I was six, I ___ swim.', options: ['can', 'could', 'must', 'should'], correctAnswer: 'could', explanationHe: 'could לעבר.', errorCategory: 'rule_gap', hintHe: 'עבר של can.' },
        { id: 'fq-mod-f4', type: 'error_correction', promptHe: 'תקנו:', promptEn: 'Can she plays the piano?', correctAnswer: 'Can she play the piano?', acceptedAlternatives: ['play'], explanationHe: 'V1 אחרי Can.', errorCategory: 'rule_application', hintHe: 'play.' },
        { id: 'fq-mod-f5', type: 'fill_blank', promptHe: 'השלימו בקשה:', promptEn: '___ you please repeat the question?', correctAnswer: 'Could', acceptedAlternatives: ['Can', 'Would'], explanationHe: 'בקשה מנומסת.', errorCategory: 'rule_application', hintHe: 'Could / Can.' },
      ],
      standard: [
        { id: 'fq-mod-s1', type: 'mcq', promptHe: 'בחרו:', promptEn: 'The library is closed today, so you ___ return it until Monday.', options: ['mustn’t', 'don’t have to', 'couldn’t', 'should'], correctAnswer: 'don’t have to', explanationHe: 'אין חובה.', errorCategory: 'rule_gap', hintHe: 'לא חייבים.' },
        { id: 'fq-mod-s2', type: 'mcq', promptHe: 'בחרו:', promptEn: 'Drivers ___ text while driving.', options: ['don’t have to', 'mustn’t', 'might not', 'needn’t'], correctAnswer: 'mustn’t', explanationHe: 'איסור.', errorCategory: 'rule_gap', hintHe: 'אסור.' },
        { id: 'fq-mod-s3', type: 'fill_blank', promptHe: 'השלימו עבר:', promptEn: 'Last year all students ___ (have to) present.', correctAnswer: 'had to', explanationHe: 'had to.', errorCategory: 'rule_application', hintHe: 'עבר.' },
        { id: 'fq-mod-s4', type: 'error_correction', promptHe: 'תקנו:', promptEn: 'She doesn’t has to wear a uniform.', correctAnswer: 'She doesn’t have to wear a uniform.', acceptedAlternatives: ['have'], explanationHe: 'doesn’t + have to.', errorCategory: 'rule_application', hintHe: 'have.' },
        { id: 'fq-mod-s5', type: 'mcq', promptHe: 'הסתברות:', promptEn: 'Take an umbrella; it ___ rain.', options: ['must', 'might', 'has to', 'ought'], correctAnswer: 'might', explanationHe: 'אפשרות.', errorCategory: 'vocabulary_gap', hintHe: 'אולי.' },
      ],
      advanced: [
        { id: 'fq-mod-a1', type: 'mcq', promptHe: 'בחרו:', promptEn: 'Ori isn’t answering. He ___ left his phone in his locker.', options: ['must have', 'should have', 'had to', 'can have'], correctAnswer: 'must have', explanationHe: 'מסקנה הגיונית.', errorCategory: 'rule_application', hintHe: 'בטח ש...' },
        { id: 'fq-mod-a2', type: 'fill_blank', promptHe: 'השלימו (shouldn’t / skip):', promptEn: 'You ___ (shouldn’t / skip) breakfast.', correctAnswer: 'shouldn’t have skipped', acceptedAlternatives: ['should not have skipped'], explanationHe: 'ביקורת על העבר.', errorCategory: 'rule_application', hintHe: 'skipped.' },
        { id: 'fq-mod-a3', type: 'mcq', promptHe: 'בחרו:', promptEn: 'Noa ___ written that; she was abroad.', options: ['mustn’t have', 'couldn’t have', 'shouldn’t have', 'hadn’t to'], correctAnswer: 'couldn’t have', explanationHe: 'שלילת מסקנה בעבר.', errorCategory: 'rule_gap', hintHe: 'לא ייתכן.' },
        { id: 'fq-mod-a4', type: 'error_correction', promptHe: 'תקנו:', promptEn: 'They were able finish on time.', correctAnswer: 'They were able to finish on time.', explanationHe: 'able to.', errorCategory: 'rule_application', hintHe: 'חסרה המילה to.' },
        { id: 'fq-mod-a5', type: 'short_answer', promptHe: 'כתבו משפט עם should have או must have:', promptEn: 'Write one sentence with "should have" or "must have".', correctAnswer: 'I should have reviewed earlier.', acceptedAlternatives: ['should have', 'must have'], explanationHe: 'ודאו have + V3.', errorCategory: 'writing_mechanics', hintHe: 'should have + V3.' },
      ],
    },
    worksheets: {
      foundation: {
        titleHe: 'דף עבודה: Modals',
        instructionsHe: 'השלימו ותקנו.',
        questions: [
          { id: 'ws-mod-f1', typeLabelHe: 'בחירה', instructionHe: 'בחרו:', questionEn: '1. You (should / should to) drink water.', answerEn: 'should' },
          { id: 'ws-mod-f2', typeLabelHe: 'איסור', instructionHe: 'השלימו:', questionEn: '2. Students ___ run in the wet hall.', answerEn: 'mustn’t' },
          { id: 'ws-mod-f3', typeLabelHe: 'תיקון', instructionHe: 'תקנו:', questionEn: '3. Dan cans play chess.', answerEn: 'Dan can play chess.' },
          { id: 'ws-mod-f4', typeLabelHe: 'עצה', instructionHe: 'השלימו:', questionEn: '4. You should ___________________________.', answerEn: 'תשובה פתוחה.' },
          { id: 'ws-mod-f5', typeLabelHe: 'עבר', instructionHe: 'השלימו:', questionEn: '5. It was dark, so we ___ see.', answerEn: 'couldn’t' },
        ],
      },
      standard: {
        titleHe: 'דף עבודה: mustn’t מול don’t have to',
        instructionsHe: 'הבחינו בין איסור להיעדר חובה.',
        questions: [
          { id: 'ws-mod-s1', typeLabelHe: 'איסור', instructionHe: 'השלימו:', questionEn: '1. You ___ use a dictionary in Module E.', answerEn: 'mustn’t' },
          { id: 'ws-mod-s2', typeLabelHe: 'רשות', instructionHe: 'השלימו:', questionEn: '2. You ___ buy a new folder if you have one.', answerEn: 'don’t have to' },
          { id: 'ws-mod-s3', typeLabelHe: 'עבר', instructionHe: 'הטו:', questionEn: '3. Yesterday she ___ (have to) stay.', answerEn: 'had to' },
          { id: 'ws-mod-s4', typeLabelHe: 'תיקון', instructionHe: 'תקנו:', questionEn: '4. He doesn’t has to go.', answerEn: 'He doesn’t have to go.' },
          { id: 'ws-mod-s5', typeLabelHe: 'יישום', instructionHe: 'כתבו כלל אחד ודבר אחד שאינו חובה:', questionEn: '5. ______________________________________', answerEn: 'תשובה פתוחה.' },
        ],
      },
      advanced: {
        titleHe: 'דף עבודה מתקדם: Past Modals',
        instructionsHe: 'השלימו מסקנות וחרטות.',
        questions: [
          { id: 'ws-mod-a1', typeLabelHe: 'מסקנה', instructionHe: 'השלימו:', questionEn: '1. The lights are off; they ___ (must / leave).', answerEn: 'must have left' },
          { id: 'ws-mod-a2', typeLabelHe: 'חרטה', instructionHe: 'השלימו:', questionEn: '2. I ___ (should / save) my file.', answerEn: 'should have saved' },
          { id: 'ws-mod-a3', typeLabelHe: 'שלילה', instructionHe: 'בחרו:', questionEn: '3. He (mustn’t have / couldn’t have) heard us.', answerEn: 'couldn’t have' },
          { id: 'ws-mod-a4', typeLabelHe: 'שכתוב', instructionHe: 'עם might have:', questionEn: '4. Perhaps they missed the bus.', answerEn: 'They might have missed the bus.' },
          { id: 'ws-mod-a5', typeLabelHe: 'הפקה', instructionHe: 'כתבו משפט ביקורת עצמית:', questionEn: '5. ______________________________________', answerEn: 'תשובה פתוחה.' },
        ],
      },
    },
  },
];
