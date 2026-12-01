import type { Metadata } from 'next'
import YearCoursePage from '@/components/YearCoursePage'

export const metadata: Metadata = {
  title: 'Year 11 HSC Maths & Chemistry — Chatswood',
  description:
    'Year 11 HSC tutoring at CUBE Tuition in Chatswood — Maths Standard, Advanced, Extension 1 and Chemistry. Small classes of 7, $880 per term with workbooks, weekly quizzes and term exams.',
  alternates: { canonical: '/courses/year-11' },
}

export default function Year11Page() {
  return <YearCoursePage yearId="year-11" />
}
