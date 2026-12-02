export type Subject = {
  name: string
  price: number
  hoursPerLesson: number
  weeks: number
  /** Optional per-subject "What is included" bullets. Falls back to a generic list if omitted. */
  included?: string[]
}

export type YearData = {
  title: string
  /** The page's main heading — written around what parents search for. */
  heading: string
  /** A lead paragraph specific to this year level. */
  intro: string
  /** Topics taught in this year, grouped by subject (from CUBE's own workbooks and the NSW syllabus). */
  covers: { subject: string; topics: string[] }[]
  subjects: Subject[]
}

// ── Standard "What is included" bullet sets, mirroring cubetuition.com.au ───

const mathsIncluded = [
  'Weekly revision tests',
  'Carefully made workbooks and homework',
  'Additional questions for supplementary practice',
  'Mid-term and end-of-term exams',
  'Thorough marking and feedback for homework and exams returned to student',
  'Progress tracking & analytics',
  'Free exam help drop-in sessions',
]

const englishIncluded = [
  'Reading comprehension, vocabulary, writing',
  'Weekly revision tests',
  'Carefully made workbooks and homework',
  'End-of-term exams',
  'Thorough marking and feedback for homework and exams returned to student',
  'Progress tracking & analytics',
  'Free exam help drop-in sessions',
]

const chemistryIncluded = [
  'Weekly revision tests',
  'Carefully made workbooks and homework',
  'Additional questions for supplementary practice',
  'Mid-term and end-of-term exams',
  'Thorough marking and feedback for homework and exams returned to student',
  'Progress tracking & analytics',
  'Free exam help drop-in sessions',
]

// ── Course data ─────────────────────────────────────────────────────────────

