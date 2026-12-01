import type { Metadata } from 'next'
import YearCoursePage from '@/components/YearCoursePage'

export const metadata: Metadata = {
  title: 'Year 6 Maths & English Tutoring in Chatswood',
  description:
    'Year 6 Maths and English tutoring at CUBE Tuition in Chatswood. Small classes of 7, $600 per term. Workbooks, weekly quizzes, term exams and progress tracking included.',
  alternates: { canonical: '/courses/year-6' },
}

export default function Year6Page() {
  return <YearCoursePage yearId="year-6" />
}
