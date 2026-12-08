import type { MicroLearningUnit } from '../types/curriculum';
import { OFFICIAL_SOURCES } from './curriculumMap';

export const JUNIOR_HIGH_EXTRA_UNITS: MicroLearningUnit[] = [
  {
    id: 'unit-future-forms',
    titleHe: 'Future Forms – הבעת עתיד (will / be going to / Present Progressive)',
    titleEn: 'Future Forms – Predictions, Plans & Arrangements',
    topicId: 'topic-future-forms',
    domain: 'grammar',
    grades: [7, 8, 9],
    estimatedMinutes: 11,
    cefrLevel: 'A2',
    source: OFFICIAL_SOURCES.curriculum2020PdfDetail,
    learningObjectiveHe:
      'תוכלו לבחור נכון בין will (תחזית או החלטה ברגע הדיבור), be going to (תוכנית מוקדמת או הוכחה בשטח) ו-Present Progressive (פגישה מתואמת).',
    canDoEn: 'I can distinguish between spontaneous decisions, future plans, and predictions.',
    diagnosticQuestions: [
      { id: 'diag-fut-1', questionEn: 'Look at those dark clouds! It ___ rain soon.', options: ['will', 'is going to', 'going to', 'rains'], correctIndex: 1, levelWeight: 'foundation' },
      { id: 'diag-fut-2', questionEn: '"This box is heavy." "Wait, I ___ help you carry it."', options: ['am going to', 'will', 'carrying', 'carry'], correctIndex: 1, levelWeight: 'standard' },
      { id: 'diag-fut-3', questionEn: 'We ___ the science museum at 10:00 tomorrow; tickets are booked.', options: ['will visiting', 'are visiting', 'going to visit', 'visit'], correctIndex: 1, levelWeight: 'advanced' },
    ],
    explanations: {
      foundation: {
        summaryHe: 'שתי דרכים מרכזיות לעתיד: will + V1 (תחזית והחלטה מיידית) ו-am/is/are going to + V1 (תוכנית מוכנה מראש).',
        explanationEn: 'Use will + base verb for predictions and promises. Use am/is/are going to + base verb for decided plans.',
        supportNotesHe: ['השלילה של will היא won’t.', 'חובה לשים am/is/are לפני going to.'],
        examples: [
          { en: 'I think robots will help doctors in 2035.', he: 'אני חושב שרובוטים יעזרו לרופאים ב-2035.', highlight: 'will help' },
          { en: 'We are going to study together this afternoon.', he: 'אנחנו מתכוונים ללמוד יחד אחר הצהריים.', highlight: 'are going to study' },
        ],
        commonMistakes: [
          { wrong: 'She going to call me later.', right: 'She is going to call me later.', reasonHe: 'חובה להוסיף is/am/are לפני going to.' },
        ],
      },
      standard: {
        summaryHe: 'החלטה ספונטנית → will; הוכחה נראית לעין → going to; ואחרי מילות זמן (when, as soon as, before) שמים Present Simple ולא will!',
        explanationEn: 'Spontaneous offers take "will". Visible evidence takes "going to". Never put "will" inside time clauses (when / as soon as).',
        supportNotesHe: ['I will text you when I arrive (ולא when I will arrive).'],
        examples: [
          { en: 'I am meeting my partner at 16:00.', he: 'אני נפגש עם השותף ב-16:00 (תיאום יומן).', highlight: 'am meeting' },
        ],
        commonMistakes: [
          { wrong: 'When I will finish, I will call you.', right: 'When I finish, I will call you.', reasonHe: 'אחרי when משתמשים ב-Present Simple.' },
        ],
      },
      advanced: {
        summaryHe: 'נשלב ביטויי הסתברות עתידית (is likely to) ו-Future Continuous (will be + V-ing) לפעולה שתהיה בעיצומה בעתיד.',
        explanationEn: 'Use Future Continuous (will be + V-ing) for actions in progress at a specific future moment.',
        supportNotesHe: ['This time tomorrow, we will be presenting.'],
        examples: [
          { en: 'At 9:00 tomorrow, we will be taking the quiz.', he: 'מחר ב-9:00 נהיה באמצע הבוחן.', highlight: 'will be taking' },
        ],
        commonMistakes: [
          { wrong: 'The conference is likely starting soon.', right: 'The conference is likely to start soon.', reasonHe: 'הצירוף הוא be likely TO + V1.' },
        ],
      },
    },
    guidedPractice: {
      foundation: [
        { id: 'gp-fut-f1', type: 'fill_blank', promptHe: 'השלימו עם going to (visit):', promptEn: 'Next week, Ori ___ (visit) his grandparents.', correctAnswer: 'is going to visit', explanationHe: 'Ori → is going to visit.', errorCategory: 'rule_application', hintHe: 'is + going to.' },
        { id: 'gp-fut-f2', type: 'mcq', promptHe: 'הטלפון מצלצל! מה תאמרו?', promptEn: '"Don’t get up, I ___ answer it."', options: ['will', 'am going to', 'answering', 'won’t to'], correctAnswer: 'will', explanationHe: 'החלטה מיידית → will.', errorCategory: 'rule_gap', hintHe: 'ספונטני.' },
      ],
      standard: [
        { id: 'gp-fut-s1', type: 'error_correction', promptHe: 'תקנו:', promptEn: 'As soon as the lesson will end, we will leave.', correctAnswer: 'As soon as the lesson ends, we will leave.', acceptedAlternatives: ['ends'], explanationHe: 'אחרי as soon as אין will.', errorCategory: 'rule_gap', hintHe: 'Present Simple.' },
        { id: 'gp-fut-s2', type: 'mcq', promptHe: 'בחרו לפי הוכחה:', promptEn: 'Watch out! That stack of books ___ fall!', options: ['will to', 'is going to', 'falls', 'is falling to'], correctAnswer: 'is going to', explanationHe: 'הוכחה נראית לעין.', errorCategory: 'rule_application', hintHe: 'רואים שזה עומד לקרות.' },
      ],
      advanced: [
        { id: 'gp-fut-a1', type: 'fill_blank', promptHe: 'השלימו Future Continuous (study):', promptEn: 'At 8:00 tonight, I ___ (study) for biology.', correctAnswer: 'will be studying', explanationHe: 'will be + V-ing.', errorCategory: 'rule_application', hintHe: 'Future Continuous.' },
        { id: 'gp-fut-a2', type: 'transformation', promptHe: 'שכתבו עם is likely to:', promptEn: 'AI will probably change how students practice.', correctAnswer: 'AI is likely to change how students practice.', explanationHe: 'will probably = is likely to.', errorCategory: 'vocabulary_gap', hintHe: 'החליפו will probably.' },
      ],
    },
    finalQuiz: {
      foundation: [
        { id: 'fq-fut-f1', type: 'mcq', promptHe: 'בחרו:', promptEn: 'I promise I ___ tell anyone.', options: ['won’t', 'don’t going to', 'am not', 'didn’t'], correctAnswer: 'won’t', explanationHe: 'הבטחה → will/won’t.', errorCategory: 'rule_gap', hintHe: 'שלילה של will.' },
        { id: 'fq-fut-f2', type: 'fill_blank', promptHe: 'השלימו (travel):', promptEn: 'They ___ (be going to / travel) to Eilat.', correctAnswer: 'are going to travel', explanationHe: 'They + are going to.', errorCategory: 'rule_application', hintHe: 'רבים.' },
        { id: 'fq-fut-f3', type: 'error_correction', promptHe: 'תקנו:', promptEn: 'Will she comes tomorrow?', correctAnswer: 'Will she come tomorrow?', acceptedAlternatives: ['come'], explanationHe: 'V1 אחרי will.', errorCategory: 'rule_application', hintHe: 'come.' },
        { id: 'fq-fut-f4', type: 'mcq', promptHe: 'בחרו:', promptEn: 'In 2050, cities ___ probably use cleaner energy.', options: ['are going', 'will', 'do', 'were'], correctAnswer: 'will', explanationHe: 'תחזית רחוקה.', errorCategory: 'rule_gap', hintHe: 'תחזית.' },
        { id: 'fq-fut-f5', type: 'fill_blank', promptHe: 'השלימו (start):', promptEn: 'I ___ (start) reading this book tonight; it’s on my desk.', correctAnswer: 'am going to start', acceptedAlternatives: ['will start'], explanationHe: 'תוכנית מוכנה.', errorCategory: 'rule_application', hintHe: 'am going to.' },
      ],
      standard: [
        { id: 'fq-fut-s1', type: 'mcq', promptHe: 'בחרו:', promptEn: 'We will leave after everyone ___ the quiz.', options: ['will finish', 'finishes', 'finished', 'finishing'], correctAnswer: 'finishes', explanationHe: 'פסוקית זמן + everyone (יחיד).', errorCategory: 'rule_application', hintHe: 'בלי will אחרי after.' },
        { id: 'fq-fut-s2', type: 'mcq', promptHe: 'פגישה מאושרת:', promptEn: 'Dr. Levi ___ us at 11:30 tomorrow.', options: ['is seeing', 'will saw', 'sees to', 'going to see'], correctAnswer: 'is seeing', explanationHe: 'תיאום יומן → Present Progressive.', errorCategory: 'rule_gap', hintHe: 'פגישה קבועה.' },
        { id: 'fq-fut-s3', type: 'error_correction', promptHe: 'תקנו:', promptEn: 'If you will arrive early, save me a seat.', correctAnswer: 'If you arrive early, save me a seat.', explanationHe: 'ללא will ב-if clause.', errorCategory: 'rule_gap', hintHe: 'הסירו will.' },
        { id: 'fq-fut-s4', type: 'fill_blank', promptHe: 'השלימו (have):', promptEn: 'She didn’t study; she ___ (have) trouble on the quiz.', correctAnswer: 'is going to have', acceptedAlternatives: ['will have'], explanationHe: 'מסקנה ממצב קיים.', errorCategory: 'rule_application', hintHe: 'going to.' },
        { id: 'fq-fut-s5', type: 'mcq', promptHe: 'בחרו:', promptEn: '"I forgot my pen." "I ___ lend you mine."', options: ['am going to', 'will', 'am lending', 'lent'], correctAnswer: 'will', explanationHe: 'הצעה ספונטנית.', errorCategory: 'rule_gap', hintHe: 'מיידי.' },
      ],
      advanced: [
        { id: 'fq-fut-a1', type: 'mcq', promptHe: 'בחרו:', promptEn: 'By the time they ___, the room will be ready.', options: ['will arrive', 'arrive', 'arrived', 'are going to arrive'], correctAnswer: 'arrive', explanationHe: 'By the time + Present Simple.', errorCategory: 'rule_application', hintHe: 'פסוקית זמן.' },
        { id: 'fq-fut-a2', type: 'fill_blank', promptHe: 'השלימו (take):', promptEn: 'At 9:00, he ___ (take) his online test.', correctAnswer: 'will be taking', explanationHe: 'will be + V-ing.', errorCategory: 'rule_application', hintHe: 'Future Continuous.' },
        { id: 'fq-fut-a3', type: 'error_correction', promptHe: 'תקנו:', promptEn: 'The event is likely starting on time.', correctAnswer: 'The event is likely to start on time.', explanationHe: 'likely to + V1.', errorCategory: 'rule_application', hintHe: 'to start.' },
        { id: 'fq-fut-a4', type: 'mcq', promptHe: 'בחרו:', promptEn: 'Unless it ___ tonight, the trip will proceed.', options: ['will rain', 'rains', 'rained', 'is rain'], correctAnswer: 'rains', explanationHe: 'Unless + Present Simple.', errorCategory: 'rule_application', hintHe: 'rains.' },
        { id: 'fq-fut-a5', type: 'short_answer', promptHe: 'כתבו משפט על תוכנית לשבוע הבא:', promptEn: 'Write one sentence about next week’s plan.', correctAnswer: 'I am going to review Band II words on Tuesday.', acceptedAlternatives: ['going to', 'am ', 'will'], explanationHe: 'בדקו התאמת זמנים.', errorCategory: 'writing_mechanics', hintHe: 'I am going to...' },
      ],
    },
    worksheets: {
      foundation: {
        titleHe: 'דף עבודה: Future Forms (בסיסי)',
        instructionsHe: 'השלימו ותקנו.',
        questions: [
          { id: 'ws-fut-f1', typeLabelHe: 'תחזית', instructionHe: 'השלימו:', questionEn: '1. I think our team ___ (win).', answerEn: 'will win' },
          { id: 'ws-fut-f2', typeLabelHe: 'תוכנית', instructionHe: 'השלימו:', questionEn: '2. Maya ___ (going to / study) science.', answerEn: 'is going to study' },
          { id: 'ws-fut-f3', typeLabelHe: 'שלילה', instructionHe: 'השלימו:', questionEn: '3. We ___ (will not) forget.', answerEn: 'won’t' },
          { id: 'ws-fut-f4', typeLabelHe: 'תיקון', instructionHe: 'תקנו:', questionEn: '4. They going to play.', answerEn: 'They are going to play.' },
          { id: 'ws-fut-f5', typeLabelHe: 'אישי', instructionHe: 'השלימו:', questionEn: '5. Tomorrow I am going to ____________________.', answerEn: 'תשובה פתוחה.' },
        ],
      },
      standard: {
        titleHe: 'דף עבודה: בחירת צורת עתיד',
        instructionsHe: 'הבחינו בין will, going to ופסוקיות זמן.',
        questions: [
          { id: 'ws-fut-s1', typeLabelHe: 'הוכחה', instructionHe: 'השלימו:', questionEn: '1. Look at the baby—he ___ (drop) the cup!', answerEn: 'is going to drop' },
          { id: 'ws-fut-s2', typeLabelHe: 'זמן', instructionHe: 'השלימו:', questionEn: '2. When Dana ___ (get) home, she will call.', answerEn: 'gets' },
          { id: 'ws-fut-s3', typeLabelHe: 'ספונטני', instructionHe: 'השלימו:', questionEn: '3. "It’s cold." "I ___ (close) the door."', answerEn: 'will close' },
          { id: 'ws-fut-s4', typeLabelHe: 'תיקון', instructionHe: 'תקנו:', questionEn: '4. As soon as he will arrive, we start.', answerEn: 'As soon as he arrives, we will start.' },
          { id: 'ws-fut-s5', typeLabelHe: 'כתיבה', instructionHe: 'כתבו משפט עם When:', questionEn: '5. __________________________________________', answerEn: 'תשובה פתוחה.' },
        ],
      },
      advanced: {
        titleHe: 'דף עבודה מתקדם: עתיד ממושך והסתברות',
        instructionsHe: 'השלימו ושכתבו.',
        questions: [
          { id: 'ws-fut-a1', typeLabelHe: 'עתיד ממושך', instructionHe: 'השלימו:', questionEn: '1. At 10:00 tomorrow, we ___ (fly) north.', answerEn: 'will be flying' },
          { id: 'ws-fut-a2', typeLabelHe: 'שכתוב', instructionHe: 'עם is likely to:', questionEn: '2. Exams will probably be digital.', answerEn: 'Exams are likely to be digital.' },
          { id: 'ws-fut-a3', typeLabelHe: 'תנאי', instructionHe: 'השלימו:', questionEn: '3. Unless she ___ (send) it, she will miss out.', answerEn: 'sends' },
          { id: 'ws-fut-a4', typeLabelHe: 'תיקון', instructionHe: 'תקנו:', questionEn: '4. Before the year will end, we finish.', answerEn: 'Before the year ends, we will finish.' },
          { id: 'ws-fut-a5', typeLabelHe: 'כתיבה', instructionHe: 'כתבו תחזית מנומקת:', questionEn: '5. __________________________________________', answerEn: 'תשובה פתוחה.' },
        ],
      },
    },
  },
  {
    id: 'unit-comparatives-superlatives',
    titleHe: 'Comparatives & Superlatives – השוואה בין תכונות ותארים',
    titleEn: 'Comparatives & Superlatives',
    topicId: 'topic-comparatives-agreement',
    domain: 'grammar',
    grades: [7, 8, 9],
    estimatedMinutes: 10,
    cefrLevel: 'A2',
    source: OFFICIAL_SOURCES.juniorHighPdfDetail,
    learningObjectiveHe:
      'תוכלו להשוות בין שני פריטים (faster than / more interesting than), לציין דרגת הצטיינות (the fastest / the most useful), ולהימנע מכפילות שגויה.',
    canDoEn: 'I can compare people, places, and ideas using accurate comparative and superlative forms.',
    diagnosticQuestions: [
      { id: 'diag-comp-1', questionEn: 'This phone is ___ than my old one.', options: ['fast', 'faster', 'more faster', 'fastest'], correctIndex: 1, levelWeight: 'foundation' },
      { id: 'diag-comp-2', questionEn: 'Reading articles is ___ way to learn words in context.', options: ['the effective', 'most effective', 'the most effective', 'more effective'], correctIndex: 2, levelWeight: 'standard' },
      { id: 'diag-comp-3', questionEn: 'The ___ you practice, the ___ confident you feel.', options: ['more / most', 'most / more', 'more / more', 'much / more'], correctIndex: 2, levelWeight: 'advanced' },
    ],
    explanations: {
      foundation: {
        summaryHe: 'תארים קצרים מקבלים -er + than (או the ... -est). תארים ארוכים מקבלים more ... than (או the most ...).',
        explanationEn: 'Short adjectives: tall → taller than / the tallest. Long adjectives: interesting → more interesting than / the most interesting.',
        supportNotesHe: ['לא משלבים more + -er יחד!', 'חריגים: good → better → the best | bad → worse → the worst.'],
        examples: [
          { en: 'Today’s quiz was easier than yesterday’s.', he: 'הבוחן היום היה קל יותר משל אתמול.', highlight: 'easier than' },
          { en: 'This is the most helpful tip.', he: 'זה הטיפ הכי מועיל.', highlight: 'the most helpful' },
        ],
        commonMistakes: [
          { wrong: 'English is more easy than math.', right: 'English is easier than math.', reasonHe: 'easy מקבל -ier ולא more.' },
        ],
      },
      standard: {
        summaryHe: 'נשלב השוואת שוויון (as + adj + as), השוואה שלילית (not as ... as), והכפלת אות ב-CVC (big → bigger).',
        explanationEn: 'Use "as + adj + as" for equality and double final consonants in short CVC adjectives (big → bigger).',
        supportNotesHe: ['בין as ל-as שמים תואר בסיסי בלבד.'],
        examples: [
          { en: 'Listening is not as easy as reading for some learners.', he: 'האזנה אינה קלה כמו קריאה עבור חלק מהלומדים.', highlight: 'not as easy as' },
        ],
        commonMistakes: [
          { wrong: 'She runs as faster as her brother.', right: 'She runs as fast as her brother.', reasonHe: 'בלי -er בתוך as ... as.' },
        ],
      },
      advanced: {
        summaryHe: 'נדגיש השוואה עם much / far / significantly (לא very!) ונשתמש במבנה "The more..., the more...".',
        explanationEn: 'Modify comparatives with "much / far" (never "very") and use parallel clauses ("The earlier..., the better...").',
        supportNotesHe: ['much better (ולא very better).'],
        examples: [
          { en: 'The earlier you start reviewing, the less stressed you feel.', he: 'ככל שתתחילו מוקדם יותר, תרגישו פחות לחוצים.', highlight: 'The earlier ... the less' },
        ],
        commonMistakes: [
          { wrong: 'This method is very better.', right: 'This method is much better.', reasonHe: 'לפני תואר בהשוואה שמים much / far.' },
        ],
      },
    },
    guidedPractice: {
      foundation: [
        { id: 'gp-comp-f1', type: 'fill_blank', promptHe: 'השלימו (good):', promptEn: 'My pronunciation is ___ (good) now than last year.', correctAnswer: 'better', explanationHe: 'good → better.', errorCategory: 'rule_gap', hintHe: 'חריג.' },
        { id: 'gp-comp-f2', type: 'error_correction', promptHe: 'תקנו:', promptEn: 'Mt. Hermon is the most high mountain in Israel.', correctAnswer: 'Mt. Hermon is the highest mountain in Israel.', acceptedAlternatives: ['the highest'], explanationHe: 'high הוא תואר קצר → the highest.', errorCategory: 'rule_application', hintHe: '-est.' },
      ],
      standard: [
        { id: 'gp-comp-s1', type: 'transformation', promptHe: 'השלימו עם as ... as:', promptEn: 'The blue phone is cheaper than the black one. → The blue phone is not ___ the black one.', correctAnswer: 'as expensive as', explanationHe: 'זול יותר = לא יקר כמו.', errorCategory: 'vocabulary_gap', hintHe: 'הפך של cheap.' },
        { id: 'gp-comp-s2', type: 'fill_blank', promptHe: 'השלימו (big):', promptEn: 'Tel Aviv is much ___ (big) than Eilat.', correctAnswer: 'bigger', explanationHe: 'הכפלת g.', errorCategory: 'writing_mechanics', hintHe: 'bigger.' },
      ],
      advanced: [
        { id: 'gp-comp-a1', type: 'error_correction', promptHe: 'תקנו:', promptEn: 'Practicing aloud is very more effective than reading silently.', correctAnswer: 'Practicing aloud is much more effective than reading silently.', acceptedAlternatives: ['far more effective'], explanationHe: 'much / far במקום very.', errorCategory: 'rule_gap', hintHe: 'מילת הדגשה.' },
      ],
    },
    finalQuiz: {
      foundation: [
        { id: 'fq-comp-f1', type: 'mcq', promptHe: 'בחרו:', promptEn: 'This chair is ___ than that one.', options: ['comfortable', 'more comfortable', 'comfortabler', 'the most comfortable'], correctAnswer: 'more comfortable', explanationHe: 'תואר ארוך → more.', errorCategory: 'rule_application', hintHe: '4 הברות.' },
        { id: 'fq-comp-f2', type: 'fill_blank', promptHe: 'השלימו (bad):', promptEn: 'Traffic is ___ (bad) on Sunday mornings.', correctAnswer: 'worse', acceptedAlternatives: ['the worst'], explanationHe: 'bad → worse.', errorCategory: 'rule_gap', hintHe: 'חריג.' },
        { id: 'fq-comp-f3', type: 'mcq', promptHe: 'בחרו:', promptEn: 'Who is ___ runner in class?', options: ['faster', 'the fastest', 'most fast', 'fastest than'], correctAnswer: 'the fastest', explanationHe: 'הפלגה עם the.', errorCategory: 'rule_application', hintHe: 'הכי מהיר.' },
        { id: 'fq-comp-f4', type: 'error_correction', promptHe: 'תקנו:', promptEn: 'Summer is more hotter than spring.', correctAnswer: 'Summer is hotter than spring.', acceptedAlternatives: ['hotter'], explanationHe: 'בלי כפילות.', errorCategory: 'rule_application', hintHe: 'מחקו more.' },
        { id: 'fq-comp-f5', type: 'fill_blank', promptHe: 'השלימו (happy):', promptEn: 'She looks ___ (happy) today than yesterday.', correctAnswer: 'happier', explanationHe: 'y → ier.', errorCategory: 'writing_mechanics', hintHe: 'happier.' },
      ],
      standard: [
        { id: 'fq-comp-s1', type: 'mcq', promptHe: 'בחרו:', promptEn: 'My bag is not ___ yours.', options: ['as heavy as', 'as heavier as', 'so heavier than', 'heavy than'], correctAnswer: 'as heavy as', explanationHe: 'as + adj + as.', errorCategory: 'rule_application', hintHe: 'תואר בסיסי.' },
        { id: 'fq-comp-s2', type: 'fill_blank', promptHe: 'השלימו (far):', promptEn: 'Beersheba is ___ (far) from Haifa than Netanya.', correctAnswer: 'farther', acceptedAlternatives: ['further'], explanationHe: 'far → farther/further.', errorCategory: 'rule_gap', hintHe: 'חריג.' },
        { id: 'fq-comp-s3', type: 'mcq', promptHe: 'בחרו:', promptEn: 'Which is ___: 5 words daily or 50 once a month?', options: ['effective', 'more effective', 'most effective', 'as effective'], correctAnswer: 'more effective', explanationHe: 'השוואה בין 2.', errorCategory: 'rule_application', hintHe: '2 שיטות.' },
        { id: 'fq-comp-s4', type: 'error_correction', promptHe: 'תקנו:', promptEn: 'This is the worse mistake.', correctAnswer: 'This is the worst mistake.', acceptedAlternatives: ['the worst'], explanationHe: 'the worst.', errorCategory: 'rule_gap', hintHe: 'superlative.' },
        { id: 'fq-comp-s5', type: 'fill_blank', promptHe: 'השלימו (thin):', promptEn: 'This notebook is ___ (thin) than the book.', correctAnswer: 'thinner', explanationHe: 'הכפלת n.', errorCategory: 'writing_mechanics', hintHe: 'thinner.' },
      ],
      advanced: [
        { id: 'fq-comp-a1', type: 'mcq', promptHe: 'בחרו:', promptEn: 'The ___ you read, the ___ your vocabulary grows.', options: ['more / faster', 'most / fastest', 'more / more fast', 'much / fast'], correctAnswer: 'more / faster', explanationHe: 'The more..., the faster...', errorCategory: 'rule_application', hintHe: 'מקביל.' },
        { id: 'fq-comp-a2', type: 'error_correction', promptHe: 'תקנו:', promptEn: 'The schedule is very more convenient.', correctAnswer: 'The schedule is much more convenient.', acceptedAlternatives: ['far more convenient'], explanationHe: 'much / far במקום very.', errorCategory: 'rule_gap', hintHe: 'הדגשה.' },
        { id: 'fq-comp-a3', type: 'fill_blank', promptHe: 'השלימו (little):', promptEn: 'That plan takes ___ (little) effort.', correctAnswer: 'less', explanationHe: 'little → less.', errorCategory: 'rule_gap', hintHe: 'פחות.' },
        { id: 'fq-comp-a4', type: 'mcq', promptHe: 'בחרו:', promptEn: 'Of the two essays, the second one is ___.', options: ['the clearest', 'clearer', 'more clear', 'most clear'], correctAnswer: 'clearer', explanationHe: 'בין 2 משתמשים ב-comparative.', errorCategory: 'rule_application', hintHe: 'Of the two.' },
        { id: 'fq-comp-a5', type: 'short_answer', promptHe: 'כתבו משפט עם much / far + השוואה:', promptEn: 'Compare two study tools using "much" or "far".', correctAnswer: 'Flashcards are much faster than long lists.', acceptedAlternatives: ['much', 'far'], explanationHe: 'בדקו מבנה השוואה תקין.', errorCategory: 'writing_mechanics', hintHe: 'much better / far easier.' },
      ],
    },
    worksheets: {
      foundation: {
        titleHe: 'דף עבודה: Comparatives & Superlatives',
        instructionsHe: 'השלימו את התארים.',
        questions: [
          { id: 'ws-comp-f1', typeLabelHe: 'קצר', instructionHe: 'השלימו:', questionEn: '1. Today is ___ (warm) than yesterday.', answerEn: 'warmer' },
          { id: 'ws-comp-f2', typeLabelHe: 'ארוך', instructionHe: 'השלימו:', questionEn: '2. History is ___ (interesting) than I thought.', answerEn: 'more interesting' },
          { id: 'ws-comp-f3', typeLabelHe: 'הפלגה', instructionHe: 'השלימו:', questionEn: '3. Who is ___ (tall) student?', answerEn: 'the tallest' },
          { id: 'ws-comp-f4', typeLabelHe: 'חריג', instructionHe: 'השלימו:', questionEn: '4. Her score was ___ (good) than before.', answerEn: 'better' },
          { id: 'ws-comp-f5', typeLabelHe: 'כתיבה', instructionHe: 'השוו בין שני מקצועות:', questionEn: '5. __________________________________________', answerEn: 'תשובה פתוחה.' },
        ],
      },
      standard: {
        titleHe: 'דף עבודה: שוויון והיפוך',
        instructionsHe: 'השלימו ושכתבו.',
        questions: [
          { id: 'ws-comp-s1', typeLabelHe: 'שוויון', instructionHe: 'השלימו:', questionEn: '1. This quiz is not ___ (hard) the last one.', answerEn: 'as hard as' },
          { id: 'ws-comp-s2', typeLabelHe: 'הכפלה', instructionHe: 'השלימו:', questionEn: '2. August is ___ (hot) month.', answerEn: 'the hottest' },
          { id: 'ws-comp-s3', typeLabelHe: 'חריג', instructionHe: 'השלימו:', questionEn: '3. Losing notes is ___ (bad) feeling!', answerEn: 'the worst' },
          { id: 'ws-comp-s4', typeLabelHe: 'תיקון', instructionHe: 'תקנו:', questionEn: '4. She is more funnier than him.', answerEn: 'She is funnier than him.' },
          { id: 'ws-comp-s5', typeLabelHe: 'כתיבה', instructionHe: 'כתבו משפט עם not as ... as:', questionEn: '5. __________________________________________', answerEn: 'תשובה פתוחה.' },
        ],
      },
      advanced: {
        titleHe: 'דף עבודה מתקדם: השוואה מורכבת',
        instructionsHe: 'השלימו ותקנו.',
        questions: [
          { id: 'ws-comp-a1', typeLabelHe: 'מבנה כפול', instructionHe: 'השלימו:', questionEn: '1. The ___ (much) you listen, the ___ (clear) it gets.', answerEn: 'more / clearer' },
          { id: 'ws-comp-a2', typeLabelHe: 'הדגשה', instructionHe: 'תקנו:', questionEn: '2. This guide is very clearer.', answerEn: 'This guide is much clearer.' },
          { id: 'ws-comp-a3', typeLabelHe: 'חריג', instructionHe: 'השלימו:', questionEn: '3. It took ___ (little) time than planned.', answerEn: 'less' },
          { id: 'ws-comp-a4', typeLabelHe: 'בחירה', instructionHe: 'בחרו:', questionEn: '4. Of the two routes, which is (shorter / the shortest)?', answerEn: 'shorter' },
          { id: 'ws-comp-a5', typeLabelHe: 'יישום', instructionHe: 'כתבו משפט עם The more..., the more...:', questionEn: '5. __________________________________________', answerEn: 'תשובה פתוחה.' },
        ],
      },
    },
  },
  {
    id: 'unit-paragraph-opinion-writing',
    titleHe: 'כתיבת פסקה ופסקת דעה – Topic Sentence, פירוט ומילות קישור',
    titleEn: 'Paragraph Structure & Opinion Writing',
    topicId: 'topic-paragraph-writing',
    domain: 'writing',
    grades: [7, 8, 9],
    estimatedMinutes: 15,
    cefrLevel: 'A2+',
    source: OFFICIAL_SOURCES.curriculum2020,
    learningObjectiveHe:
      'תוכלו לבנות פסקת דעה הכוללת משפט נושא (Topic Sentence), שני נימוקים, מילות קישור לוגיות ומשפט סיום.',
    canDoEn: 'I can write a cohesive opinion paragraph with a topic sentence, supporting details, and linking words.',
    diagnosticQuestions: [
      { id: 'diag-wr-1', questionEn: 'Which works best as a Topic Sentence about uniforms?', options: ['Some shirts are blue.', 'In my opinion, school uniforms help students feel equal and save time.', 'Finally, I like friends.', 'Uniforms cost money.'], correctIndex: 1, levelWeight: 'foundation' },
      { id: 'diag-wr-2', questionEn: 'School trips are fun; ___, they help students learn outside.', options: ['however', 'in addition', 'because', 'despite'], correctIndex: 1, levelWeight: 'standard' },
      { id: 'diag-wr-3', questionEn: '___ some prefer studying alone, group work builds discussion.', options: ['Because', 'Therefore', 'Although', 'For example'], correctIndex: 2, levelWeight: 'advanced' },
    ],
    explanations: {
      foundation: {
        summaryHe: 'פסקה טובה בנויה ממשפט נושא (רעיון ראשי), 2–3 משפטים תומכים עם דוגמה, ומשפט סיום.',
        explanationEn: 'A strong paragraph has 3 parts: Topic Sentence, Supporting Details, and Concluding Sentence.',
        supportNotesHe: ['קישורים: In my opinion, First, Also, For example, To sum up.', 'הפרידו משפטים בנקודה ולא בפסיק בלבד.'],
        wordBank: ['In my opinion', 'First', 'Also', 'For example', 'Because', 'To sum up'],
        examples: [
          { en: 'In my opinion, schools need longer breaks. First, students need time to rest.', he: 'לדעתי, בתי ספר צריכים הפסקות ארוכות יותר. ראשית, תלמידים צריכים זמן לנוח.', highlight: 'In my opinion ... First' },
        ],
        commonMistakes: [
          { wrong: 'I like sports, it is healthy, I play daily.', right: 'I like sports because it is healthy. I also play daily.', reasonHe: 'הימנעו מחיבור משפטים בפסיקים בלבד (Run-on).' },
        ],
      },
      standard: {
        summaryHe: 'נשדרג לקישורים לוגיים מדויקים: However (ניגוד), Therefore (תוצאה), In addition (הוספה) — עם פסיק אחריהם.',
        explanationEn: 'Use transitions (However, Therefore, In addition) followed by a comma.',
        supportNotesHe: ['אחרי However בתחילת משפט שמים פסיק!'],
        examples: [
          { en: 'Digital flashcards are convenient. However, writing by hand helps memory too.', he: 'כרטיסיות דיגיטליות נוחות. עם זאת, כתיבה ביד עוזרת גם כן.', highlight: 'However,' },
        ],
        commonMistakes: [
          { wrong: 'However I prefer reading at night.', right: 'However, I prefer reading at night.', reasonHe: 'פסיק אחרי However.' },
        ],
      },
      advanced: {
        summaryHe: 'נציג עמדת נגד מרוככת בעזרת Although / While / Despite לפני חיזוק העמדה שלנו.',
        explanationEn: 'Acknowledge counter-arguments with Although / Even though (full clause) or Despite (noun phrase).',
        supportNotesHe: ['לא שמים but במשפט שנפתח ב-Although!'],
        examples: [
          { en: 'Although homework feels tiring, short daily practice boosts retention.', he: 'למרות ששיעורי בית מרגישים מעייפים, תרגול יומי קצר משפר שימור.', highlight: 'Although' },
        ],
        commonMistakes: [
          { wrong: 'Although she was busy, but she helped me.', right: 'Although she was busy, she helped me.', reasonHe: 'אין לשים גם Although וגם but.' },
        ],
      },
    },
    guidedPractice: {
      foundation: [
        { id: 'gp-wr-f1', type: 'word_order', promptHe: 'סדרו משפט נושא:', promptEn: 'Order the words:', wordBank: ['is', 'important', 'sleep', 'for teens.', 'Enough'], correctAnswer: 'Enough sleep is important for teens.', explanationHe: 'נושא + פועל + השלמה.', errorCategory: 'writing_mechanics', hintHe: 'Enough sleep...' },
        { id: 'gp-wr-f2', type: 'mcq', promptHe: 'בחרו קישור דוגמה:', promptEn: 'Students can learn through media. ___, they can watch clips with subtitles.', options: ['For example', 'However', 'Because', 'First'], correctAnswer: 'For example', explanationHe: 'הצגת דוגמה.', errorCategory: 'vocabulary_gap', hintHe: 'דוגמה.' },
      ],
      standard: [
        { id: 'gp-wr-s1', type: 'error_correction', promptHe: 'תקנו Run-on:', promptEn: 'Learning takes patience, it becomes easier weekly.', correctAnswer: 'Learning takes patience. However, it becomes easier weekly.', acceptedAlternatives: ['Learning takes patience, and it becomes easier weekly.', 'Learning takes patience. It becomes easier weekly.'], explanationHe: 'הפרידו בנקודה או מילת חיבור.', errorCategory: 'writing_mechanics', hintHe: 'החליפו את הפסיק.' },
      ],
      advanced: [
        { id: 'gp-wr-a1', type: 'error_correction', promptHe: 'תקנו:', promptEn: 'Even though the text was hard, but I understood it.', correctAnswer: 'Even though the text was hard, I understood it.', explanationHe: 'הסירו את but.', errorCategory: 'rule_application', hintHe: 'כפילות קישור.' },
      ],
    },
    finalQuiz: {
      foundation: [
        { id: 'fq-wr-f1', type: 'mcq', promptHe: 'תפקיד משפט הנושא:', promptEn: 'What does a Topic Sentence do?', options: ['Says thank you', 'Introduces the main idea', 'Lists random words', 'Asks a riddle'], correctAnswer: 'Introduces the main idea', explanationHe: 'מציג את הרעיון המרכזי.', errorCategory: 'rule_gap', hintHe: 'תחילת הפסקה.' },
        { id: 'fq-wr-f2', type: 'fill_blank', promptHe: 'השלימו סיבה:', promptEn: 'I like studying with a friend ___ we help each other.', correctAnswer: 'because', explanationHe: 'because = כי.', errorCategory: 'vocabulary_gap', hintHe: 'סיבה.' },
        { id: 'fq-wr-f3', type: 'mcq', promptHe: 'מילת סיכום:', promptEn: 'Which phrase signals a conclusion?', options: ['First of all,', 'For instance,', 'To conclude,', 'In addition,'], correctAnswer: 'To conclude,', explanationHe: 'סיכום.', errorCategory: 'vocabulary_gap', hintHe: 'לסיכום.' },
        { id: 'fq-wr-f4', type: 'error_correction', promptHe: 'תקנו:', promptEn: 'my favorite subject is english', correctAnswer: 'My favorite subject is English.', explanationHe: 'אות גדולה ונקודה.', errorCategory: 'writing_mechanics', hintHe: 'English.' },
        { id: 'fq-wr-f5', type: 'fill_blank', promptHe: 'השלימו הוספה:', promptEn: 'Reading builds vocabulary. ___, it improves spelling.', correctAnswer: 'Also', acceptedAlternatives: ['In addition', 'Furthermore'], explanationHe: 'הוספת יתרון.', errorCategory: 'vocabulary_gap', hintHe: 'Also.' },
      ],
      standard: [
        { id: 'fq-wr-s1', type: 'mcq', promptHe: 'בחרו ניגוד:', promptEn: 'Online learning saves time. ___, some miss classroom talks.', options: ['Therefore', 'However', 'For example', 'In addition'], correctAnswer: 'However', explanationHe: 'ניגוד.', errorCategory: 'vocabulary_gap', hintHe: 'עם זאת.' },
        { id: 'fq-wr-s2', type: 'mcq', promptHe: 'בחרו תוצאה:', promptEn: 'The library closed early; ___, we studied at home.', options: ['however', 'therefore', 'although', 'firstly'], correctAnswer: 'therefore', explanationHe: 'לכן.', errorCategory: 'vocabulary_gap', hintHe: 'תוצאה.' },
        { id: 'fq-wr-s3', type: 'error_correction', promptHe: 'תקנו פיסוק:', promptEn: 'In addition students need quiet.', correctAnswer: 'In addition, students need quiet.', explanationHe: 'פסיק אחרי קישור.', errorCategory: 'writing_mechanics', hintHe: 'פסיק.' },
        { id: 'fq-wr-s4', type: 'fill_blank', promptHe: 'השלימו דוגמה:', promptEn: 'Healthy habits—___ walking and sleeping well—help.', correctAnswer: 'such as', acceptedAlternatives: ['like'], explanationHe: 'such as לפני רשימה.', errorCategory: 'vocabulary_gap', hintHe: 'such ___.' },
        { id: 'fq-wr-s5', type: 'short_answer', promptHe: 'כתבו Topic Sentence בעד למידה עם שירים:', promptEn: 'Write one Topic Sentence about learning English through songs.', correctAnswer: 'In my opinion, listening to songs is a great way to learn English.', acceptedAlternatives: ['songs', 'music', 'english'], explanationHe: 'משפט נושא בהיר.', errorCategory: 'writing_mechanics', hintHe: 'In my opinion...' },
      ],
      advanced: [
        { id: 'fq-wr-a1', type: 'mcq', promptHe: 'בחרו משפט תקין:', promptEn: 'Choose the accurate balanced sentence:', options: ['Although phones distract, but they help.', 'Despite phones are distracting, they help.', 'While phones can distract students, they also serve as useful tools.', 'Because phones distract, however they help.'], correctAnswer: 'While phones can distract students, they also serve as useful tools.', explanationHe: 'While ללא but מיותר.', errorCategory: 'rule_application', hintHe: 'ללא כפילות.' },
        { id: 'fq-wr-a2', type: 'fill_blank', promptHe: 'השלימו (Despite / Although):', promptEn: '___ the tight deadline, our team finished.', correctAnswer: 'Despite', explanationHe: 'לפני שם עצם משתמשים ב-Despite.', errorCategory: 'rule_gap', hintHe: 'אין פועל.' },
        { id: 'fq-wr-a3', type: 'error_correction', promptHe: 'תקנו:', promptEn: 'Consequently of the rain, the match stopped.', correctAnswer: 'Due to the rain, the match stopped.', acceptedAlternatives: ['As a consequence of the rain, the match stopped.', 'Because of the rain, the match stopped.'], explanationHe: 'Due to / As a consequence of.', errorCategory: 'vocabulary_gap', hintHe: 'Due to.' },
        { id: 'fq-wr-a4', type: 'mcq', promptHe: 'אתרו משפט לא פורמלי:', promptEn: 'Which sentence is too informal?', options: ['Research shows reading helps.', 'This plan has clear benefits.', 'Kids gonna love this awesome idea!', 'Schools should invest in libraries.'], correctAnswer: 'Kids gonna love this awesome idea!', explanationHe: 'gonna ו-awesome הם סלנג.', errorCategory: 'writing_mechanics', hintHe: 'סלנג.' },
        { id: 'fq-wr-a5', type: 'short_answer', promptHe: 'נסחו משפט עם Although ללא but:', promptEn: 'Write one formal sentence starting with "Although...".', correctAnswer: 'Although exams create stress, they encourage review.', acceptedAlternatives: ['although'], explanationHe: 'מבנה תקין.', errorCategory: 'writing_mechanics', hintHe: 'Although + clause, clause.' },
      ],
    },
    worksheets: {
      foundation: {
        titleHe: 'דף עבודה: בניית פסקת דעה',
        instructionsHe: 'השלימו את שלד הפסקה.',
        questions: [
          { id: 'ws-wr-f1', typeLabelHe: 'פתיחה', instructionHe: 'השלימו:', questionEn: '1. In my opinion, our school library should _______________.', answerEn: 'תשובה פתוחה.' },
          { id: 'ws-wr-f2', typeLabelHe: 'נימוק', instructionHe: 'השלימו:', questionEn: '2. First, _____________________________________________.', answerEn: 'תשובה פתוחה.' },
          { id: 'ws-wr-f3', typeLabelHe: 'דוגמה', instructionHe: 'השלימו:', questionEn: '3. For example, _______________________________________.', answerEn: 'תשובה פתוחה.' },
          { id: 'ws-wr-f4', typeLabelHe: 'תיקון', instructionHe: 'תקנו:', questionEn: '4. I like reading it is relaxing.', answerEn: 'I like reading because it is relaxing.' },
          { id: 'ws-wr-f5', typeLabelHe: 'סיום', instructionHe: 'השלימו:', questionEn: '5. To sum up, ________________________________________.', answerEn: 'תשובה פתוחה.' },
        ],
      },
      standard: {
        titleHe: 'דף עבודה: קישוריות ועריכת פסקה',
        instructionsHe: 'שפרו פיסוק וקישורים.',
        questions: [
          { id: 'ws-wr-s1', typeLabelHe: 'ניגוד', instructionHe: 'השלימו:', questionEn: '1. The quiz was short. ___, two items were tricky.', answerEn: 'However' },
          { id: 'ws-wr-s2', typeLabelHe: 'פיסוק', instructionHe: 'תקנו:', questionEn: '2. In addition students can record audio', answerEn: 'In addition, students can record audio.' },
          { id: 'ws-wr-s3', typeLabelHe: 'דוגמה', instructionHe: 'השלימו:', questionEn: '3. We learned strategies ___ scanning and skimming.', answerEn: 'such as' },
          { id: 'ws-wr-s4', typeLabelHe: 'חיבור', instructionHe: 'חברו עם because:', questionEn: '4. She saved the word. It was useful.', answerEn: 'She saved the word because it was useful.' },
          { id: 'ws-wr-s5', typeLabelHe: 'כתיבה', instructionHe: 'כתבו פסקה קצרה (60 מילים):', questionEn: '5. __________________________________________', answerEn: 'תשובה פתוחה.' },
        ],
      },
      advanced: {
        titleHe: 'דף עבודה מתקדם: ויתור ומשלב',
        instructionsHe: 'שכתבו למשלב תקין.',
        questions: [
          { id: 'ws-wr-a1', typeLabelHe: 'Although/Despite', instructionHe: 'בחרו:', questionEn: '1. (Although / Despite) the noise, she focused.', answerEn: 'Despite' },
          { id: 'ws-wr-a2', typeLabelHe: 'תיקון', instructionHe: 'תקנו:', questionEn: '2. Although it helps, but practice is needed.', answerEn: 'Although it helps, practice is needed.' },
          { id: 'ws-wr-a3', typeLabelHe: 'משלב', instructionHe: 'שכתבו פורמלית:', questionEn: '3. Kids get super bored in long talks.', answerEn: 'Students often lose focus during lengthy lectures.' },
          { id: 'ws-wr-a4', typeLabelHe: 'חיבור', instructionHe: 'חברו עם While:', questionEn: '4. Tablets are light. Print reduces eye strain.', answerEn: 'While tablets are light, print reduces eye strain.' },
          { id: 'ws-wr-a5', typeLabelHe: 'כתיבה', instructionHe: 'כתבו פסקה עם טענת נגד:', questionEn: '5. __________________________________________', answerEn: 'תשובה פתוחה.' },
        ],
      },
    },
  },
];
