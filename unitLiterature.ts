import type { MicroLearningUnit } from '../types/curriculum';
import { OFFICIAL_SOURCES } from './curriculumMap';

export const LITERATURE_UNIT: MicroLearningUnit = {
  id: 'unit-literature-hots-bridging',
  titleHe: 'ספרות 5 יח״ל (Module F – 16583/16584): מיומנויות HOTS ו-Bridging Text and Context',
  titleEn: '5-Point Literature: HOTS & Bridging Text and Context',
  topicId: 'topic-bagrut-module-f-literature',
  domain: 'bagrut',
  grades: [10, 11, 12],
  estimatedMinutes: 14,
  cefrLevel: 'B2',
  bagrutTag: 'Module F (16583 הערכה פנימית / 16584 חיצוני)',
  source: OFFICIAL_SOURCES.bagrut2025PdfDetail,
  learningObjectiveHe:
    'תלמדו ליישם מיומנויות חשיבה מסדר גבוה (HOTS) בניתוח סיפורים ושירים, ולבנות תשובת Bridging Text and Context בת 80–100 מילים המחברת מידע רקע/ציטוט למשמעות היצירה.',
  canDoEn: 'I can apply Higher-Order Thinking Skills and connect historical or biographical context to literary texts.',
  diagnosticQuestions: [
    { id: 'diag-lit-1', questionEn: 'Which is a Higher-Order Thinking Skill (HOTS) rather than basic recall?', options: ['Naming the main character', 'Explaining Cause and Effect / Uncovering Motives', 'Counting the stanzas', 'Copying line 4'], correctIndex: 1, levelWeight: 'foundation' },
    { id: 'diag-lit-2', questionEn: 'In a "Bridging Text and Context" answer, what are the two essential parts?', options: ['Summary of plot only', 'Explaining the new context/quote + connecting it clearly to specific examples from the text', 'Personal diary entry', 'Vocabulary definitions'], correctIndex: 1, levelWeight: 'standard' },
    { id: 'diag-lit-3', questionEn: 'When answering a HOTS question with "Justify your thinking skill", you should:', options: ['Write the skill name without explanation', 'Show how you used the thinking skill step-by-step using evidence from the text', 'Summarize the ending', 'Translate the title'], correctIndex: 1, levelWeight: 'advanced' },
  ],
  explanations: {
    foundation: {
      summaryHe: 'בספרות 5 יח״ל עוברים משאלות זכירה פשוטות (LOTS: מי? מתי? איפה?) לשאלות חשיבה מסדר גבוה (HOTS: מדוע הדמות פעלה כך? מה הקשר בין סיבה לתוצאה? מה ההבדל בנקודות המבט?).',
      explanationEn: 'LOTS checks basic facts ("What happened?"). HOTS analyzes deeper meaning ("Why did the character act that way?", "What perspective changed?").',
      supportNotesHe: [
        'HOTS מרכזיים: Inferring (הסקה), Cause and Effect (סיבה ותוצאה), Uncovering Motives (חשיפת מניעים), Comparing and Contrasting, Distinguishing Different Perspectives.',
        'כל תשובה ספרותית חייבת לכלול הוכחה/דוגמה מתוך הטקסט!',
      ],
      examples: [
        { en: 'Thinking Skill: Uncovering Motives — The father worked late not out of coldness, but to secure his children’s education.', he: 'זיהוי מניע נסתר של דמות והוכחתו מהעלילה.', highlight: 'Uncovering Motives' },
      ],
      commonMistakes: [
        { wrong: 'לסכם את כל העלילה במקום לענות על שאלת ה-HOTS.', right: 'להשתמש בשפה של מיומנות החשיבה (because, as a result, from her perspective) ולהביא דוגמה ממוקדת.', reasonHe: 'סיכום כללי אינו מזכה בניקוד של HOTS.' },
      ],
    },
    standard: {
      summaryHe: 'שאלת Bridging Text and Context מביאה ציטוט או מידע חדש (למשל רקע היסטורי או ביוגרפי של הסופר/ת) ומבקשת להסביר איך הוא מעמיק את הבנת היצירה (לרוב 80–100 מילים).',
      explanationEn: 'Bridging formula: 1) Explain the quote/new info in your own words → 2) Connect it to 1–2 concrete moments in the text → 3) Conclude how it deepens our understanding.',
      supportNotesHe: ['הימנעו מהעתקת הציטוט שוב ושוב — הסבירו את הרעיון שלו במילים שלכם וחברו לדמות/קונפליקט.'],
      examples: [
        { en: 'This background information helps me understand why the protagonist feared social rejection; in the story, she hides her true background when...', he: 'פתיחת גישור ברורה המחברת רקע לפעולה ביצירה.', highlight: 'helps me understand' },
      ],
      commonMistakes: [
        { wrong: 'התעלמות מהציטוט וכתיבת סיכום רגיל של הסיפור.', right: 'להראות קשר ישיר בין מילות המפתח בציטוט לבין דוגמה ספציפית ביצירה.', reasonHe: 'ללא חיבור מפורש למידע החדש התשובה אינה נחשבת Bridging.' },
      ],
    },
    advanced: {
      summaryHe: 'ניתוח מורכב של Distinguishing Different Perspectives (הבחנה בין נקודות מבט) ושינוי תודעתי של דמות, תוך הקפדה על שימוש ב-Present Simple לתיאור אירועים ספרותיים (Literary Present).',
      explanationEn: 'Use Literary Present Tense when analyzing literature ("In the poem, the speaker reflects..."), integrate HOTS vocabulary naturally, and contrast viewpoints.',
      supportNotesHe: ['בניתוח ספרותי כותבים בזמן הווה (Literary Present), לא בעבר!'],
      examples: [
        { en: 'While the narrator initially perceives her neighbor as distant, her perspective shifts once she discovers his silent acts of generosity.', he: 'תיאור שינוי פרספקטיבה בזמן הווה ספרותי.', highlight: 'perceives ... shifts' },
      ],
      commonMistakes: [
        { wrong: 'מעבר אקראי בין הווה לעבר בעת ניתוח יצירה.', right: 'שמירה על Literary Present לאורך כל תשובת הניתוח.', reasonHe: 'זמן הווה ספרותי הוא מוסכמה אקדמית ברורה ב-Module F.' },
      ],
    },
  },
  guidedPractice: {
    foundation: [
      { id: 'gp-lit-f1', type: 'mcq', promptHe: 'איזו שאלה שייכת ל-HOTS ולא ל-LOTS?', promptEn: 'Which question requires a Higher-Order Thinking Skill?', options: ['What color was the coat?', 'Why did the character choose to hide the letter from her sister?', 'How many chapters are in the story?', 'Where did they live?'], correctAnswer: 'Why did the character choose to hide the letter from her sister?', explanationHe: 'ניתוח מניע נסתר (Uncovering Motives) הוא HOTS.', errorCategory: 'reading_comprehension', hintHe: 'חפשו שאלת "מדוע/מניע".' },
    ],
    standard: [
      { id: 'gp-lit-s1', type: 'word_order', promptHe: 'סדרו פתיחה טובה לשאלת Bridging:', promptEn: 'Order the bridging sentence:', wordBank: ['helps explain', 'The historical context', 'why the family', 'left their village.'], correctAnswer: 'The historical context helps explain why the family left their village.', explanationHe: 'קישור מפורש בין הרקע למעשה ביצירה.', errorCategory: 'writing_mechanics', hintHe: 'The historical context...' },
    ],
    advanced: [
      { id: 'gp-lit-a1', type: 'error_correction', promptHe: 'תקנו ל-Literary Present:', promptEn: 'In the poem, the speaker felt lonely and looked out the window.', correctAnswer: 'In the poem, the speaker feels lonely and looks out the window.', explanationHe: 'בניתוח ספרותי משתמשים בזמן הווה (feels / looks).', errorCategory: 'rule_application', hintHe: 'הפכו להווה פשוט.' },
    ],
  },
  finalQuiz: {
    foundation: [
      { id: 'fq-lit-f1', type: 'mcq', promptHe: 'מהו LOTS?', promptEn: 'What does LOTS check in literature?', options: ['Basic facts and literal comprehension', 'Creative drawing', 'Essay word count', 'Oral accent'], correctAnswer: 'Basic facts and literal comprehension', explanationHe: 'Lower-Order Thinking Skills.', errorCategory: 'rule_gap', hintHe: 'הבנה בסיסית.' },
      { id: 'fq-lit-f2', type: 'mcq', promptHe: 'איזה HOTS בוחן איך דמויות שונות רואות את אותו אירוע?', promptEn: 'Which HOTS examines how different characters view the same event?', options: ['Distinguishing Different Perspectives', 'Scanning', 'Summarizing', 'Alphabetizing'], correctAnswer: 'Distinguishing Different Perspectives', explanationHe: 'הבחנה בין נקודות מבט שונות.', errorCategory: 'vocabulary_gap', hintHe: 'Perspectives.' },
      { id: 'fq-lit-f3', type: 'fill_blank', promptHe: 'השלימו מילת הוכחה (support / guess):', promptEn: 'Always ___ your answer with a specific example from the text.', correctAnswer: 'support', explanationHe: 'לגבות בדוגמה מהטקסט.', errorCategory: 'vocabulary_gap', hintHe: 'לתמוך בתשובה.' },
      { id: 'fq-lit-f4', type: 'mcq', promptHe: 'למה משמש Bridging Text and Context?', promptEn: 'What is the goal of Bridging Text and Context?', options: ['To connect external info/a quote to the literary piece', 'To translate the poem', 'To list characters', 'To memorize dates'], correctAnswer: 'To connect external info/a quote to the literary piece', explanationHe: 'חיבור מידע רקע/ציטוט ליצירה.', errorCategory: 'rule_gap', hintHe: 'גישור בין טקסט להקשר.' },
      { id: 'fq-lit-f5', type: 'fill_blank', promptHe: 'השלימו:', promptEn: 'When we "read between the lines," we are using the skill of ___.', correctAnswer: 'inferring', acceptedAlternatives: ['inference'], explanationHe: 'Inferring = הסקה.', errorCategory: 'vocabulary_gap', hintHe: 'הסקה.' },
    ],
    standard: [
      { id: 'fq-lit-s1', type: 'mcq', promptHe: 'מה יש לכלול ב-Extended HOTS question?', promptEn: 'What are the two parts of an extended HOTS question?', options: ['Just a yes/no', 'Answering the question with text support + explaining which HOTS you chose and how it helped', 'Writing a new ending', 'Listing 10 words'], correctAnswer: 'Answering the question with text support + explaining which HOTS you chose and how it helped', explanationHe: 'בחלק השני מסבירים את בחירת מיומנות החשיבה.', errorCategory: 'rule_gap', hintHe: 'תשובה + הצדקת מיומנות.' },
      { id: 'fq-lit-s2', type: 'fill_blank', promptHe: 'השלימו פתיח Bridging:', promptEn: 'This quote ___ (reflect) the central conflict in the story because...', correctAnswer: 'reflects', explanationHe: 'Literary Present → reflects.', errorCategory: 'rule_application', hintHe: 'הווה יחיד.' },
      { id: 'fq-lit-s3', type: 'mcq', promptHe: 'איזה מבין המשפטים מדגים Cause and Effect?', promptEn: 'Which sentence clearly shows Cause and Effect?', options: ['The room was blue.', 'Because the town lost its main factory, many families had to move away.', 'Two sisters lived together.', 'The story takes place in autumn.'], correctAnswer: 'Because the town lost its main factory, many families had to move away.', explanationHe: 'סיבה ותוצאה מפורשת.', errorCategory: 'reading_comprehension', hintHe: 'Because...' },
      { id: 'fq-lit-s4', type: 'error_correction', promptHe: 'תקנו ל-Literary Present:', promptEn: 'At the end of the story, George realized his mistake.', correctAnswer: 'At the end of the story, George realizes his mistake.', acceptedAlternatives: ['realizes'], explanationHe: 'realizes בהווה ספרותי.', errorCategory: 'rule_application', hintHe: 'realizes.' },
      { id: 'fq-lit-s5', type: 'short_answer', promptHe: 'כתבו משפט הצדקה קצר לבחירה ב-Comparing and Contrasting:', promptEn: 'Write one sentence explaining how you used Comparing and Contrasting in a story.', correctAnswer: 'I chose Comparing and Contrasting because it helped me see how the two brothers reacted differently to the same crisis.', acceptedAlternatives: ['comparing', 'contrasting', 'different', 'similar'], explanationHe: 'קישור בין שם המיומנות לתובנה.', errorCategory: 'writing_mechanics', hintHe: 'I chose Comparing and Contrasting because...' },
    ],
    advanced: [
      { id: 'fq-lit-a1', type: 'mcq', promptHe: 'מה מאפיין תשובת Bridging מצוינת (80–100 מילים)?', promptEn: 'What distinguishes a top-scoring Bridging answer?', options: [
        'Quoting 60 words from the prompt',
        'Explaining the quote/context clearly, linking it to 2 textual details, and stating the deeper insight',
        'Listing historical dates without mentioning the characters',
        'Writing one sentence',
      ], correctAnswer: 'Explaining the quote/context clearly, linking it to 2 textual details, and stating the deeper insight', explanationHe: 'שילוב פרשנות ההקשר עם דוגמאות מהטקסט ותובנה.', errorCategory: 'rule_gap', hintHe: 'הסבר + הוכחה + תובנה.' },
      { id: 'fq-lit-a2', type: 'error_correction', promptHe: 'תקנו עקביות זמן ספרותי:', promptEn: 'The speaker describes the road, and then he chose the less traveled path.', correctAnswer: 'The speaker describes the road, and then he chooses the less traveled path.', acceptedAlternatives: ['chooses'], explanationHe: 'עקביות בהווה ספרותי: describes ... chooses.', errorCategory: 'rule_application', hintHe: 'השוו בין describes ל-chose.' },
      { id: 'fq-lit-a3', type: 'fill_blank', promptHe: 'השלימו מילת ניגוד לניתוח פרספקטיבות:', promptEn: '___ the parents view the move as progress, their daughter perceives it as a loss.', correctAnswer: 'While', acceptedAlternatives: ['Whereas', 'Although'], explanationHe: 'השוואת נקודות מבט.', errorCategory: 'vocabulary_gap', hintHe: 'While / Whereas.' },
      { id: 'fq-lit-a4', type: 'mcq', promptHe: 'מתי משתמשים ב-Uncovering Motives?', promptEn: 'When is "Uncovering Motives" the best HOTS choice?', options: [
        'When identifying why a character acted in a surprising or hidden way',
        'When checking the author’s birth year',
        'When counting rhyme schemes',
        'When defining a verb',
      ], correctAnswer: 'When identifying why a character acted in a surprising or hidden way', explanationHe: 'חשיפת המניע הפנימי מאחורי התנהגות.', errorCategory: 'rule_gap', hintHe: 'מניע פנימי.' },
      { id: 'fq-lit-a5', type: 'short_answer', promptHe: 'כתבו פתיחת Bridging בת 2 משפטים לציטוט: "True courage is not the absence of fear, but acting despite it."', promptEn: 'Write 2 sentences explaining this quote and stating how you would connect it to a character.', correctAnswer: 'This quote suggests that brave people still feel afraid, yet they choose to act anyway. This connects directly to a character who speaks up even while feeling anxious.', acceptedAlternatives: ['fear', 'courage', 'quote', 'connect'], explanationHe: 'ניסוח בהיר של הרעיון וקישור אפשרי ליצירה.', errorCategory: 'writing_mechanics', hintHe: 'This quote suggests that...' },
    ],
  },
  worksheets: {
    foundation: {
      titleHe: 'דף עבודה: LOTS מול HOTS בספרות 5 יח״ל',
      instructionsHe: 'סווגו והשלימו.',
      questions: [
        { id: 'ws-lit-f1', typeLabelHe: 'סיווג', instructionHe: 'LOTS או HOTS?', questionEn: '1. Where does the story take place? (___)', answerEn: 'LOTS' },
        { id: 'ws-lit-f2', typeLabelHe: 'סיווג', instructionHe: 'LOTS או HOTS?', questionEn: '2. Why did the narrator forgive her brother at the end? (___)', answerEn: 'HOTS (Uncovering Motives / Cause & Effect)' },
        { id: 'ws-lit-f3', typeLabelHe: 'התאמה', instructionHe: 'מה פירוש Inferring?', questionEn: '3. Inferring means:', answerEn: 'להסיק מסקנות מרמזים בטקסט.' },
        { id: 'ws-lit-f4', typeLabelHe: 'הוכחה', instructionHe: 'השלימו:', questionEn: '4. Every literary claim must be supported by a specific ___.', answerEn: 'example / quote from the text' },
        { id: 'ws-lit-f5', typeLabelHe: 'יישום', instructionHe: 'כתבו שאלת HOTS אחת על ספר או סרט שאתם מכירים:', questionEn: '5. __________________________________________', answerEn: 'תשובה פתוחה.' },
      ],
    },
    standard: {
      titleHe: 'דף עבודה: תבנית Bridging Text and Context',
      instructionsHe: 'תרגלו חיבור ציטוט ליצירה.',
      questions: [
        { id: 'ws-lit-s1', typeLabelHe: 'שלבים', instructionHe: 'כתבו את 3 שלבי תשובת ה-Bridging:', questionEn: '1. Step 1: _____ | Step 2: _____ | Step 3: _____', answerEn: '1. הסבר ההקשר/ציטוט 2. חיבור לדוגמאות מהטקסט 3. מסקנה.' },
        { id: 'ws-lit-s2', typeLabelHe: 'פועל', instructionHe: 'תקנו ל-Literary Present:', questionEn: '2. In the poem, the tree stood alone.', answerEn: 'In the poem, the tree stands alone.' },
        { id: 'ws-lit-s3', typeLabelHe: 'הקשר', instructionHe: 'השלימו:', questionEn: '3. This background ___ (show) why the characters felt trapped.', answerEn: 'shows' },
        { id: 'ws-lit-s4', typeLabelHe: 'אורך', instructionHe: 'מהו האורך המומלץ ל-Bridging?', questionEn: '4. Recommended length:', answerEn: '80–100 words' },
        { id: 'ws-lit-s5', typeLabelHe: 'הצדקה', instructionHe: 'נסחו משפט הצדקה ל-Distinguishing Perspectives:', questionEn: '5. __________________________________________', answerEn: 'תשובה פתוחה.' },
      ],
    },
    advanced: {
      titleHe: 'דף עבודה מתקדם: Literary Present וניתוח פרספקטיבות',
      instructionsHe: 'תקנו ושדרגו.',
      questions: [
        { id: 'ws-lit-a1', typeLabelHe: 'עקביות זמן', instructionHe: 'תקנו:', questionEn: '1. The narrator watches his friend and realized the truth.', answerEn: 'The narrator watches his friend and realizes the truth.' },
        { id: 'ws-lit-a2', typeLabelHe: 'פרספקטיבה', instructionHe: 'אחדו עם Whereas:', questionEn: '2. The father values tradition. The son seeks independence.', answerEn: 'Whereas the father values tradition, the son seeks independence.' },
        { id: 'ws-lit-a3', typeLabelHe: 'התעמקות', instructionHe: 'החליפו "This shows":', questionEn: '3. This shows the conflict well.', answerEn: 'This moment underscores the central tension between duty and desire.' },
        { id: 'ws-lit-a4', typeLabelHe: 'רשימת בקרה', instructionHe: 'מה אסור לעשות ב-Bridging?', questionEn: '4. Avoid simply...', answerEn: 'summarizing the plot without linking back to the quote/context.' },
        { id: 'ws-lit-a5', typeLabelHe: 'כתיבה', instructionHe: 'כתבו 3 משפטים המנתחים שינוי דמות:', questionEn: '5. __________________________________________', answerEn: 'תשובה פתוחה.' },
      ],
    },
  },
};
