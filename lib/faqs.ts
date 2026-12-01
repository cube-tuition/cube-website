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
]
