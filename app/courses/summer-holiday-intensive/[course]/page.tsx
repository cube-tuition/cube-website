import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound, permanentRedirect } from 'next/navigation'
import JsonLd from '@/components/JsonLd'
import { Detail, toneFor } from '@/components/HolidayCourses'
import {
  HOLIDAY_PATH, coursePath, courseIdFrom, dayLabels, datesLabel, enrolUrl, fetchHolidayCourse, lengthLabel,
  perSessionLabel, priceLabel, timeLabel,
} from '@/lib/holiday'
import { SITE_URL, business } from '@/lib/site'
import { ORGANIZATION_ID } from '@/lib/structured-data'

// One holiday course's own page, opened from its card on the Summer Holiday
// Intensive Program page: everything the directors wrote for it in the portal
// (the holiday course's page there, in set fields), laid out the same way for
// every course: overview, what it covers, each lesson against its date, the
// discount options, and the Enrol button to the portal's enrolment form.
// A course that is switched off is not found. Re-read every five minutes.

export const revalidate = 300

type Props = { params: Promise<{ course: string }> }

async function load(slug: string) {
  const id = courseIdFrom(slug)
  return id == null ? null : fetchHolidayCourse(id)
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const found = await load((await params).course)
  if (!found) return { title: 'Holiday course' }
  const { course } = found
  return {
    title: `${course.name} in ${business.suburb}`,
    description: course.summary || `${course.name}: a holiday course at ${business.name} in ${business.suburb}, with dates, times, each lesson and the fee.`,
    alternates: { canonical: coursePath(course) },
  }
}

const Label = ({ children }: { children: React.ReactNode }) => (
  <p className="text-[10px] tracking-[0.18em] uppercase font-semibold text-[#325099]/70 mb-3">{children}</p>
)

