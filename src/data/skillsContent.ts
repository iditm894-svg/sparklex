import type { GradeLevel, ListeningActivity, ReadingPassage, SpeakingPrompt } from '../types/curriculum';
import { OFFICIAL_SOURCES } from './curriculumMap';

export const READING_PASSAGES: ReadingPassage[] = [
  {
    id: 'read-jh-urban-bees',
    titleEn: 'Rooftop Gardens in Israeli Cities',
    titleHe: 'גינות גג בערים בישראל',
    grades: [7, 8, 9],
    level: 'foundation',
    strategies: ['Scanning', 'Main Idea', 'Specific Information', 'Reference Words'],
    textParagraphs: [
      'In big cities like Tel Aviv and Haifa, there is very little open space for parks. However, some schools and families have found a creative solution: they grow vegetables and flowers on flat rooftops.',
      'These rooftop gardens do more than provide fresh tomatoes and herbs. They also cool down the buildings in the hot summer months. As a result, families use less air conditioning and save electricity.',
      'At one middle school in Rishon LeZion, eighth-grade students take care of twenty planter boxes on the roof. Every Thursday, they water the plants and measure how fast they grow. "At first, some students were afraid of getting their hands dirty," says their science teacher, Maya. "Now, it is their favorite lesson of the week."',
    ],
    referenceHighlights: [
      { pronoun: 'they (Paragraph 1)', refersTo: 'some schools and families' },
      { pronoun: 'They (Paragraph 2)', refersTo: 'These rooftop gardens' },
      { pronoun: 'it (Paragraph 3)', refersTo: 'taking care of the rooftop garden / the Thursday lesson' },
    ],
    questions: [
      {
        id: 'rq-1',
        type: 'mcq',
        promptHe: 'מהי הסיבה העיקרית לכך שמגדלים ירקות על גגות בערים הגדולות (איתור מידע ספציפי)?',
        promptEn: 'According to paragraph 1, why do people grow plants on rooftops in big cities?',
        options: [
          'Because vegetables taste better on high buildings',
          'Because there is not enough open ground space for parks',
          'Because the government requires every school to build one',
          'Because flowers need less water on rooftops',
        ],
        correctAnswer: 'Because there is not enough open ground space for parks',
        explanationHe: 'בפסקה הראשונה כתוב: "there is very little open space for parks". זו דוגמה לסריקת מידע ספציפי.',
        errorCategory: 'reading_comprehension',
        hintHe: 'חפשו בפסקה הראשונה את הביטוי "open space".',
      },
      {
        id: 'rq-2',
        type: 'short_answer',
        promptHe: 'בפסקה 2, למה מתייחסת המילה "They" במשפט "They also cool down the buildings"? (מילת אזכור)',
        promptEn: 'What does the word "They" in paragraph 2 refer to?',
        correctAnswer: 'rooftop gardens',
        acceptedAlternatives: ['these rooftop gardens', 'gardens'],
        explanationHe: 'המשפט הקודם עוסק ב-"These rooftop gardens", ולכן "They" מחליפה את המושג "rooftop gardens".',
        errorCategory: 'reading_comprehension',
        hintHe: 'קראו את המשפט מיד לפני המילה They.',
      },
      {
        id: 'rq-3',
        type: 'mcq',
        promptHe: 'מהו הרעיון המרכזי (Main Idea) של הטקסט כולו?',
        promptEn: 'What is the main idea of the text?',
        options: [
          'Science teachers in Rishon LeZion are very strict',
          'Air conditioning is too expensive in Israeli summers',
          'Rooftop gardens offer environmental and educational benefits in cities',
          'Tomatoes are the easiest vegetable for teenagers to grow',
        ],
        correctAnswer: 'Rooftop gardens offer environmental and educational benefits in cities',
        explanationHe: 'הרעיון המרכזי מאחד את כל הפסקאות: גינות גג מועילות גם לסביבה/חיסכון בחשמל וגם לתלמידים.',
        errorCategory: 'reading_comprehension',
        hintHe: 'בחרו תשובה שמתארת את כל שלוש הפסקאות ולא רק פרט אחד.',
      },
    ],
    source: OFFICIAL_SOURCES.juniorHigh,
  },
  {
    id: 'read-hs-sleep-screens',
    titleEn: 'Why Late-Night Scrolling Hurts More Than Sleep',
    titleHe: 'מדוע גלילה לילית פוגעת מעבר לשעות השינה (בסגנון Module E / G)',
    grades: [10, 11, 12],
    level: 'standard',
    strategies: ['Skimming', 'Inference', 'Writer Purpose', 'Fact vs Opinion', 'Vocabulary in Context', 'Summarizing'],
    bagrutStyle: 'תרגול אסטרטגיות Unseen לשאלון E (16471) ושאלון G (16582)',
    textParagraphs: [
      'Most teenagers are familiar with the standard warning: looking at a bright screen before bed delays sleep. Yet cognitive researchers now point out a subtler problem. Even when adolescents sleep for eight full hours after scrolling through short-form videos, their deep memory consolidation appears weaker the next morning.',
      'Dr. Amir Ben-David, a sleep researcher in Haifa, explains that emotional and fast-paced content keeps the brain in an alert scanning mode. "It is not merely the blue light," he argues. "It is the constant expectation of the next surprise clip that prevents the mind from settling into restorative rest."',
      'Interestingly, a 2024 pilot study across four Israeli high schools tested a simple intervention: students replaced the last thirty minutes of screen use with listening to calm audio or reading printed pages. Within three weeks, participants reported fewer morning headaches and scored 12% higher on vocabulary recall tasks. Critics caution that self-reported sleep diaries are not always reliable, yet the measurable improvement in memory tests suggests the habit is worth adopting.',
    ],
    referenceHighlights: [
      { pronoun: 'their (Paragraph 1)', refersTo: 'adolescents’' },
      { pronoun: 'It (Paragraph 2)', refersTo: 'the problem / what prevents deep rest' },
    ],
    questions: [
      {
        id: 'rqs-1',
        type: 'mcq',
        promptHe: 'מהו חידוש המחקר המוצג בפסקה 1 לעומת האזהרה המוכרת? (השוואה והסקה)',
        promptEn: 'What new problem do cognitive researchers highlight in paragraph 1 compared to the usual warning?',
        options: [
          'Teenagers never sleep eight hours anymore',
          'Fast videos permanently damage eyesight',
          'Memory consolidation suffers even if sleep duration is eight hours',
          'Bright screens only affect adults, not adolescents',
        ],
        correctAnswer: 'Memory consolidation suffers even if sleep duration is eight hours',
        explanationHe: 'בפסקה 1 מודגש שגם כשישנים 8 שעות מלאות אחרי גלילה, גיבוש הזיכרון העמוק חלש יותר בבוקר שלמחרת.',
        errorCategory: 'reading_comprehension',
        hintHe: 'שימו לב למשפט הפותח ב-"Even when adolescents sleep...".',
      },
      {
        id: 'rqs-2',
        type: 'mcq',
        promptHe: 'לפי פסקה 3, מהי עמדת המבקרים (Critics) וכיצד הכותב מתייחס אליה? (מטרת הכותב והבחנה בין עובדה להסתייגות)',
        promptEn: 'Why does the writer mention critics in paragraph 3?',
        options: [
          'To prove the Haifa study was completely useless',
          'To present a balanced view while showing the vocabulary test results remained convincing',
          'To argue that printed books should replace all digital tools',
          'To show that teenagers lied in their diaries',
        ],
        correctAnswer: 'To present a balanced view while showing the vocabulary test results remained convincing',
        explanationHe: 'הכותב מציין הסתייגות מתודולוגית (יומני דיווח עצמי), אך מיד מדגיש שבמבחן הזיכרון המדיד נרשמה עלייה של 12%.',
        errorCategory: 'reading_comprehension',
        hintHe: 'התמקדו במילת הניגוד "yet" במשפט האחרון.',
      },
      {
        id: 'rqs-3',
        type: 'fill_blank',
        promptHe: 'השלימו מתוך ההקשר: המילה "restorative" בפסקה 2 משמעותה מנוחה ש-___ את הגוף והמוח.',
        promptEn: 'Based on context in paragraph 2, "restorative rest" refers to sleep that helps the brain ___ (recover / panic).',
        correctAnswer: 'recover',
        acceptedAlternatives: ['restore', 'rest'],
        explanationHe: 'מהשורש restore (לשקם/להחזיר כוחות) ומההקשר של מניעת עייפות: מנוחה משקמת.',
        errorCategory: 'vocabulary_gap',
        hintHe: 'השוו למילה restore — להשיב כוחות.',
      },
    ],
    source: OFFICIAL_SOURCES.bagrut2025,
  },
];

