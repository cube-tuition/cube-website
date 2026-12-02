export type Faq = { q: string; a: string }

/**
 * Shared by the FAQ page UI and the FAQPage structured data in its layout, so
 * the markup can never describe an answer the page doesn't actually show.
 */
export const faqs: Faq[] = [
  {
    q: 'How does the 2-week trial work?',
    a: 'Try CUBE for two weeks with no obligation. If you choose to enrol, the two trial weeks will be included in your total term fee. If you feel it is not the right fit, there is no payment required — no strings attached.',
  },
  {
    q: 'Can I trial multiple courses?',
    a: 'Yes! Trial as many courses as you like. Mix and match Maths, English, and Science within your two-week window.',
  },
  {
    q: 'Can I join in the middle of the term?',
    a: "Yes! Jump in anytime. We'll bridge any gaps with catch-up materials, and your fees are pro-rated so you're only paying for the weeks you attend.",
  },
  {
    q: 'How do I enrol?',
    a: 'Two easy options: (1) Walk in to CUBE — our team will chat, advise, and help you enrol. (2) Fill out the free trial form and we’ll reply within 1 business day.',
  },
  {
    q: 'How big are the classes?',
    a: 'Every class is capped at 7 students. That is small enough for the tutor to check in with each student every lesson, and big enough for students to learn from each other’s questions. Students are grouped by year level and course.',
  },
  {
    q: 'How long is each lesson, and how many weeks are in a term?',
    a: 'Each term runs for 10 weeks, with one lesson per subject each week. Lessons are 1.5 hours for Years 5–10 and 2 hours for Year 11. In Year 12, Maths Standard and Advanced lessons are 2 hours, and Maths Extension 1, Extension 2 and Chemistry lessons are 2.5 hours.',
  },
  {
    q: 'What is included in the fee?',
    a: 'The term fee covers the weekly lessons plus everything that goes with them: a custom CUBE workbook and homework, a weekly revision quiz, end-of-term exams (and mid-term exams for Maths and Chemistry), marked homework and exams returned with feedback, a term progress report, access to the student portal, and free exam help drop-in sessions.',
  },
  {
    q: 'How do parents track progress?',
    a: 'Every student receives a detailed term report showing their weekly quiz scores, exam results, the topics they have mastered and what to focus on next, with notes from their tutor. Students can also log in to the student portal at any time to see their timetable, homework, resources and past reports.',
  },
]