export default async function HolidayCoursePage({ params }: Props) {
  const slug = (await params).course
  const found = await load(slug)
  if (!found) notFound()
  const { course, period } = found
  if (slug !== coursePath(course).split('/').pop()) permanentRedirect(coursePath(course))   // a renamed course keeps one address

  const tone = toneFor(course.subject)
  const time = timeLabel(course), length = lengthLabel(course), price = priceLabel(course), each = perSessionLabel(course)
  const days = dayLabels(course.dates)
  const written = course.lessons.some((l) => l.title || l.points.length)
  const enrol = enrolUrl(course.id)
  const url = `${SITE_URL}${coursePath(course)}`

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: business.name, item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Summer Holiday Intensive Program', item: `${SITE_URL}${HOLIDAY_PATH}` },
          { '@type': 'ListItem', position: 3, name: course.name, item: url },
        ],
      },
      {
        '@type': 'Course',
        name: course.name,
        description: course.summary || `${course.name} at ${business.name} in ${business.suburb}.`,
        url,
        provider: { '@id': ORGANIZATION_ID },
        ...(course.topics.length ? { teaches: course.topics } : {}),
        ...(course.price != null ? { offers: { '@type': 'Offer', price: course.price, priceCurrency: 'AUD', category: 'Paid', url } } : {}),
        ...(course.dates.length ? {
          hasCourseInstance: {
            '@type': 'CourseInstance', courseMode: 'Onsite', location: `${business.suburb} ${business.state}`,
            startDate: course.dates[0], endDate: course.dates[course.dates.length - 1],
          },
        } : {}),
      },
    ],
  }

  return (
    <main>
      <JsonLd data={schema} />
      <section className="bg-gradient-to-r from-[#F8FAFF] via-[#EEF4FF] to-[#BACBFF] px-6 pt-10 pb-14 md:pt-14 md:pb-20">
        <div className="max-w-6xl mx-auto">
          <Link href={HOLIDAY_PATH} className="text-xs md:text-sm font-semibold text-[#325099] hover:underline">← Summer Holiday Intensive Program</Link>
          <div className="mt-6 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 mb-4">
              {course.subject && (
                <span className="text-[10px] tracking-[0.18em] uppercase font-semibold px-3 py-1 rounded-full" style={{ background: tone.bg, color: tone.fg }}>
                  {course.subject}
                </span>
              )}
              <span className="text-[10px] tracking-[0.18em] uppercase font-semibold px-3 py-1 rounded-full bg-white/70 text-[#325099]">{period.name}</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-semibold tracking-tight text-[#2A2035] leading-tight" style={{ fontFamily: 'var(--font-outfit)' }}>
              {course.name}
            </h1>
            {course.summary && <p className="text-base md:text-lg text-[#364466] leading-relaxed mt-4">{course.summary}</p>}
          </div>
        </div>
      </section>

      <section className="px-6 py-12 md:py-16">
        <div className="max-w-6xl mx-auto grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-14">
          <div className="space-y-12 min-w-0">
            {course.topics.length > 0 && (
              <div>
                <Label>What we’ll cover</Label>
                <ul className="grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
                  {course.topics.map((t, j) => (
                    <li key={j} className="flex gap-2.5 text-sm md:text-base text-[#2A2035] leading-snug">
                      <span className="text-[#325099] mt-px" aria-hidden>✓</span>
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {days.length > 0 && (
              <div>
                <Label>{written ? 'Lesson by lesson' : 'Sessions'}</Label>
                {written ? (
                  <ol className="relative space-y-4 before:absolute before:left-[15px] before:top-3 before:bottom-3 before:w-px before:bg-[#DEE7FF]">
                    {days.map((day, i) => {
                      const l = course.lessons[i]
                      return (
                        <li key={day} className="relative flex gap-4">
                          <span className="relative z-10 mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#062E63] text-xs font-bold text-white tabular-nums">{i + 1}</span>
                          <div className="flex-1 min-w-0 rounded-2xl border border-[#DEE7FF] bg-white px-5 py-4">
                            <p className="text-xs font-semibold text-[#325099] tabular-nums">Lesson {i + 1} · {day}{time ? ` · ${time}` : ''}</p>
                            <p className="text-base md:text-lg font-semibold text-[#2A2035] mt-1" style={{ fontFamily: 'var(--font-outfit)' }}>
                              {l?.title || (l?.points.length ? `Lesson ${i + 1}` : 'To be announced')}
                            </p>
                            {l && l.points.length > 0 && (
                              <ul className="mt-2 space-y-1.5">
                                {l.points.map((p, j) => (
                                  <li key={j} className="flex gap-2.5 text-sm text-[#364466] leading-snug">
                                    <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#325099]/60" aria-hidden />
                                    <span>{p}</span>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>
                        </li>
                      )
                    })}
                  </ol>
                ) : (
                  <ul className="flex flex-wrap gap-2">
                    {days.map((d) => (
                      <li key={d} className="text-sm text-[#364466] bg-[#F4F7FC] border border-[#DEE7FF] rounded-full px-3 py-1.5 tabular-nums">{d}</li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            {course.discounts.length > 0 && (
              <div>
                <Label>Discounts</Label>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {course.discounts.map((d) => (
                    <li key={`${d.name}|${d.detail}`} className="rounded-2xl border border-[#F5D58A] bg-[#FFFBEB] px-5 py-4">
                      {d.name && <p className="text-sm md:text-base font-semibold text-[#7C4A03]">{d.name}</p>}
                      {d.detail && <p className="text-sm text-[#92400E]/90 mt-0.5 leading-snug">{d.detail}</p>}
                    </li>
                  ))}
                </ul>
                <p className="text-xs text-[#364466]/70 mt-3">Discounts are applied when we confirm your place: mention any that apply in the enrolment form’s notes.</p>
              </div>
            )}
          </div>

          <aside className="order-first lg:order-none lg:sticky lg:top-24 self-start w-full rounded-3xl border border-[#DEE7FF] bg-white p-6 md:p-7 shadow-[0_1px_0_rgba(6,46,99,0.04)]">
            <div className="flex items-baseline flex-wrap gap-x-2 gap-y-1">
              {price ? (
                <>
                  <span className="text-4xl font-bold tabular-nums text-[#062E63]" style={{ fontFamily: 'var(--font-outfit)' }}>{price}</span>
                  <span className="text-sm text-[#364466]/80">for the whole course</span>
                  {each && <span className="basis-full text-xs text-[#364466]/60">{each}</span>}
                </>
              ) : (
                <span className="text-sm text-[#364466]/80">Fee to be announced</span>
              )}
            </div>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-4 mt-6 pt-6 border-t border-[#DEE7FF]">
              <div className="col-span-2"><Detail label="Dates">{datesLabel(course.dates)}</Detail></div>
              <Detail label="Time">{time || 'To be announced'}</Detail>
              {length && <Detail label="Length">{length}</Detail>}
              <div className="col-span-2"><Detail label="Where">{business.street}, {business.suburb}</Detail></div>
            </dl>
            <a href={enrol}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#062E63] px-7 py-3.5 text-sm md:text-base font-semibold text-white transition hover:bg-[#325099]">
              Enrol now <span aria-hidden>→</span>
            </a>
            <p className="text-xs text-[#364466]/60 mt-3 text-center">Places are limited. We confirm every place before sending an invoice.</p>
          </aside>
        </div>
      </section>

      <section className="px-6 pb-16 md:pb-24">
        <div className="max-w-6xl mx-auto rounded-3xl bg-[#062E63] text-white px-6 py-10 md:px-12 md:py-12 md:flex md:items-center md:justify-between gap-8">
          <div className="max-w-xl">
            <h2 className="text-2xl md:text-3xl font-semibold mb-2" style={{ fontFamily: 'var(--font-outfit)' }}>Ready to enrol?</h2>
            <p className="text-sm md:text-base text-[#DCE5FF]/85 leading-relaxed">
              Send us the enrolment form and we’ll be in touch to confirm the place and send the invoice.
            </p>
          </div>
          <a href={enrol} className="mt-6 md:mt-0 inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm md:text-base font-semibold text-[#062E63] transition hover:bg-[#DCE5FF]">
            Enrol now <span aria-hidden>→</span>
          </a>
        </div>
      </section>
    </main>
  )
}
