import type { Metadata } from 'next'
import YearCoursePage from '@/components/YearCoursePage'

export const metadata: Metadata = {
  title: 'Year 12 HSC Maths & Chemistry — Chatswood',
  description:
    'Year 12 HSC tutoring at CUBE Tuition in Chatswood — Maths Standard, Advanced, Ext 1, Ext 2 and Chemistry. Small classes of 7 with workbooks, weekly quizzes and term exams included.',
  alternates: { canonical: '/courses/year-12' },
}

export default function Year12Page() {
  return <YearCoursePage yearId="year-12" />
}
