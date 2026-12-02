import Link from 'next/link'
import { courseData } from '@/lib/courses'
import CourseCard from '@/components/CourseCard'
import CtaBanner from '@/components/CtaBanner'
import JsonLd from '@/components/JsonLd'
import { SITE_URL, business } from '@/lib/site'
import { ORGANIZATION_ID } from '@/lib/structured-data'
import { notFound } from 'next/navigation'

// Pick a max-width per card so we fit more per row when there are more subjects.
// max-w-6xl container is 1152px; cards must total < that (incl. gaps) to fit a row.
function cardMaxWidth(count: number): string {
  if (count <= 2) return 'max-w-[420px]' // 2 per row (Y4-10)
  // 3, 4, or 5 cards all use 3 per row.
  // Y11 (4) → 3 + 1, Y12 (5) → 3 + 2.
  return 'max-w-[340px]'
}

const icon = (path: React.ReactNode) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    {path}
  </svg>
)

// Each card links to the "Why CUBE" page that explains it in full.
const FEATURES = [
  {
    href: '/why-cube/small-classes',
    eyebrow: 'Class size',
    title: 'Small classes',
    body: 'Maximum 7 students per class. Tutors give every student individual attention while keeping a strong class culture.',
    cta: 'How classes run',
    icon: icon(
      <>
        <circle cx="9" cy="8" r="3.2" />
        <path d="M3 19c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5" />
        <circle cx="17.5" cy="9" r="2.4" />
        <path d="M16.5 13.7c2.6.2 4.5 2 4.5 4.8" />
      </>,
    ),
  },
  {
    href: '/why-cube/resources',
    eyebrow: 'Resources',
    title: 'Weekly materials',
    body: 'Every course includes structured workbooks, homework, revision quizzes and additional practice questions.',
    cta: 'See real examples',
    icon: icon(
      <>
        <path d="M12 6.5C10.2 5.2 7.7 4.6 4 4.8v13c3.7-.2 6.2.4 8 1.7" />
        <path d="M12 6.5c1.8-1.3 4.3-1.9 8-1.7v13c-3.7-.2-6.2.4-8 1.7" />
        <path d="M12 6.5v13" />
      </>,
    ),
  },
  {
    href: '/why-cube/progress-reports',
    eyebrow: 'Progress tracking',
    title: 'Reports & analytics',
    body: 'Detailed term reports, weekly quiz tracking and visual progress dashboards — so students and parents always know exactly where they stand and what to work on next.',
    cta: 'See a sample report',
    icon: icon(
      <>
        <path d="M4 4v15.5h16" />
        <path d="M7.5 14.5l3.5-4 3 2.5 4.5-6" />
      </>,
    ),
  },
]