export const LISTENING_ACTIVITIES: ListeningActivity[] = [
  {
    id: 'listen-jh-library',
    titleEn: 'Planning a School Podcast Club',
    titleHe: 'תכנון מועדון פודקאסט בבית הספר (האזנה לפרטים ועמדות)',
    grades: [7, 8, 9],
    level: 'standard',
    focusSkillHe: 'זיהוי רעיון מרכזי, פרטים ספציפיים והבדלי עמדות בין דוברים.',
    speakerContextHe: 'שיחה בין נועם לתמר בהפסקה על פתיחת מועדון פודקאסט באנגלית.',
    transcriptLines: [
      { speaker: 'Noam', text: 'Hey Tamar, did you see the poster about the new English Podcast Club?' },
      { speaker: 'Tamar', text: 'Yes! It meets every Tuesday at 2:30 in the media room. Are you going to join?' },
      { speaker: 'Noam', text: 'I want to, but I am a little nervous about speaking into a microphone.' },
      { speaker: 'Tamar', text: 'Do not worry. Ms. Rachel said beginners can start by writing interview questions or editing the audio first.' },
      { speaker: 'Noam', text: 'Oh, that sounds great! In fact, I already have an idea for our first episode: interviewing the school basketball team.' },
    ],
    questions: [
      {
        id: 'lq-1',
        type: 'mcq',
        promptHe: 'מתי ובאיזה חדר נפגש המועדון? (פרטים ספציפיים)',
        promptEn: 'When and where does the Podcast Club meet?',
        options: [
          'Mondays at 3:00 in the library',
          'Tuesdays at 2:30 in the media room',
          'Thursdays at 2:30 in the gym',
          'Tuesdays at 4:00 in the computer lab',
        ],
        correctAnswer: 'Tuesdays at 2:30 in the media room',
        explanationHe: 'תמר אומרת במפורש: "every Tuesday at 2:30 in the media room".',
        errorCategory: 'reading_comprehension',
        hintHe: 'האזינו לשורה השנייה בשיחה.',
      },
      {
        id: 'lq-2',
        type: 'mcq',
        promptHe: 'מדוע נועם היסס בתחילה, ומה הרגיע אותו?',
        promptEn: 'Why was Noam hesitant at first, and what changed his mind?',
        options: [
          'He had too much homework, until Tamar offered to do it',
          'He was nervous about using a microphone, until he learned he could start by writing or editing',
          'He disliked basketball, until Ms. Rachel changed the topic',
          'He did not know English well enough to join',
        ],
        correctAnswer: 'He was nervous about using a microphone, until he learned he could start by writing or editing',
        explanationHe: 'נועם חשש לדבר למיקרופון, ונרגע כשהבין שאפשר להתחיל בכתיבת שאלות או עריכת סאונד.',
        errorCategory: 'reading_comprehension',
        hintHe: 'שימו לב לתשובה של תמר אחרי שנועם אומר "I am a little nervous".',
      },
    ],
    source: OFFICIAL_SOURCES.juniorHigh,
  },
  {
    id: 'listen-hs-volunteer-impact',
    titleEn: 'Interview on Youth Volunteering & Community Resilience',
    titleHe: 'ראיון על התנדבות נוער וחוסן קהילתי (רמת תיכון 5 יח״ל)',
    grades: [10, 11, 12],
    level: 'advanced',
    focusSkillHe: 'זיהוי הקשר, מטרה, מסקנה ועמדת המרואיינת.',
    speakerContextHe: 'ראיון רדיו קצר עם יעל, מרכזת פרויקט תיכון לחונכות דיגיטלית לגיל השלישי.',
    transcriptLines: [
      { speaker: 'Host', text: 'Welcome, Yael. Over three hundred high school students joined your Digital Bridges program this year. What surprised you most?' },
      { speaker: 'Yael', text: 'Honestly, people assumed teenagers would lose patience teaching smartphones to senior citizens. Instead, the opposite happened.' },
      { speaker: 'Host', text: 'How did the sessions benefit the students themselves?' },
      { speaker: 'Yael', text: 'First, explaining technology clearly forced students to slow down and listen actively. Several participants told us it even boosted their confidence when presenting their English Bagrut projects.' },
    ],
    questions: [
      {
        id: 'lqh-1',
        type: 'mcq',
        promptHe: 'מה הייתה ההנחה המוקדמת שהופרכה בפרויקט לפי דברי יעל?',
        promptEn: 'What common assumption did the program disprove?',
        options: [
          'That senior citizens refuse to use smartphones',
          'That teenagers would lack patience when teaching older adults',
          'That high schools cannot organize afternoon programs',
          'That English projects require digital skills',
        ],
        correctAnswer: 'That teenagers would lack patience when teaching older adults',
        explanationHe: 'יעל מציינת שאנשים הניחו שבני נוער יאבדו סבלנות, אך קרה בדיוק ההפך.',
        errorCategory: 'reading_comprehension',
        hintHe: 'האזינו למילה "assumed" (הניחו).',
      },
      {
        id: 'lqh-2',
        type: 'short_answer',
        promptHe: 'ציינו יתרון בלתי צפוי אחד שיעל מתארת עבור התלמידים עצמם.',
        promptEn: 'According to Yael, what unexpected academic benefit did students gain from the program?',
        correctAnswer: 'confidence when presenting their English Bagrut projects',
        acceptedAlternatives: ['confidence in presentations', 'active listening', 'presenting projects'],
        explanationHe: 'המשתתפים פיתחו הקשבה פעילה וביטחון עצמי שהועיל גם בהצגת פרויקט האנגלית.',
        errorCategory: 'reading_comprehension',
        hintHe: 'התמקדו במשפט האחרון של יעל.',
      },
    ],
    source: OFFICIAL_SOURCES.curriculum2020,
  },
];

