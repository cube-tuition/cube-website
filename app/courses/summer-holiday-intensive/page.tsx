import type { Metadata } from 'next'
import HolidayCourses from '@/components/HolidayCourses'
import JsonLd from '@/components/JsonLd'
import { coursePath, fetchHolidayCourses } from '@/lib/holiday'
import { SITE_URL, business } from '@/lib/site'
import { ORGANIZATION_ID } from '@/lib/structured-data'

// Summer Holiday Intensive Program — every holiday course the directors have
// switched on in the portal (Monitoring › Website), re-read every five minutes
// (lib/holiday). Reached from the Courses menu. Each card opens the course's
// own page ([course]/page.tsx).

export const revalidate = 300

const PATH = '/courses/summer-holiday-intensive'

export const metadata: Metadata = {
  title: 'Summer Holiday Intensive Program in Chatswood',
  description:
    'Short, focused summer holiday courses in Maths, English and Chemistry at CUBE Tuition in Chatswood. Small groups, daily sessions, with dates, times, fees and topics for every course.',
  alternates: { canonical: PATH },
}

export default async function SummerHolidayIntensivePage() {
  const periods = await fetchHolidayCourses()
  const url = `${SITE_URL}${PATH}`

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: business.name, item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Summer Holiday Intensive Program', item: url },
        ],
      },
      ...periods.flatMap((p) => p.courses.map((c) => ({
        '@type': 'Course',
        name: c.name,
        description: c.summary || `${c.name} at ${business.name} in ${business.suburb}.`,
        url: `${SITE_URL}${coursePath(c)}`,
        provider: { '@id': ORGANIZATION_ID },
        ...(c.price != null ? { offers: { '@type': 'Offer', price: c.price, priceCurrency: 'AUD', category: 'Paid', url: `${SITE_URL}${coursePath(c)}` } } : {}),
        ...(c.dates.length ? {
          hasCourseInstance: {
            '@type': 'CourseInstance',
            courseMode: 'Onsite',
            location: `${business.suburb} ${business.state}`,
            startDate: c.dates[0],
            endDate: c.dates[c.dates.length - 1],
          },
        } : {}),
      }))),
    ],
  }

  return (
    <main>
      <JsonLd data={schema} />
      <section className="bg-gradient-to-r from-[#F8FAFF] via-[#EEF4FF] to-[#BACBFF] px-6 py-20 md:py-24">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-xs md:text-sm tracking-[0.35em] text-[#325099] font-semibold uppercase mb-5">
            CUBE Courses
          </p>
          <h1 className="text-3xl md:text-5xl font-light tracking-wide text-[#364466] mb-6 leading-tight">
            Summer Holiday Intensive Program
          </h1>
          <p className="text-gray-600 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Short, focused courses over the summer holidays, taught in small groups at our {business.suburb} centre,
            so students start the new school year ahead.
          </p>
        </div>
      </section>

      <HolidayCourses periods={periods} />
    </main>
  )
}
