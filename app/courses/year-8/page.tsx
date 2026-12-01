import type { Metadata } from 'next'
import YearCoursePage from '@/components/YearCoursePage'

export const metadata: Metadata = {
  title: 'Year 8 Maths & English Tutoring in Chatswood',
  description:
    'Year 8 Maths and English tutoring at CUBE Tuition in Chatswood. Small classes of 7, $600 per term. Workbooks, weekly quizzes, term exams and progress tracking included.',
  alternates: { canonical: '/courses/year-8' },
}

export default function Year8Page() {
  return <YearCoursePage yearId="year-8" />
}
