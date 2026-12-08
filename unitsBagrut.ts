import type { MicroLearningUnit } from '../types/curriculum';
import { OFFICIAL_SOURCES } from './curriculumMap';

export const BAGRUT_5PT_UNITS: MicroLearningUnit[] = [
  {
    id: 'unit-module-e-lexical-unseen',
    titleHe: 'בגרות 5 יח״ל: שאלון E (קוד 16471) – Unseen + אוצר מילים Band III',
    titleEn: '5-Point Bagrut Module E (16471): Unseen & Band III Lexical Mastery',
    topicId: 'topic-bagrut-module-e',
    domain: 'bagrut',
    grades: [10, 11, 12],
    estimatedMinutes: 15,
    cefrLevel: 'B1+',
    bagrutTag: 'שאלון 16471 · 27% מהציון הסופי · 75 דקות · ללא מילון',
    source: OFFICIAL_SOURCES.bagrut2025,
    learningObjectiveHe:
      'תכירו את המבנה הרשמי של שאלון E (70 נקודות הבנת הנקרא + 30 נקודות אוצר מילים מ-Band III), ותתרגלו מענה מדויק ללא מילון.',
    canDoEn: 'I can tackle Module E reading comprehension tasks and Band III lexical items accurately without a dictionary.',
    diagnosticQuestions: [
      { id: 'diag-me-1', questionEn: 'Since dictionaries are not allowed in Module E (16471), how should you approach an unfamiliar word?', options: ['Skip the whole paragraph', 'Use context clues, prefixes/suffixes, and word families', 'Guess randomly', 'Ask the supervisor'], correctIndex: 1, levelWeight: 'foundation' },
      { id: 'diag-me-2', questionEn: 'The study produced ___ results that changed how teachers assign homework.', options: ['significant', 'significantly', 'significance', 'signify'], correctIndex: 0, levelWeight: 'standard' },
      { id: 'diag-me-3', questionEn: 'We had to cancel the outdoor fair ___ sudden heavy winds.', options: ['because', 'due to', 'despite of', 'consequently'], correctIndex: 1, levelWeight: 'advanced' },
    ],
    explanations: {
      foundation: {
        summaryHe: 'לפי חוברת 5 יח״ל, שאלון E (קוד 16471) מורכב משני חלקים: Part I הבנת הנקרא (70 נקודות) ו-Part II ידע לקסיקלי / אוצר מילים (30 נקודות). משך הבחינה 75 דקות וללא מילון.',
        explanationEn: 'Module E (16471): Part I Unseen Reading (70 pts) + Part II Lexical Knowledge (30 pts). Duration: 75 minutes, no dictionary.',
        supportNotesHe: [
          'אל תיבהלו ממילים לא מוכרות ב-Unseen — ברוב המקרים השאלות מתמקדות ברעיון שניתן להבין מהקשר!',
          'בחלק II (30 נק׳) מתאימים מילים מתוך רשימת Band III למשפטים או הגדרות — חיוני לשים לב לחלק הדיבר (שם עצם, פועל, תואר).',
        ],
        table: {
          headers: ['רכיב בשאלון 16471', 'משקל בנקודות', 'מיקוד הבדיקה'],
          rows: [
            ['Part I: Unseen Reading', '70 נק׳', 'שאלות רב-ברירה ושאלות פתוחות קצרות (אין להעתיק מיותר)'],
            ['Part II: Lexical Knowledge', '30 נק׳', 'שליטה במילות Band III (התאמה להקשר / צירופים)'],
          ],
        },
        examples: [
          { en: 'Teachers must demonstrate patience when guiding beginners.', he: 'מורים חייבים להפגין סבלנות כשהם מנחים מתחילים (demonstrate = פועל בסיס).', highlight: 'demonstrate' },
        ],
        commonMistakes: [
          { wrong: 'בחירת מילה עם משמעות דומה אך בחלק דיבר שגוי (למשל significance במקום significant).', right: 'לזהות קודם אם החסר במשפט הוא תואר, פועל או שם עצם.', reasonHe: 'בחלק ה-30 נקודות בודקים גם דקדוק-מילה בהקשר.' },
        ],
      },
      standard: {
        summaryHe: 'בפרק ההבנה (70 נק׳) נמנעים משתי מלכודות: תשובות כלליות מדי והעתקת שורה שלמה שאינה עונה ישירות לשאלה.',
        explanationEn: 'Answer open-ended Module E questions concisely using exact facts from the relevant paragraph without irrelevant lifting.',
        supportNotesHe: [
          'שימו לב למילת השאלה: Give TWO reasons = חייבים לתת בדיוק שתי סיבות שונות!',
          'שלטו במילות קישור של סיבה/תוצאה (due to, as a result, despite).',
        ],
        examples: [
          { en: 'Due to rising temperatures, organizers moved the ceremony indoors.', he: 'עקב עליית הטמפרטורות, המארגנים העבירו את הטקס פנימה.', highlight: 'Due to' },
        ],
        commonMistakes: [
          { wrong: 'Due to it rained, we stayed home.', right: 'Due to the rain, we stayed home.', reasonHe: 'אחרי due to יבוא שם עצם, לא משפט עם פועל.' },
        ],
      },
      advanced: {
        summaryHe: 'הבחנה דקה בין מילים מבלבלות ב-Band III (economic / economical, affect / effect, approach / reach) ושליטה בצירופים (collocations & phrasal verbs).',
        explanationEn: 'Master Band III collocations, multi-meaning words (maintain, approach, address), and subtle lexical distractors.',
        supportNotesHe: ['למילים רבות ב-Band III יש שתי משמעויות (למשל maintain = לתחזק וגם לטעון; address = לפנות אל / לטפל בבעיה).'],
        examples: [
          { en: 'Critics maintain that screen breaks significantly improve reading stamina.', he: 'מבקרים טוענים שהפסקות מסך משפרות משמעותית סיבולת קריאה.', highlight: 'maintain' },
        ],
        commonMistakes: [
          { wrong: 'This change will effect our schedule.', right: 'This change will affect our schedule.', reasonHe: 'affect = להשפיע (פועל), effect = השפעה/תוצאה (שם עצם).' },
        ],
      },
    },
    guidedPractice: {
      foundation: [
        { id: 'gp-me-f1', type: 'mcq', promptHe: 'התאימו מילה מ-Band III למשפט:', promptEn: 'Lack of sleep can have serious ___ for concentration.', options: ['consequences', 'approaches', 'evidences', 'policies'], correctAnswer: 'consequences', explanationHe: 'consequences = השלכות/תוצאות (לרוב שליליות או חשובות).', errorCategory: 'vocabulary_gap', hintHe: 'איזו מילה פירושה "השלכות"?' },
        { id: 'gp-me-f2', type: 'fill_blank', promptHe: 'השלימו צירוף מ-Band III (cope):', promptEn: 'Deep breathing helps teenagers ___ with exam pressure.', correctAnswer: 'cope', explanationHe: 'cope with = להתמודד עם.', errorCategory: 'vocabulary_gap', hintHe: 'פועל שמתחבר תמיד ל-with במשמעות התמודדות.' },
      ],
      standard: [
        { id: 'gp-me-s1', type: 'mcq', promptHe: 'בחרו את חלק הדיבר הנכון:', promptEn: 'There has been a ___ drop in plastic waste this year.', options: ['significantly', 'significance', 'significant', 'signify'], correctAnswer: 'significant', explanationHe: 'לפני שם העצם drop נדרש תואר (adjective) → significant.', errorCategory: 'rule_application', hintHe: 'a ___ drop (תואר לפני שם עצם).' },
        { id: 'gp-me-s2', type: 'error_correction', promptHe: 'תקנו את השימוש ב-due to:', promptEn: 'The workshop succeeded due to every participant cooperated.', correctAnswer: 'The workshop succeeded because every participant cooperated.', acceptedAlternatives: ['The workshop succeeded due to the cooperation of every participant.'], explanationHe: 'אחרי due to יבוא שם עצם; לפני משפט שלם משתמשים ב-because.', errorCategory: 'rule_gap', hintHe: 'החליפו ל-because או לשם עצם.' },
      ],
      advanced: [
        { id: 'gp-me-a1', type: 'mcq', promptHe: 'בחרו משמעות מתאימה בהקשר אקדמי:', promptEn: 'In paragraph 2, "The researchers address this concern by..." means they:', options: ['write a home address on an envelope', 'deal with and respond to the concern', 'ignore the concern', 'criticize the readers'], correctAnswer: 'deal with and respond to the concern', explanationHe: 'address a concern = לטפל בחשש / להתייחס לבעיה.', errorCategory: 'vocabulary_gap', hintHe: 'משמעות שנייה של address כפועל.' },
      ],
    },
    finalQuiz: {
      foundation: [
        { id: 'fq-me-f1', type: 'mcq', promptHe: 'מהו מבנה שאלון E (16471)?', promptEn: 'How are points divided in Module E (16471)?', options: ['100% Essay', '70 pts Unseen Reading + 30 pts Lexical Knowledge', '50 pts Speaking + 50 pts Literature', '100% Listening'], correctAnswer: '70 pts Unseen Reading + 30 pts Lexical Knowledge', explanationHe: 'לפי חוברת 5 יח״ל: 70 נק׳ Unseen + 30 נק׳ אוצר מילים.', errorCategory: 'rule_gap', hintHe: '70 + 30.' },
        { id: 'fq-me-f2', type: 'fill_blank', promptHe: 'השלימו מ-Band III (advantage):', promptEn: 'Students should take ___ of free online practice tools.', correctAnswer: 'advantage', explanationHe: 'take advantage of = להפיק תועלת מ-.', errorCategory: 'vocabulary_gap', hintHe: 'take ___ of.' },
        { id: 'fq-me-f3', type: 'mcq', promptHe: 'בחרו:', promptEn: 'New studies ___ that short breaks boost memory.', options: ['demonstrate', 'postpone', 'criticize', 'depend'], correctAnswer: 'demonstrate', explanationHe: 'demonstrate = להוכיח/להדגים.', errorCategory: 'vocabulary_gap', hintHe: 'מוכיחים.' },
        { id: 'fq-me-f4', type: 'fill_blank', promptHe: 'השלימו:', promptEn: 'In addition ___ the main text, review the vocabulary box.', correctAnswer: 'to', explanationHe: 'הצירוף הוא In addition TO.', errorCategory: 'rule_application', hintHe: 'מילת יחס קבועה.' },
        { id: 'fq-me-f5', type: 'mcq', promptHe: 'בחרו משמעות של "maintain":', promptEn: 'To "maintain a balance" means to:', options: ['destroy it', 'keep it steady', 'forget it', 'hide it'], correctAnswer: 'keep it steady', explanationHe: 'maintain = לשמור על / לתחזק.', errorCategory: 'vocabulary_gap', hintHe: 'לשמור על איזון.' },
      ],
      standard: [
        { id: 'fq-me-s1', type: 'mcq', promptHe: 'בחרו:', promptEn: 'The school adopted a fresh ___ to teaching writing.', options: ['approach', 'evidence', 'factor', 'consequence'], correctAnswer: 'approach', explanationHe: 'approach to = גישה אל.', errorCategory: 'vocabulary_gap', hintHe: 'גישה.' },
        { id: 'fq-me-s2', type: 'fill_blank', promptHe: 'השלימו (effect / affect):', promptEn: 'Screen time at night can ___ (effect / affect) sleep quality.', correctAnswer: 'affect', explanationHe: 'אחרי can נדרש פועל → affect.', errorCategory: 'vocabulary_gap', hintHe: 'פועל!' },
        { id: 'fq-me-s3', type: 'error_correction', promptHe: 'תקנו:', promptEn: 'We need to approach to the issue calmly.', correctAnswer: 'We need to approach the issue calmly.', explanationHe: 'כפועל, approach לא מקבל to אחריו.', errorCategory: 'rule_application', hintHe: 'מחקו את ה-to השני.' },
        { id: 'fq-me-s4', type: 'mcq', promptHe: 'בחרו מילה שמשמעותה "לזהות/לגלות פתרון":', promptEn: 'It took an hour to ___ what caused the software glitch.', options: ['figure out', 'take over', 'give in', 'turn down'], correctAnswer: 'figure out', explanationHe: 'figure out = לפענח/להבין.', errorCategory: 'vocabulary_gap', hintHe: 'Phrasal verb.' },
        { id: 'fq-me-s5', type: 'fill_blank', promptHe: 'השלימו מילת קישור:', promptEn: '___ to heavy fog, all morning flights were delayed.', correctAnswer: 'Due', acceptedAlternatives: ['Owing'], explanationHe: 'Due to + שם עצם.', errorCategory: 'vocabulary_gap', hintHe: 'מתחיל ב-D.' },
      ],
      advanced: [
        { id: 'fq-me-a1', type: 'mcq', promptHe: 'בחרו נרדפת מדויקת בהקשר:', promptEn: '"The change was deliberate rather than accidental." Here, "deliberate" means:', options: ['careless', 'intentional / planned', 'temporary', 'expensive'], correctAnswer: 'intentional / planned', explanationHe: 'הניגוד ל-accidental הוא מכוון/מתוכנן (deliberate).', errorCategory: 'vocabulary_gap', hintHe: 'ניגוד ל"במקרה".' },
        { id: 'fq-me-a2', type: 'fill_blank', promptHe: 'השלימו (considerable / considerate):', promptEn: 'She made ___ (considerable / considerate) progress in writing.', correctAnswer: 'considerable', explanationHe: 'considerable = ניכר/משמעותי; considerate = מתחשב.', errorCategory: 'vocabulary_gap', hintHe: 'התקדמות ניכרת.' },
        { id: 'fq-me-a3', type: 'error_correction', promptHe: 'תקנו:', promptEn: 'The researchers pointed out that regular review has a positive affect on scores.', correctAnswer: 'The researchers pointed out that regular review has a positive effect on scores.', acceptedAlternatives: ['effect'], explanationHe: 'אחרי a positive נדרש שם עצם → effect.', errorCategory: 'vocabulary_gap', hintHe: 'שם עצם = effect.' },
        { id: 'fq-me-a4', type: 'mcq', promptHe: 'בחרו:', promptEn: 'Several ___ contributed to the success of the pilot.', options: ['factors', 'factories', 'factions', 'fictions'], correctAnswer: 'factors', explanationHe: 'factors = גורמים.', errorCategory: 'vocabulary_gap', hintHe: 'גורמים תורמים.' },
        { id: 'fq-me-a5', type: 'short_answer', promptHe: 'כתבו משפט אחד המשלב שתי מילים מ-Band III (למשל significant + consequence):', promptEn: 'Write one sentence using at least two Band III words (e.g., approach, demonstrate, significant, cope with).', correctAnswer: 'This approach demonstrates a significant improvement in how students cope with exams.', acceptedAlternatives: ['significant', 'approach', 'demonstrate', 'consequence', 'cope'], explanationHe: 'בדקו התאמת חלקי דיבר ומשמעות.', errorCategory: 'writing_mechanics', hintHe: 'השתמשו ב-demonstrate / significant.' },
      ],
    },
    worksheets: {
      foundation: {
        titleHe: 'דף עבודה: אוצר מילים Band III (הכנה ל-Module E)',
        instructionsHe: 'השלימו מהרשימה ושימו לב לחלקי הדיבר.',
        questions: [
          { id: 'ws-me-f1', typeLabelHe: 'מחסן מילים', instructionHe: 'השלימו:', wordBank: ['consequences', 'cope', 'demonstrate', 'approach'], questionEn: '1. Every decision has ___, so think carefully.', answerEn: 'consequences' },
          { id: 'ws-me-f2', typeLabelHe: 'צירוף', instructionHe: 'השלימו:', questionEn: '2. Music helps me ___ with stress.', answerEn: 'cope' },
          { id: 'ws-me-f3', typeLabelHe: 'פועל', instructionHe: 'השלימו:', questionEn: '3. The results ___ that daily review works.', answerEn: 'demonstrate' },
          { id: 'ws-me-f4', typeLabelHe: 'שם עצם', instructionHe: 'השלימו:', questionEn: '4. We need a new ___ to vocabulary learning.', answerEn: 'approach' },
          { id: 'ws-me-f5', typeLabelHe: 'כתיבה', instructionHe: 'כתבו משפט עם take advantage of:', questionEn: '5. __________________________________________', answerEn: 'תשובה פתוחה.' },
        ],
      },
      standard: {
        titleHe: 'דף עבודה: דיוק לקסיקלי ל-Module E (16471)',
        instructionsHe: 'בחרו את חלק הדיבר הנכון ותקנו.',
        questions: [
          { id: 'ws-me-s1', typeLabelHe: 'חלק דיבר', instructionHe: 'בחרו:', questionEn: '1. There was a (significant / significantly) rise in scores.', answerEn: 'significant' },
          { id: 'ws-me-s2', typeLabelHe: 'Due to', instructionHe: 'תקנו:', questionEn: '2. Due to it was noisy, we moved rooms.', answerEn: 'Because it was noisy, we moved rooms.' },
          { id: 'ws-me-s3', typeLabelHe: 'affect/effect', instructionHe: 'השלימו:', questionEn: '3. Lack of sleep can ___ (affect / effect) memory.', answerEn: 'affect' },
          { id: 'ws-me-s4', typeLabelHe: 'Phrasal verb', instructionHe: 'השלימו:', questionEn: '4. Can you ___ out why the file won’t open?', answerEn: 'figure' },
          { id: 'ws-me-s5', typeLabelHe: 'יישום', instructionHe: 'הסבירו מדוע אסור להעתיק פסקה שלמה ב-Unseen:', questionEn: '5. __________________________________________', answerEn: 'תשובה ממוקדת נדרשת לפי מחוון Module E.' },
        ],
      },
      advanced: {
        titleHe: 'דף עבודה מתקדם: מילים מבלבלות ו-Collocations ב-Band III',
        instructionsHe: 'תקנו והבחין בין משמעויות.',
        questions: [
          { id: 'ws-me-a1', typeLabelHe: 'הבחנה', instructionHe: 'considerable / considerate:', questionEn: '1. She gave ___ thought to the feedback.', answerEn: 'considerable' },
          { id: 'ws-me-a2', typeLabelHe: 'איות', instructionHe: 'שם עצם של maintain:', questionEn: '2. Regular ___ (maintain) prevents system errors.', answerEn: 'maintenance' },
          { id: 'ws-me-a3', typeLabelHe: 'approach', instructionHe: 'תקנו:', questionEn: '3. Let’s approach to the problem logically.', answerEn: 'Let’s approach the problem logically.' },
          { id: 'ws-me-a4', typeLabelHe: 'הקשר', instructionHe: 'פרשו "maintain that":', questionEn: '4. "Critics maintain that screens reduce focus."', answerEn: 'argue / claim' },
          { id: 'ws-me-a5', typeLabelHe: 'כתיבה', instructionHe: 'כתבו 2 משפטים עם deliberate ו-factor:', questionEn: '5. __________________________________________', answerEn: 'תשובה פתוחה.' },
        ],
      },
    },
  },
  {
    id: 'unit-module-g-opinion-essay',
    titleHe: 'בגרות 5 יח״ל: שאלון G (קוד 16582) – כתיבת חיבור 120–140 מילים',
    titleEn: '5-Point Bagrut Module G (16582): Formal Essay Writing',
    topicId: 'topic-opinion-essay-g',
    domain: 'writing',
    grades: [10, 11, 12],
    estimatedMinutes: 16,
    cefrLevel: 'B2',
    bagrutTag: 'שאלון 16582 · חיבור = 40 נק׳ מתוך 100 · אורך נדרש: 120–140 מילים',
    source: OFFICIAL_SOURCES.bagrut2025,
    learningObjectiveHe:
      'תלמדו לתכנן ולכתוב חיבור פורמלי לשאלון G העומד בדרישות המחוון הרשמי (תוכן, אוצר מילים, לשון ומכניקה) ובטווח המילים 120–140 ללא הפחתת נקודות על אורך.',
    canDoEn: 'I can plan, draft, and edit a 120–140 word formal Module G essay meeting all rubric criteria.',
    diagnosticQuestions: [
      { id: 'diag-mg-1', questionEn: 'What is the required word count range for a Module G (16582) composition?', options: ['60–80 words', '120–140 words', '250–300 words', 'No minimum'], correctIndex: 1, levelWeight: 'foundation' },
      { id: 'diag-mg-2', questionEn: 'Which opening sentence is most appropriate for a formal Module G opinion essay?', options: ['Hey guys, I wanna talk about phones.', 'In recent years, the role of smartphones in classrooms has sparked intense debate.', 'Phones are cool and stuff.', 'I am writing to tell you my homework.'], correctIndex: 1, levelWeight: 'standard' },
      { id: 'diag-mg-3', questionEn: 'According to Module G rubric expectations, which revision improves Language Use most?', options: ['Replacing "good" with "great!!!"', 'Combining two choppy sentences using a relative clause or subordinator', 'Adding emojis', 'Writing 95 words instead of 130'], correctIndex: 1, levelWeight: 'advanced' },
    ],
    explanations: {
      foundation: {
        summaryHe: 'חלק II בשאלון G (קוד 16582) שווה 40 נקודות! עליכם לכתוב חיבור באורך 120–140 מילים (כ-4 פסקאות קצרות). כתיבה מתחת ל-120 מילים גוררת הורדת נקודות אוטומטית.',
        explanationEn: 'Structure: Intro (25–30 words) → Body 1 (35–40 words) → Body 2 (35–40 words) → Conclusion (20–25 words). Total: 120–140 words.',
        supportNotesHe: [
          'שמרו על טון פורמלי: אל תכתבו קיצורים (don’t → do not, can’t → cannot) ואל תכתבו סלנג (kids, gonna, a lot of stuff).',
          'המחוון הרשמי בודק 4 תחומים: תוכן (Content), אוצר מילים (Vocabulary), שימוש בלשון (Language Use) ומכניקה (Mechanics — כתיב ופיסוק).',
        ],
        examples: [
          { en: 'In my opinion, volunteering should be encouraged rather than forced for two main reasons.', he: 'משפט תזה ברור שמנחה את הקורא מה יוצג בשתי פסקאות הגוף.', highlight: 'for two main reasons' },
        ],
        commonMistakes: [
          { wrong: 'כתיבת חיבור של 95 מילים כדי "לא לטעות".', right: 'לכתוב 125–135 מילים עם דוגמאות מפותחות.', reasonHe: 'כתיבה מתחת ל-120 מילים מורידה נקודות לפי סולם הקנסות של משרד החינוך.' },
        ],
      },
      standard: {
        summaryHe: 'בפסקאות הגוף אל תסתפקו בטענה כללית — פתחו כל נימוק לפי נוסחת P.E.E: Point (טענה), Explanation (הסבר), Example (דוגמה).',
        explanationEn: 'Develop each body paragraph with a clear topic sentence, explanation, and concrete example—avoid repeating the intro in different words.',
        supportNotesHe: [
          'השתמשו במילות קישור של פתיחת פסקה: First and foremost, Furthermore, On the other hand, Consequently, In conclusion.',
        ],
        examples: [
          { en: 'First and foremost, mandatory service may reduce genuine motivation. For example, students who feel pressured often complete hours minimally without engaging with the community.', he: 'דוגמה לפסקת גוף מפותחת ומדויקת.', highlight: 'First and foremost ... For example,' },
        ],
        commonMistakes: [
          { wrong: 'לסיים את הסיכום בהצגת רעיון חדש לגמרי.', right: 'לנסח מחדש את העמדה במילים אחרות ולהוסיף מסקנה מסכמת.', reasonHe: 'פסקת הסיום מסכמת את הטיעונים שכבר הוצגו.' },
        ],
      },
      advanced: {
        summaryHe: 'להגעה לניקוד מלא ב-Language Use ו-Vocabulary שלבו מבנים מורכבים (סביל, פסוקית לא-מגדירה, תנאי, ויתור) ומילות Band III מדויקות בלי להכביד או לסרבל.',
        explanationEn: 'Aim for natural syntactic variety (complex clauses, passive, concessives) and precise Band III lexis while keeping every sentence clear.',
        supportNotesHe: [
          'השאירו 3 דקות בסוף לבדיקת 4 דברים: ספירת מילים (120–140), התאמת נושא-פועל, ביטול קיצורים (it’s → it is), ופיסוק.',
        ],
        examples: [
          { en: 'Although automated tools accelerate grading, human teachers, who understand emotional nuance, remain irreplaceable.', he: 'שילוב טבעי של Although + פסוקית לא-מגדירה + אוצר מילים גבוה.', highlight: 'Although ... , who ...,' },
        ],
        commonMistakes: [
          { wrong: 'הוספת מילים נדירות באופן שגוי דקדוקית.', right: 'בחירת מילות Band III מדויקות שהוכחו בהקשר (significant, implement, consequence).', reasonHe: 'דיוק גובר על ניפוח מלאכותי.' },
        ],
      },
    },
    guidedPractice: {
      foundation: [
        { id: 'gp-mg-f1', type: 'mcq', promptHe: 'איזה משפט מתאים לחיבור רשמי ב-Module G?', promptEn: 'Choose the formal sentence:', options: ['I don’t think kids should use phones.', 'I do not believe students should use smartphones during lessons.', 'Phones are super annoying in class!', 'Gonna explain why phones are bad.'], correctAnswer: 'I do not believe students should use smartphones during lessons.', explanationHe: 'ללא קיצורים (do not) וללא סלנג (kids, super).', errorCategory: 'writing_mechanics', hintHe: 'בלי קיצורים ובלי סלנג.' },
        { id: 'gp-mg-f2', type: 'fill_blank', promptHe: 'השלימו ביטוי קישור לסיום:', promptEn: 'In ___, schools should balance digital tools with printed reading.', correctAnswer: 'conclusion', explanationHe: 'In conclusion, ...', errorCategory: 'vocabulary_gap', hintHe: 'In ___ (סיכום).' },
      ],
      standard: [
        { id: 'gp-mg-s1', type: 'error_correction', promptHe: 'תקנו את המשלב הלא-פורמלי:', promptEn: 'Kids can’t focus when there’s tons of noise.', correctAnswer: 'Students cannot focus when there is excessive noise.', acceptedAlternatives: ['Students cannot focus when there is a lot of noise.'], explanationHe: 'kids → students, can’t → cannot, there’s → there is, tons of → excessive / a great deal of.', errorCategory: 'writing_mechanics', hintHe: 'החליפו קיצורים וסלנג.' },
      ],
      advanced: [
        { id: 'gp-mg-a1', type: 'transformation', promptHe: 'שדרגו למשפט מורכב עם Although:', promptEn: 'Original: Homework takes time. It reinforces key concepts.', correctAnswer: 'Although homework takes time, it reinforces key concepts.', explanationHe: 'חיבור מנוגד יוצר זרימה תחבירית ברמת B2.', errorCategory: 'writing_mechanics', hintHe: 'התחילו ב-Although.' },
      ],
    },
    finalQuiz: {
      foundation: [
        { id: 'fq-mg-f1', type: 'mcq', promptHe: 'מהו טווח המילים הנדרש ב-Module G?', promptEn: 'What is the target length in Module G?', options: ['50–70 words', '120–140 words', '200–250 words', '30–40 words'], correctAnswer: '120–140 words', explanationHe: '120–140 מילים לפי חוברת ההערכה.', errorCategory: 'rule_gap', hintHe: 'מאה עשרים עד מאה ארבעים.' },
        { id: 'fq-mg-f2', type: 'mcq', promptHe: 'מה שווה החיבור מתוך שאלון G?', promptEn: 'How many points is the essay worth in Module G?', options: ['20 points', '30 points', '40 points', '50 points'], correctAnswer: '40 points', explanationHe: 'Unseen = 60 נק׳, חיבור = 40 נק׳.', errorCategory: 'rule_gap', hintHe: '60 + 40 = 100.' },
        { id: 'fq-mg-f3', type: 'error_correction', promptHe: 'תקנו קיצורים למשלב פורמלי:', promptEn: 'It’s clear that teenagers don’t sleep enough.', correctAnswer: 'It is clear that teenagers do not sleep enough.', explanationHe: 'It’s → It is, don’t → do not.', errorCategory: 'writing_mechanics', hintHe: 'פתחו את הקיצורים.' },
        { id: 'fq-mg-f4', type: 'fill_blank', promptHe: 'השלימו פתיחת נימוק ראשון:', promptEn: 'First and ___, students need quiet spaces.', correctAnswer: 'foremost', explanationHe: 'First and foremost, ...', errorCategory: 'vocabulary_gap', hintHe: 'ביטוי קבוע.' },
        { id: 'fq-mg-f5', type: 'mcq', promptHe: 'מה עושים בפסקת הסיום?', promptEn: 'What belongs in the conclusion?', options: ['A completely new unrelated topic', 'Restating your main view and summarizing briefly', 'Counting the words aloud', 'Asking the grader a personal question'], correctAnswer: 'Restating your main view and summarizing briefly', explanationHe: 'סיכום ברור ותמציתי של העמדה.', errorCategory: 'rule_gap', hintHe: 'סגירת מעגל.' },
      ],
      standard: [
        { id: 'fq-mg-s1', type: 'mcq', promptHe: 'איזה מרכיב אינו חלק ממחוון החיבור הרשמי?', promptEn: 'Which is NOT one of the 4 official Module G essay criteria?', options: ['Content', 'Vocabulary', 'Language Use & Mechanics', 'Handwriting Speed'], correctAnswer: 'Handwriting Speed', explanationHe: 'המחוון בודק Content, Vocabulary, Language Use, Mechanics.', errorCategory: 'rule_gap', hintHe: 'מה אינו נמדד?' },
        { id: 'fq-mg-s2', type: 'fill_blank', promptHe: 'השלימו מילת קישור תוצאה:', promptEn: 'Schools reduced plastic bottles. ___, campus waste fell by 40%.', correctAnswer: 'Consequently', acceptedAlternatives: ['Therefore', 'As a result'], explanationHe: 'סיבה ותוצאה פורמלית.', errorCategory: 'vocabulary_gap', hintHe: 'לפיכך / כתוצאה מכך.' },
        { id: 'fq-mg-s3', type: 'error_correction', promptHe: 'תקנו Run-on sentence:', promptEn: 'Reading broadens horizons, moreover it sharpens focus.', correctAnswer: 'Reading broadens horizons; moreover, it sharpens focus.', acceptedAlternatives: ['Reading broadens horizons. Moreover, it sharpens focus.'], explanationHe: 'לפני moreover שמים נקודה או נקודה-פסיק, ואחריו פסיק.', errorCategory: 'writing_mechanics', hintHe: 'Comma splice.' },
        { id: 'fq-mg-s4', type: 'mcq', promptHe: 'שדרוג אוצר מילים:', promptEn: 'Which replacement best elevates "a big problem" in Module G?', options: ['a mega problem', 'a significant challenge', 'a super bad thing', 'a huge stuff'], correctAnswer: 'a significant challenge', explanationHe: 'צירוף מדויק מ-Band III.', errorCategory: 'vocabulary_gap', hintHe: 'Band III.' },
        { id: 'fq-mg-s5', type: 'short_answer', promptHe: 'כתבו משפט פתיחה (Hook + Thesis) לחיבור על עבודה התנדבותית:', promptEn: 'Write a 1–2 sentence introduction on whether school volunteering should be mandatory.', correctAnswer: 'While community service teaches empathy, forcing students to volunteer may weaken their motivation. Therefore, schools should encourage rather than require it.', acceptedAlternatives: ['volunteering', 'volunteer', 'community'], explanationHe: 'פתיחה מציגה את הדיון ועמדה ברורה.', errorCategory: 'writing_mechanics', hintHe: 'הציגו את הנושא ועמדתכם.' },
      ],
      advanced: [
        { id: 'fq-mg-a1', type: 'mcq', promptHe: 'בחרו את פסקת הגוף האיכותית ביותר:', promptEn: 'Which sentence best exemplifies P.E.E (Point, Explanation, Example)?', options: [
          'Sports are good. Everybody likes sports. Sports are fun.',
          'Team sports cultivate lifelong collaboration. By coordinating plays under pressure, students learn to trust peers—for instance, resolving conflicts during a school tournament.',
          'I love basketball and my friend loves tennis.',
          'In conclusion, sports are very important.',
        ], correctAnswer: 'Team sports cultivate lifelong collaboration. By coordinating plays under pressure, students learn to trust peers—for instance, resolving conflicts during a school tournament.', explanationHe: 'כוללת טענה, הסבר מנגנון ודוגמה קונקרטית.', errorCategory: 'writing_mechanics', hintHe: 'חפשו טענה + הסבר + דוגמה.' },
        { id: 'fq-mg-a2', type: 'error_correction', promptHe: 'תקנו תקלת פיסוק וזיקה:', promptEn: 'Teenagers that sleep less, often struggle in morning classes.', correctAnswer: 'Teenagers who sleep less often struggle in morning classes.', explanationHe: 'אין פסיק בודד בין הנושא לפועל (struggle).', errorCategory: 'writing_mechanics', hintHe: 'בדקו את הפסיק המיותר.' },
        { id: 'fq-mg-a3', type: 'fill_blank', promptHe: 'השלימו פתיחת הסתייגות פורמלית:', promptEn: '___ critics worry about screen fatigue, well-designed apps personalize pace.', correctAnswer: 'While', acceptedAlternatives: ['Although'], explanationHe: 'While / Although.', errorCategory: 'vocabulary_gap', hintHe: 'אמנם...' },
        { id: 'fq-mg-a4', type: 'mcq', promptHe: 'איזה תיקון דקדוקי נחוץ?', promptEn: 'What needs fixing in: "On the one hand, online study is flexible. On the second hand, it requires discipline."?', options: ['Nothing', 'Change "On the second hand" to "On the other hand"', 'Remove "flexible"', 'Add an exclamation mark'], correctAnswer: 'Change "On the second hand" to "On the other hand"', explanationHe: 'הביטוי הקבוע הוא תמיד On the other hand (לעולם לא second hand).', errorCategory: 'vocabulary_gap', hintHe: 'ביטוי קבוע.' },
        { id: 'fq-mg-a5', type: 'short_answer', promptHe: 'כתבו משפט סיום מלוטש לחיבור על למידה עצמאית:', promptEn: 'Write a polished concluding sentence for an essay about independent learning.', correctAnswer: 'To conclude, equipping students with structured self-study habits prepares them for both Bagrut exams and lifelong growth.', acceptedAlternatives: ['to conclude', 'in conclusion', 'to sum up'], explanationHe: 'סיכום בהיר ופורמלי.', errorCategory: 'writing_mechanics', hintHe: 'To conclude, ...' },
      ],
    },
    worksheets: {
      foundation: {
        titleHe: 'דף עבודה: מבנה חיבור Module G (16582)',
        instructionsHe: 'בדקו משלב, מבנה וספירת מילים.',
        questions: [
          { id: 'ws-mg-f1', typeLabelHe: 'פורמליות', instructionHe: 'בטלו קיצורים:', questionEn: '1. Students shouldn’t ignore feedback because it’s helpful.', answerEn: 'Students should not ignore feedback because it is helpful.' },
          { id: 'ws-mg-f2', typeLabelHe: 'משלב', instructionHe: 'שדרגו מילים:', questionEn: '2. Kids get tons of homework every day.', answerEn: 'Students receive a considerable amount of homework daily.' },
          { id: 'ws-mg-f3', typeLabelHe: 'מבנה', instructionHe: 'ציינו כמה פסקאות מומלצות ב-120–140 מילים:', questionEn: '3. Recommended paragraph structure:', answerEn: '4 פסקאות (פתיחה, 2 פסקאות גוף, סיום).' },
          { id: 'ws-mg-f4', typeLabelHe: 'פתיחה', instructionHe: 'כתבו משפט עמדה:', questionEn: '4. Topic: Should school start at 09:00?', answerEn: 'תשובה פתוחה פורמלית.' },
          { id: 'ws-mg-f5', typeLabelHe: 'סיום', instructionHe: 'השלימו:', questionEn: '5. In conclusion, ___________________________________.', answerEn: 'תשובה פתוחה.' },
        ],
      },
      standard: {
        titleHe: 'דף עבודה: פיתוח פסקאות גוף ב-Module G',
        instructionsHe: 'שדרגו נימוקים בעזרת P.E.E.',
        questions: [
          { id: 'ws-mg-s1', typeLabelHe: 'חיבור', instructionHe: 'תקנו:', questionEn: '1. On the second hand, libraries are quiet.', answerEn: 'On the other hand, libraries are quiet.' },
          { id: 'ws-mg-s2', typeLabelHe: 'קישור', instructionHe: 'תקנו פיסוק:', questionEn: '2. Exams measure knowledge, however they cause stress.', answerEn: 'Exams measure knowledge; however, they cause stress.' },
          { id: 'ws-mg-s3', typeLabelHe: 'דוגמה', instructionHe: 'הוסיפו דוגמה קונקרטית לנימוק "Group work builds communication":', questionEn: '3. For instance, ____________________________________.', answerEn: 'תשובה פתוחה עם דוגמה.' },
          { id: 'ws-mg-s4', typeLabelHe: 'Band III', instructionHe: 'החליפו "very important effect":', questionEn: '4. Early practice has a very important effect.', answerEn: 'Early practice has a significant impact.' },
          { id: 'ws-mg-s5', typeLabelHe: 'תכנון', instructionHe: 'כתבו 2 ראשי פרקים לחיבור על לימוד שפות:', questionEn: '5. Body 1: _____________ | Body 2: _____________', answerEn: 'תשובה פתוחה.' },
        ],
      },
      advanced: {
        titleHe: 'דף עבודה מתקדם: ליטוש לשוני ל-40/40 ב-Module G',
        instructionsHe: 'לטשו מבנים תחביריים.',
        questions: [
          { id: 'ws-mg-a1', typeLabelHe: 'שדרוג תחבירי', instructionHe: 'אחדו עם פסוקית זיקה:', questionEn: '1. Critical thinking is vital. It helps readers evaluate news.', answerEn: 'Critical thinking, which helps readers evaluate news, is vital.' },
          { id: 'ws-mg-a2', typeLabelHe: 'ויתור', instructionHe: 'אחדו עם Although:', questionEn: '2. Technology saves time. It cannot replace effort.', answerEn: 'Although technology saves time, it cannot replace effort.' },
          { id: 'ws-mg-a3', typeLabelHe: 'פיסוק', instructionHe: 'תקנו:', questionEn: '3. Students who review daily, retain more words.', answerEn: 'Students who review daily retain more words.' },
          { id: 'ws-mg-a4', typeLabelHe: 'דיוק', instructionHe: 'תקנו:', questionEn: '4. This policy has a positive affect on attendance.', answerEn: 'This policy has a positive effect on attendance.' },
          { id: 'ws-mg-a5', typeLabelHe: 'כתיבה', instructionHe: 'כתבו פסקה בת 45 מילים הכוללת סביל + Band III:', questionEn: '5. __________________________________________', answerEn: 'תשובה פתוחה.' },
        ],
      },
    },
  },
  {
    id: 'unit-cobe-speaking-mediation',
    titleHe: 'דיבור, COBE (16586) וגישור (Mediation) – הצגת דעה, פרויקט ושיח',
    titleEn: 'Speaking, COBE (16586) & Mediation Skills',
    topicId: 'topic-listening-speaking-mediation',
    domain: 'speaking',
    grades: [9, 10, 11, 12],
    estimatedMinutes: 14,
    cefrLevel: 'B1+',
    bagrutTag: 'COBE (16586 — 20% מהציון הסופי ב-5 יח״ל) & Can-Do Mediation',
    source: OFFICIAL_SOURCES.bagrut2025,
    learningObjectiveHe:
      'תכירו את מבנה בחינת ה-COBE המתוקשבת (Parts A, B, C) וארבעת הקריטריונים להערכה (תוכן 50%, אוצר מילים 20%, שטף 15%, דקדוק 15%), ותתרגלו הבעת דעה מנומקת וגישור.',
    canDoEn: 'I can speak fluently for up to a minute on personal topics, projects, and audiovisual prompts, and mediate key information.',
    diagnosticQuestions: [
      { id: 'diag-cobe-1', questionEn: 'Which criterion carries the highest weight (50%) in the 5-point COBE oral exam?', options: ['Pronunciation accent', 'Content (relevance & answering all parts)', 'Speed of speaking', 'Memorizing a script'], correctIndex: 1, levelWeight: 'foundation' },
      { id: 'diag-cobe-2', questionEn: 'What are the three main parts of the COBE exam?', options: ['Grammar, Spelling, Dictation', 'Part A (Personal), Part B (Project), Part C (Audiovisual Clip)', 'Poetry, Drama, Essay', 'Translation only'], correctIndex: 1, levelWeight: 'standard' },
      { id: 'diag-cobe-3', questionEn: 'What does "Mediation" mean in the 2020 English Curriculum?', options: ['Speaking as fast as possible', 'Transferring or summarizing key information clearly so another person understands it', 'Translating word-for-word with no context', 'Silent reading'], correctIndex: 1, levelWeight: 'advanced' },
    ],
    explanations: {
      foundation: {
        summaryHe: 'בדיבור וב-COBE (20% מציון הבגרות ב-5 יח״ל) לא מחפשים מבטא אמריקאי מושלם — 50% מהציון הוא על תוכן מלא ורלוונטי! ענו תמיד על כל חלקי השאלה ותנו דוגמה.',
        explanationEn: 'COBE Scoring: Content 50% · Vocabulary 20% · Fluency 15% · Grammar 15%. Always expand with reasons and examples!',
        supportNotesHe: [
          'הבחינה כוללת 3 חלקים: חלק A (רקע אישי), חלק B (הצגת הפרויקט), חלק C (צפייה בסרטון ומענה על 2 שאלות: תיאור + דעה/ניתוח).',
          'אל תענו "Yes, I liked it" במשפט אחד — פתחו לפי: תשובה ישירה ← סיבה ← דוגמה קצרה.',
        ],
        examples: [
          { en: 'In my opinion, teamwork was the best part of my project because we divided research fairly. For example, I interviewed two teachers.', he: 'תשובה מפותחת ב-3 צעדים: עמדה + נימוק + דוגמה.', highlight: 'because ... For example' },
        ],
        commonMistakes: [
          { wrong: 'לענות במשפט בן 5 מילים ולשתוק 45 שניות.', right: 'להשתמש בתבנית Point → Reason → Example → Reflection.', reasonHe: 'מענה קצר מדי פוגע גם בציון התוכן (50%) וגם בשטף (15%).' },
        ],
      },
      standard: {
        summaryHe: 'גישור (Mediation) הוא מיומנות רשמית ב-Curriculum 2020: תיווך מידע ממאמר, הודעה או שיחה עבור חבר/ה בצורה בהירה וממוקדת.',
        explanationEn: 'Mediation means relaying essential facts, instructions, or viewpoints across texts or speakers clearly.',
        supportNotesHe: ['בחיבור תשובה בעל-פה, השתמשו במילות קישור של דיבור טבעי: To begin with, What stood out was, As a result, Looking back.'],
        examples: [
          { en: 'To summarize the notice for our group, the deadline moved to Thursday, and we only need to submit the outline.', he: 'דוגמה לתיווך מידע ממוקד עבור קבוצה.', highlight: 'To summarize' },
        ],
        commonMistakes: [
          { wrong: 'שינון טקסט שלם בעל-פה שנשמע לא טבעי או לא עונה על השאלה שנשאלה.', right: 'לשמור בנק רעיונות ומילות מפתח מהפרויקט ולהתאים אותם לשאלה המדויקת.', reasonHe: 'מענה לא רלוונטי לשאלה פוגע ישירות ב-50% של ציון התוכן.' },
        ],
      },
      advanced: {
        summaryHe: 'ב-COBE Part C (שאלה 1 תיאורית + שאלה 2 פרשנית/דעה) חברו בין פרטים שראיתם ושמעתם בסרטון לבין מסקנה מנומקת תוך שימוש באוצר מילים מגוון מ-Band III.',
        explanationEn: 'In Part C, combine specific visual/audio observations from the clip with analytical reasoning and Band III vocabulary.',
        supportNotesHe: ['שמרו על קצב דיבור רגוע וברור — עדיף משפט מדויק וברור על דיבור חפוז ובלוע.'],
        examples: [
          { en: 'Based on the clip, the teenager initially struggled to cope with stage fright; however, preparing clear visual aids significantly boosted her confidence.', he: 'תיאור מדויק של תהליך + שימוש ב-cope with ו-significantly.', highlight: 'cope with ... significantly' },
        ],
        commonMistakes: [
          { wrong: 'הבעת דעה אישית בלבד בלי להזכיר מה הופיע בסרטון.', right: 'לעגן את התשובה בפרטים קונקרטיים מהסרטון ("As shown in the clip...").', reasonHe: 'חלק C בודק הבנה של הקטע השמע-חזותי.' },
        ],
      },
    },
    guidedPractice: {
      foundation: [
        { id: 'gp-cb-f1', type: 'mcq', promptHe: 'מהו המשקל של קריטריון התוכן (Content) ב-COBE?', promptEn: 'What percentage of the COBE score comes from Content?', options: ['15%', '20%', '50%', '80%'], correctAnswer: '50%', explanationHe: 'Content = 50%, Vocabulary = 20%, Fluency = 15%, Grammar = 15%.', errorCategory: 'rule_gap', hintHe: 'חצי מהציון!' },
        { id: 'gp-cb-f2', type: 'word_order', promptHe: 'סדרו פתיחת תשובה טובה ל-Part B (פרויקט):', promptEn: 'Order the sentence:', wordBank: ['I chose', 'project,', 'to research', 'For my', 'urban solar power.'], correctAnswer: 'For my project, I chose to research urban solar power.', explanationHe: 'פתיחה ברורה וישירה.', errorCategory: 'writing_mechanics', hintHe: 'For my project,...' },
      ],
      standard: [
        { id: 'gp-cb-s1', type: 'mcq', promptHe: 'איזו תגובה מדגימה גישור (Mediation) מוצלח?', promptEn: 'A friend missed the explanation about Module E. Which response best mediates the info?', options: [
          'Read the 50-page PDF yourself.',
          'Basically, Module E is 75 minutes with no dictionary: 70 points for reading comprehension and 30 for Band III vocabulary.',
          'English is hard.',
          'I forgot my pencil.',
        ], correctAnswer: 'Basically, Module E is 75 minutes with no dictionary: 70 points for reading comprehension and 30 for Band III vocabulary.', explanationHe: 'גישור יעיל מעביר את המידע החיוני בצורה בהירה ומאורגנת.', errorCategory: 'reading_comprehension', hintHe: 'איזו תשובה עוזרת לחבר להבין את העיקר?' },
      ],
      advanced: [
        { id: 'gp-cb-a1', type: 'short_answer', promptHe: 'נסחו משפט פתיחה ל-Part C (המתייחס לקטע וידאו תיאורטי על תלמידים המתנדבים בגינה קהילתית):', promptEn: 'Write 2 sentences answering: "What did you see in the clip, and why is it valuable?"', correctAnswer: 'In the clip, students worked together to plant a community garden. This initiative is valuable because it strengthens teamwork and improves the neighborhood.', acceptedAlternatives: ['clip', 'garden', 'because'], explanationHe: 'מענה לשני חלקי השאלה: תיאור + נימוק.', errorCategory: 'writing_mechanics', hintHe: 'In the clip... This is valuable because...' },
      ],
    },
    finalQuiz: {
      foundation: [
        { id: 'fq-cb-f1', type: 'mcq', promptHe: 'כמה חלקים יש בבחינת ה-COBE?', promptEn: 'How many parts make up the COBE exam?', options: ['1', '2', '3 (Personal, Project, Audiovisual Clip)', '6'], correctAnswer: '3 (Personal, Project, Audiovisual Clip)', explanationHe: 'Part A, Part B, Part C.', errorCategory: 'rule_gap', hintHe: 'A, B, C.' },
        { id: 'fq-cb-f2', type: 'mcq', promptHe: 'מהו משקל ה-COBE בציון הסופי של 5 יח״ל?', promptEn: 'How much is the COBE worth out of the final 5-point English grade?', options: ['10%', '20%', '40%', '50%'], correctAnswer: '20%', explanationHe: 'לפי חוברת 2025: COBE = 20%, Project = 20%, E = 27%, G = 27% (ו-F בהתאם למסלול).', errorCategory: 'rule_gap', hintHe: 'עשרים אחוז.' },
        { id: 'fq-cb-f3', type: 'fill_blank', promptHe: 'השלימו פתיח למתן דוגמה:', promptEn: 'I love basketball; for ___, I practice three times a week.', correctAnswer: 'example', acceptedAlternatives: ['instance'], explanationHe: 'for example / for instance.', errorCategory: 'vocabulary_gap', hintHe: 'לדוגמה.' },
        { id: 'fq-cb-f4', type: 'mcq', promptHe: 'מה עדיף אם שכחתם מילה באמצע הקלטה?', promptEn: 'What should you do if you forget one English word while recording?', options: ['Stop talking completely', 'Say it in Hebrew and quit', 'Paraphrase using simpler English words you know', 'Restart the computer'], correctAnswer: 'Paraphrase using simpler English words you know', explanationHe: 'עקיפה במילים פשוטות שומרת על שטף ותקשורת!', errorCategory: 'rule_gap', hintHe: 'אסטרטגיית תקשורת.' },
        { id: 'fq-cb-f5', type: 'fill_blank', promptHe: 'השלימו סיכום תשובה בעל-פה:', promptEn: 'All in ___, working on this project taught me responsibility.', correctAnswer: 'all', explanationHe: 'All in all = בסך הכול.', errorCategory: 'vocabulary_gap', hintHe: 'All in ___.' },
      ],
      standard: [
        { id: 'fq-cb-s1', type: 'mcq', promptHe: 'מהם שני הקריטריונים הנוספים ב-COBE (מלבד Content 50% ו-Vocabulary 20%)?', promptEn: 'Which pair completes the COBE rubric (15% + 15%)?', options: ['Fluency and Grammar/Accuracy', 'Handwriting and Reading speed', 'Spelling and Drawing', 'Translation and Literature'], correctAnswer: 'Fluency and Grammar/Accuracy', explanationHe: 'Fluency 15% + Grammar 15%.', errorCategory: 'rule_gap', hintHe: 'שטף ודקדוק.' },
        { id: 'fq-cb-s2', type: 'mcq', promptHe: 'מה בודק Part B?', promptEn: 'What do you discuss in COBE Part B?', options: ['A random cartoon', 'Your high school English research project', 'Grammar tables', 'A weather forecast'], correctAnswer: 'Your high school English research project', explanationHe: 'חלק B עוסק בפרויקט האנגלית.', errorCategory: 'rule_gap', hintHe: 'Project.' },
        { id: 'fq-cb-s3', type: 'fill_blank', promptHe: 'השלימו תיאור גישור:', promptEn: 'To put it ___, the article warns against multitasking.', correctAnswer: 'simply', acceptedAlternatives: ['briefly'], explanationHe: 'To put it simply / briefly.', errorCategory: 'vocabulary_gap', hintHe: 'בפשטות.' },
        { id: 'fq-cb-s4', type: 'error_correction', promptHe: 'תקנו משפט מדובר שכיח אצל ישראלים:', promptEn: 'I am very agree with the speaker.', correctAnswer: 'I strongly agree with the speaker.', acceptedAlternatives: ['I completely agree with the speaker.', 'I agree with the speaker.'], explanationHe: 'agree הוא פועל — לא שמים לפניו am! ואומרים strongly agree (לא very agree).', errorCategory: 'rule_gap', hintHe: 'בלי am ובלי very לפני agree.' },
        { id: 'fq-cb-s5', type: 'short_answer', promptHe: 'הכינו 2 משפטים להצגת ממצא מפתיע בפרויקט (Part B):', promptEn: 'Write 2 spoken-style sentences sharing a surprising finding from a project.', correctAnswer: 'What surprised me most during my research was how much sleep affects memory. As a result, I started sleeping earlier myself.', acceptedAlternatives: ['surprised', 'project', 'research', 'finding'], explanationHe: 'תשובה מפותחת ואישית.', errorCategory: 'writing_mechanics', hintHe: 'What surprised me most was...' },
      ],
      advanced: [
        { id: 'fq-cb-a1', type: 'mcq', promptHe: 'כיצד תמנעו מהפסקות ארוכות ו-"ehhh" בהקלטה?', promptEn: 'Which spoken filler sounds natural when organizing a thought?', options: ['Silent pause for 15 seconds', '"That’s an interesting question; let me think for a moment..."', 'Speaking in Hebrew', 'Repeating "yes yes yes"'], correctAnswer: '"That’s an interesting question; let me think for a moment..."', explanationHe: 'קניית זמן טבעית באנגלית שומרת על שטף.', errorCategory: 'rule_gap', hintHe: 'תגובה טבעית.' },
        { id: 'fq-cb-a2', type: 'error_correction', promptHe: 'תקנו טעות דיבור קלאסית:', promptEn: 'It depend on how much time do we have.', correctAnswer: 'It depends on how much time we have.', explanationHe: 'It + depends (חובה s!), ובשאלה משובצת "how much time we have" ללא do.', errorCategory: 'rule_application', hintHe: '2 טעויות קטנות במשפט.' },
        { id: 'fq-cb-a3', type: 'fill_blank', promptHe: 'השלימו ביטוי השוואת צדדים:', promptEn: 'On the ___ hand, remote learning offers flexibility; on the other hand, it reduces interaction.', correctAnswer: 'one', explanationHe: 'On the one hand..., on the other hand...', errorCategory: 'vocabulary_gap', hintHe: 'one.' },
        { id: 'fq-cb-a4', type: 'mcq', promptHe: 'ב-Part C, אם המשימה כוללת 2 שאלות בסרטון, מה חובה לעשות?', promptEn: 'In Part C, how should you handle the two prompts after watching the clip?', options: ['Answer only the opinion question', 'Address both the descriptive and analytical/opinion prompts thoroughly', 'Describe only the colors', 'Read the prompt word-for-word'], correctAnswer: 'Address both the descriptive and analytical/opinion prompts thoroughly', explanationHe: 'קריטריון התוכן (50%) דורש מענה על כל חלקי המשימה.', errorCategory: 'rule_gap', hintHe: 'מענה מלא על שתי השאלות.' },
        { id: 'fq-cb-a5', type: 'short_answer', promptHe: 'תווכו (Mediate) בעל-פה באנגלית לחבר חולה 2 כללים חשובים להגשת עבודה:', promptEn: 'Write 2–3 sentences mediating: "Submit the draft by Sunday 20:00, and include 3 sources."', correctAnswer: 'Hey, just so you know, we need to submit our draft by Sunday at 8:00 PM, and make sure to include at least three sources.', acceptedAlternatives: ['sunday', 'draft', 'sources'], explanationHe: 'מסר בהיר, חברי ומלא.', errorCategory: 'writing_mechanics', hintHe: 'הזכירו יום, שעה ומקורות.' },
      ],
    },
    worksheets: {
      foundation: {
        titleHe: 'דף הכנה קצר לדיבור ו-COBE',
        instructionsHe: 'תכננו שלד נקודות (לא טקסט לשינון!) לתשובה של דקה.',
        questions: [
          { id: 'ws-cb-f1', typeLabelHe: 'Part A', instructionHe: 'רשמו 3 נקודות על תחביב/חוויה:', questionEn: '1. Topic: _________ | Detail: _________ | Why: _________', answerEn: 'תשובה פתוחה.' },
          { id: 'ws-cb-f2', typeLabelHe: 'פתיח', instructionHe: 'בחרו ביטוי פתיחה:', questionEn: '2. In my opinion / First of all / One experience I remember...', answerEn: 'תשובה פתוחה.' },
          { id: 'ws-cb-f3', typeLabelHe: 'תיקון דיבור', instructionHe: 'תקנו:', questionEn: '3. I am agree with you.', answerEn: 'I agree with you.' },
          { id: 'ws-cb-f4', typeLabelHe: 'מחוון', instructionHe: 'מהו משקל התוכן ב-COBE?', questionEn: '4. Content weight in COBE = ___%', answerEn: '50%' },
          { id: 'ws-cb-f5', typeLabelHe: 'תרגול', instructionHe: 'כתבו משפט סיום:', questionEn: '5. Overall, _________________________________________.', answerEn: 'תשובה פתוחה.' },
        ],
      },
      standard: {
        titleHe: 'דף תכנון ל-COBE Part B (פרויקט) וגישור',
        instructionsHe: 'הכינו תבנית הצגה לפרויקט האישי.',
        questions: [
          { id: 'ws-cb-s1', typeLabelHe: 'שאלת מחקר', instructionHe: 'כתבו במשפט אחד:', questionEn: '1. For my project, I investigated ________________________.', answerEn: 'תשובה פתוחה.' },
          { id: 'ws-cb-s2', typeLabelHe: 'ממצא מפתיע', instructionHe: 'השלימו:', questionEn: '2. What surprised me most was __________________________.', answerEn: 'תשובה פתוחה.' },
          { id: 'ws-cb-s3', typeLabelHe: 'תיקון', instructionHe: 'תקנו:', questionEn: '3. It depend on how much time do we have.', answerEn: 'It depends on how much time we have.' },
          { id: 'ws-cb-s4', typeLabelHe: 'גישור', instructionHe: 'תווכו בקצרה לחבר:', questionEn: '4. Summarize a 2-sentence school notice in 1 clear spoken sentence.', answerEn: 'תשובה פתוחה.' },
          { id: 'ws-cb-s5', typeLabelHe: 'רפלקציה', instructionHe: 'מה למדתם מהתהליך?', questionEn: '5. Looking back, this project taught me _________________.', answerEn: 'תשובה פתוחה.' },
        ],
      },
      advanced: {
        titleHe: 'דף תרגול מתקדם: COBE Part C והעשרה לקסיקלית',
        instructionsHe: 'שדרגו ניסוחים פשוטים לרמת 5 יח״ל.',
        questions: [
          { id: 'ws-cb-a1', typeLabelHe: 'שדרוג', instructionHe: 'החליפו "very big problem":', questionEn: '1. They faced a very big problem.', answerEn: 'They faced a significant challenge.' },
          { id: 'ws-cb-a2', typeLabelHe: 'שדרוג', instructionHe: 'החליפו "I liked it because it was good":', questionEn: '2. I liked the clip because it was good.', answerEn: 'I found the clip compelling because it clearly demonstrated teamwork.' },
          { id: 'ws-cb-a3', typeLabelHe: 'איזון', instructionHe: 'השלימו:', questionEn: '3. On the one hand..., _____________________________.', answerEn: 'on the other hand...' },
          { id: 'ws-cb-a4', typeLabelHe: 'מבנה Part C', instructionHe: 'מה כוללות 2 השאלות בחלק C?', questionEn: '4. Question 1 focuses on _____; Question 2 focuses on _____.', answerEn: 'description / analysis & opinion' },
          { id: 'ws-cb-a5', typeLabelHe: 'תרגול', instructionHe: 'כתבו תשובה של 4 משפטים לדיון על טכנולוגיה בחינוך:', questionEn: '5. __________________________________________', answerEn: 'תשובה פתוחה.' },
        ],
      },
    },
  },
];