export const courseData: Record<string, YearData> = {
  'year-5': {
    title: 'Year 5 Courses',
    heading: 'Year 5 Maths & English Tutoring in Chatswood',
    intro:
      'Small-group Year 5 tutoring that builds secure foundations in Maths and English. Classes are capped at 7 students, so the tutor knows where each child is up to every week.',
    covers: [
      { subject: 'Maths', topics: ['Order of operations', 'Rates', 'Time', 'Length & perimeter', 'Area', 'Mass & volume', 'Chance'] },
      { subject: 'English', topics: ['Reading comprehension', 'Vocabulary', 'Spelling', 'Grammar', 'Narrative writing', 'Persuasive writing'] },
    ],
    subjects: [
      { name: 'English', price: 600, hoursPerLesson: 1.5, weeks: 10, included: englishIncluded },
      { name: 'Maths',   price: 600, hoursPerLesson: 1.5, weeks: 10, included: mathsIncluded },
    ],
  },
  'year-6': {
    title: 'Year 6 Courses',
    heading: 'Year 6 Maths & English Tutoring in Chatswood',
    intro:
      'Year 6 is the last year before high school. Our Year 6 Maths and English classes close any gaps in primary content and build the working habits that Year 7 expects.',
    covers: [
      { subject: 'Maths', topics: ['Fractions', 'Decimals', 'Percentages', 'HCF & LCM', 'Negative numbers', 'Order of operations', 'Area'] },
      { subject: 'English', topics: ['Reading comprehension', 'Vocabulary', 'Spelling', 'Grammar', 'Narrative writing', 'Persuasive writing'] },
    ],
    subjects: [
      { name: 'English', price: 600, hoursPerLesson: 1.5, weeks: 10, included: englishIncluded },
      { name: 'Maths',   price: 600, hoursPerLesson: 1.5, weeks: 10, included: mathsIncluded },
    ],
  },

  // ── Years 7-12 sourced from cubetuition.com.au ───────────────────────────

  'year-7': {
    title: 'Year 7 Courses',
    heading: 'Year 7 Maths & English Tutoring in Chatswood',
    intro:
      'Year 7 brings a new school and the first real algebra. Our Year 7 classes give students a confident start to high school Maths and build stronger reading and writing in English.',
    covers: [
      { subject: 'Maths', topics: ['Algebra', 'Angles', 'Fractions, decimals & percentages', 'Geometric figures', 'Probability'] },
      { subject: 'English', topics: ['Reading comprehension', 'Vocabulary', 'Analytical writing', 'Creative writing'] },
    ],
    subjects: [
      { name: 'Maths',   price: 600, hoursPerLesson: 1.5, weeks: 10, included: mathsIncluded },
      { name: 'English', price: 600, hoursPerLesson: 1.5, weeks: 10, included: englishIncluded },
    ],
  },
  'year-8': {
    title: 'Year 8 Courses',
    heading: 'Year 8 Maths & English Tutoring in Chatswood',
    intro:
      'Year 8 is where gaps in algebra and number skills start to show. Our Year 8 classes consolidate those skills in Maths and develop analytical reading and structured writing in English.',
    covers: [
      { subject: 'Maths', topics: ['Algebra', 'Indices', 'Pythagoras’ theorem', 'Ratios & rates', 'Percentages', 'Length & area', 'Data', 'Probability'] },
      { subject: 'English', topics: ['Reading comprehension', 'Vocabulary', 'Analytical writing', 'Creative writing'] },
    ],
    subjects: [
      { name: 'Maths',   price: 600, hoursPerLesson: 1.5, weeks: 10, included: mathsIncluded },
      { name: 'English', price: 600, hoursPerLesson: 1.5, weeks: 10, included: englishIncluded },
    ],
  },
  'year-9': {
    title: 'Year 9 Courses',
    heading: 'Year 9 Maths & English Tutoring in Chatswood',
    intro:
      'Year 9 begins Stage 5, the two years that set up senior subject choices. Our Year 9 classes cover the core Stage 5 Maths topics with a revision quiz every week, alongside essay and comprehension skills in English.',
    covers: [
      { subject: 'Maths', topics: ['Indices', 'Algebra', 'Simultaneous equations', 'Linear relationships', 'Financial maths', 'Trigonometry', 'Area', 'Data & statistics'] },
      { subject: 'English', topics: ['Reading comprehension', 'Vocabulary', 'Analytical writing', 'Creative writing'] },
    ],
    subjects: [
      { name: 'Maths',   price: 650, hoursPerLesson: 1.5, weeks: 10, included: mathsIncluded },
      { name: 'English', price: 650, hoursPerLesson: 1.5, weeks: 10, included: englishIncluded },
    ],
  },
  'year-10': {
    title: 'Year 10 Courses',
    heading: 'Year 10 Maths & English Tutoring in Chatswood',
    intro:
      'Year 10 is the run-up to senior school. Our Year 10 Maths and English classes strengthen the algebra and writing skills that Year 11 courses assume, so students can choose their senior levels with confidence.',
    covers: [
      { subject: 'Maths', topics: ['Indices & scientific notation', 'Factorising quadratics', 'Simple & compound interest', 'Algebraic techniques'] },
      { subject: 'English', topics: ['Reading comprehension', 'Vocabulary', 'Analytical writing', 'Creative writing'] },
    ],
    subjects: [
      { name: 'Maths',   price: 650, hoursPerLesson: 1.5, weeks: 10, included: mathsIncluded },
      { name: 'English', price: 650, hoursPerLesson: 1.5, weeks: 10, included: englishIncluded },
    ],
  },
  'year-11': {
    title: 'Year 11 Courses',
    heading: 'Year 11 Maths & Chemistry Tutoring in Chatswood',
    intro:
      'Year 11 is the Preliminary HSC year. Our Year 11 Maths and Chemistry classes follow the NSW syllabus topic by topic, with a revision quiz every week and exams during the term.',
    covers: [
      { subject: 'Maths Advanced', topics: ['Functions', 'Trigonometry', 'Exponentials & logarithms', 'Calculus'] },
      { subject: 'Chemistry (Modules 1–4)', topics: ['Properties and structure of matter', 'Introduction to quantitative chemistry', 'Reactive chemistry', 'Drivers of reactions'] },
    ],
    subjects: [
      { name: 'Maths Standard',     price: 880, hoursPerLesson: 2, weeks: 10, included: mathsIncluded },
      { name: 'Maths Advanced',     price: 880, hoursPerLesson: 2, weeks: 10, included: mathsIncluded },
      { name: 'Maths Extension 1',  price: 880, hoursPerLesson: 2, weeks: 10, included: mathsIncluded },
      { name: 'Chemistry',          price: 880, hoursPerLesson: 2, weeks: 10, included: chemistryIncluded },
    ],
  },
  'year-12': {
    title: 'Year 12 Courses',
    heading: 'Year 12 HSC Maths & Chemistry Tutoring in Chatswood',
    intro:
      'Year 12 is the HSC year. Our classes work through the HSC course topic by topic, with past-paper practice in the lead-up to trials and the HSC, and free exam help drop-ins whenever students need them.',
    covers: [
      { subject: 'Maths Advanced', topics: ['Graphing techniques', 'Trigonometric functions', 'Differentiation', 'Integration', 'Sequences & series', 'Statistics'] },
      { subject: 'Chemistry (Modules 5–8)', topics: ['Equilibrium and acid reactions', 'Acid/base reactions', 'Organic chemistry', 'Applying chemical ideas'] },
    ],
    subjects: [
      { name: 'Maths Standard', price: 900,  hoursPerLesson: 2,   weeks: 10, included: mathsIncluded },
      { name: 'Maths Advanced', price: 900,  hoursPerLesson: 2,   weeks: 10, included: mathsIncluded },
      { name: 'Maths Ext 1',    price: 1150, hoursPerLesson: 2.5, weeks: 10, included: mathsIncluded },
      { name: 'Maths Ext 2',    price: 1150, hoursPerLesson: 2.5, weeks: 10, included: mathsIncluded },
      { name: 'Chemistry',      price: 1150, hoursPerLesson: 2.5, weeks: 10, included: chemistryIncluded },
    ],
  },
}
