import type { Metadata } from 'next'
import JsonLd from '@/components/JsonLd'
import { faqs } from '@/lib/faqs'
import { ORGANIZATION_ID } from '@/lib/structured-data'

export const metadata: Metadata = {
  title: 'Tutoring FAQ — Fees, Trials & Enrolment',
  description:
    'Answers to common questions about CUBE Tuition — class sizes, lesson length, what the fee includes, progress reports, the 2-week free trial and how to enrol.',
  alternates: { canonical: '/faq' },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  publisher: { '@id': ORGANIZATION_ID },
  mainEntity: faqs.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
}

export default function FaqLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={faqSchema} />
      {children}
    </>
  )
}