export default function YearCoursePage({ yearId }: { yearId: string }) {
  const data = courseData[yearId]
  if (!data) return notFound()

  const maxW = cardMaxWidth(data.subjects.length)
  const year = yearId.replace('year-', 'Year ')
  const url = `${SITE_URL}/courses/${yearId}`

  // Tells search engines what each course is, what it costs and how it runs,
  // and where this page sits in the site.
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: business.name, item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: data.heading, item: url },
        ],
      },
      ...data.subjects.map((s) => ({
        '@type': 'Course',
        name: `${year} ${s.name}`,
        description: `${year} ${s.name} tutoring at ${business.name} in ${business.suburb}: one ${s.hoursPerLesson}-hour small-group lesson a week for ${s.weeks} weeks, in classes capped at 7 students.`,
        url,
        provider: { '@id': ORGANIZATION_ID },
        offers: { '@type': 'Offer', price: s.price, priceCurrency: 'AUD', category: 'Paid', url },
        hasCourseInstance: {
          '@type': 'CourseInstance',
          courseMode: 'Onsite',
          location: `${business.suburb} ${business.state}`,
          courseSchedule: {
            '@type': 'Schedule',
            repeatFrequency: 'Weekly',
            repeatCount: s.weeks,
            duration: `PT${Math.floor(s.hoursPerLesson)}H${s.hoursPerLesson % 1 ? '30M' : ''}`,
          },
        },
      })),
    ],
  }

  return (
    <main>
      <JsonLd data={schema} />
      {/* Hero */}
      <section className="bg-gradient-to-r from-[#F8FAFF] via-[#EEF4FF] to-[#BACBFF] px-6 py-24">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-xs md:text-sm tracking-[0.35em] text-[#325099] font-semibold uppercase mb-5">
            CUBE Courses
          </p>

          <h1 className="text-3xl md:text-5xl font-light tracking-wide text-[#364466] mb-6 leading-tight">
            {data.heading}
          </h1>

          <p className="text-gray-600 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            {data.intro}
          </p>
        </div>
      </section>

      {/* Course Overview */}
      <section className="bg-white px-6 py-20">
        <div className="max-w-6xl mx-auto">
          {/* Three reasons, each leading to its own page */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-16">
            {FEATURES.map((f) => (
              <Link
                key={f.href}
                href={f.href}
                className="group relative flex flex-col rounded-3xl border border-[#DEE7FF] bg-white p-7 overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-[#BACBFF] hover:shadow-xl hover:shadow-[#325099]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#325099]"
              >
                {/* Soft wash that fades in on hover */}
                <span className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#F8FAFF] via-white to-[#EEF2FF] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                <span className="relative flex items-center justify-between mb-6">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EEF2FF] text-[#325099] transition-colors duration-300 group-hover:bg-[#364466] group-hover:text-white">
                    {f.icon}
                  </span>
                  <span className="text-[10px] tracking-[0.25em] uppercase text-[#325099]/70 font-semibold">
                    {f.eyebrow}
                  </span>
                </span>

                <h2 className="relative text-xl font-semibold text-[#364466] mb-2">{f.title}</h2>
                <p className="relative text-sm text-gray-500 leading-relaxed mb-6 flex-1">{f.body}</p>

                <span className="relative inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#325099]">
                  {f.cta}
                  <span className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
                </span>
              </Link>
            ))}
          </div>

          {/* What this year covers */}
          <div className="mb-16">
            <div className="mb-8 text-center">
              <p className="text-xs md:text-sm tracking-[0.35em] text-[#325099] font-semibold uppercase mb-4">
                What we cover
              </p>
              <h2 className="text-3xl md:text-4xl font-light tracking-wide text-[#364466]">
                {year} topics
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {data.covers.map((c) => (
                <div key={c.subject} className="rounded-[2rem] border border-[#DEE7FF] bg-[#F8FAFF] p-8">
                  <h3 className="text-xl font-semibold text-[#364466] mb-4">{c.subject}</h3>
                  <ul className="flex flex-wrap gap-2">
                    {c.topics.map((t) => (
                      <li key={t} className="text-sm text-[#364466] bg-white border border-[#DEE7FF] rounded-full px-3.5 py-1.5">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="text-sm text-gray-500 text-center mt-6 max-w-2xl mx-auto leading-relaxed">
              Topics follow the NSW syllabus and change each term. See the{' '}
              <Link href="/timetable" className="text-[#325099] font-semibold underline underline-offset-2 hover:text-[#364466]">
                current {year} class times
              </Link>{' '}
              or{' '}
              <Link href="/free-trial" className="text-[#325099] font-semibold underline underline-offset-2 hover:text-[#364466]">
                try a class free for two weeks
              </Link>
              .
            </p>
          </div>

          {/* Course Cards */}
          <div className="mb-12 text-center">
            <p className="text-xs md:text-sm tracking-[0.35em] text-[#325099] font-semibold uppercase mb-4">
              Available Subjects
            </p>

            <h2 className="text-3xl md:text-4xl font-light tracking-wide text-[#364466]">
              Choose your course
            </h2>
          </div>

          <div className="flex flex-wrap justify-center gap-6">
            {data.subjects.map((subject) => (
              <div key={subject.name} className={`w-full ${maxW} flex`}>
                <CourseCard {...subject} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </main>
  )
}