export const SPEAKING_PROMPTS: SpeakingPrompt[] = [
  {
    id: 'speak-jh-hobby',
    titleHe: 'תיאור תחביב ושגרה (חטיבת ביניים)',
    titleEn: 'Describing a Hobby & Routine',
    category: 'personal',
    grades: [7, 8, 9],
    level: 'foundation',
    promptEn: 'Tell me about a hobby or activity you enjoy after school. When do you do it, who do you do it with, and why do you like it?',
    guidingBulletsEn: [
      'Name the hobby and how often you do it.',
      'Mention one detail about where or with whom you do it.',
      'Give one clear reason why you enjoy it.',
    ],
    sentenceStartersEn: [
      'In my free time, I really enjoy...',
      'I usually do this on... with...',
      'The main reason I like it is because...',
    ],
    source: OFFICIAL_SOURCES.juniorHigh,
  },
  {
    id: 'speak-cobe-part-a',
    titleHe: 'בגרות בעל-פה COBE — חלק A: רקע אישי והתמודדות',
    titleEn: 'COBE Part A: Personal Background & Challenge',
    category: 'cobe_clip',
    cobePart: 'Part A',
    grades: [10, 11, 12],
    level: 'standard',
    promptEn: 'Describe a meaningful challenge you faced in school or in your daily life. Explain what happened, how you coped with it, and what you learned from the experience.',
    guidingBulletsEn: [
      'Set the context clearly (when and what happened).',
      'Explain the steps you took to deal with the situation.',
      'Reflect on what this taught you (use varied vocabulary).',
    ],
    sentenceStartersEn: [
      'A meaningful challenge I faced recently involved...',
      'At first, it was difficult to cope with because...',
      'Looking back, this experience taught me that...',
    ],
    source: OFFICIAL_SOURCES.bagrut2025,
  },
  {
    id: 'speak-cobe-part-b',
    titleHe: 'בגרות בעל-פה COBE — חלק B: הצגת הפרויקט (Project Presentation)',
    titleEn: 'COBE Part B: High School English Project',
    category: 'project',
    cobePart: 'Part B',
    grades: [10, 11, 12],
    level: 'standard',
    promptEn: 'Tell me about your English research project. Why did you choose this topic, what was the most surprising finding, and how did working on it improve your skills?',
    guidingBulletsEn: [
      'State your research question or topic clearly.',
      'Explain one surprising fact or finding from your sources.',
      'Reflect on the process (teamwork, sources, or language growth).',
    ],
    sentenceStartersEn: [
      'For my English project, I chose to investigate...',
      'What surprised me most during the research was...',
      'Overall, completing this project helped me develop...',
    ],
    source: OFFICIAL_SOURCES.bagrut2025,
  },
  {
    id: 'speak-cobe-part-c',
    titleHe: 'בגרות בעל-פה COBE — חלק C: ניתוח מצב והבעת דעה מנומקת',
    titleEn: 'COBE Part C: Situation Analysis & Opinion',
    category: 'opinion',
    cobePart: 'Part C',
    grades: [11, 12],
    level: 'advanced',
    promptEn: 'Many schools are considering banning smartphones during the entire school day, including breaks. Describe both sides of this situation and explain your personal opinion with two supporting examples.',
    guidingBulletsEn: [
      'Summarize why some educators support a full ban.',
      'Mention one counter-argument from students or parents.',
      'State your own clear position with concrete reasons.',
    ],
    sentenceStartersEn: [
      'On the one hand, supporters of this policy argue that...',
      'On the other hand, critics point out that...',
      'In my view, a balanced solution would be...',
    ],
    source: OFFICIAL_SOURCES.bagrut2025,
  },
];

