import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Book Your Free 2-Week Trial',
  description:
    'Book a free 2-week trial at CUBE Tuition in Chatswood. Tell us the year group and subject, and we will place the student in the right class and reply within 1 business day.',
  alternates: { canonical: '/free-trial-form' },
}

export default function FreeTrialFormLayout({ children }: { children: React.ReactNode }) {
  return children
}
