import type { Metadata } from 'next'
import YearCoursePage from '@/components/YearCoursePage'

export const metadata: Metadata = {
  title: 'Year 10 Maths & English Tutoring in Chatswood',
  description:
    'Year 10 Maths and English tutoring at CUBE Tuition in Chatswood. Small classes of 7, $650 per term. Workbooks, weekly quizzes, term exams and progress tracking included.',
  alternates: { canonical: '/courses/year-10' },
}

export default function Year10Page() {
  return <YearCoursePage yearId="year-10" />
}