export interface WritingTaskTemplate {
  id: string;
  titleHe: string;
  titleEn: string;
  taskType: string;
  grades: GradeLevel[];
  level: 'foundation' | 'standard' | 'advanced';
  promptEn: string;
  targetWordsLabelHe: string;
  connectorsBank: string[];
  checklistHe: string[];
}

export const WRITING_TASKS: WritingTaskTemplate[] = [
  {
    id: 'write-jh-paragraph',
    titleHe: 'פסקת דעה מודרכת: למידה דיגיטלית מול ספרי לימוד',
    titleEn: 'Opinion Paragraph: Tablets vs. Printed Textbooks',
    taskType: 'Opinion Paragraph (Junior High)',
    grades: [7, 8, 9],
    level: 'foundation',
    promptEn: 'Do you prefer using printed textbooks or tablets for learning English? Write one clear paragraph (60–90 words) giving at least two reasons.',
    targetWordsLabelHe: 'יעד מילים מומלץ: 60–90 מילים',
    connectorsBank: ['In my opinion', 'First of all', 'In addition', 'For example', 'Because', 'Therefore'],
    checklistHe: [
      'האם יש משפט נושא (Topic Sentence) שמביע דעה ברורה?',
      'האם הבאת לפחות שני נימוקים או דוגמאות?',
      'האם חיברת משפטים בעזרת מילות קישור?',
      'האם בדקת אותיות גדולות, נקודות והתאמת פועל?',
    ],
  },
  {
    id: 'write-hs-module-g',
    titleHe: 'חיבור דעה בסגנון Module G (שאלון 16582 — 120–140 מילים)',
    titleEn: 'Module G Formal Essay: Volunteering in High School',
    taskType: 'Module G Formal Essay (120–140 words)',
    grades: [10, 11, 12],
    level: 'standard',
    promptEn: 'Some people think community volunteering should be a mandatory condition for graduating from high school, while others believe volunteering loses its value if it is forced. Express your opinion, supporting it with reasons and examples. Write 120–140 words.',
    targetWordsLabelHe: 'דרישת בגרות Module G: 120–140 מילים (מתחת ל-120 מילים יורדות נקודות לפי המחוון!)',
    connectorsBank: ['Although', 'Furthermore', 'Consequently', 'On the one hand', 'On the other hand', 'To conclude'],
    checklistHe: [
      'אורך: האם החיבור נמצא בדיוק בטווח 120–140 מילים?',
      'מבנה: פתיחה ברורה, 2 פסקאות גוף מפותחות, וסיכום קצר.',
      'משלב: כתיבה פורמלית ללא קיצורים (don’t → do not) וללא סלנג.',
      'אוצר מילים Band III: שילוב מילים מדויקות (significant, consequence, approach).',
    ],
  },
];
