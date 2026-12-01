import type { Metadata } from 'next'
import YearCoursePage from '@/components/YearCoursePage'

export const metadata: Metadata = {
  title: 'Year 9 Maths & English Tutoring in Chatswood',
  description:
    'Year 9 Maths and English tutoring at CUBE Tuition in Chatswood. Small classes of 7, $650 per term. Workbooks, weekly quizzes, term exams and progress tracking included.',
  alternates: { canonical: '/courses/year-9' },
}

export default function Year9Page() {
  return <YearCoursePage yearId="year-9" />
}
