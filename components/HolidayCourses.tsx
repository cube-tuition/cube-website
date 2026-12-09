import Link from 'next/link'
import { business } from '@/lib/site'
import {
  type HolidayCourse, type HolidayPeriod,
  rangeLabel, datesLabel, dayLabels, consecutive, timeLabel, lengthLabel, priceLabel, perHourLabel, coursePath,
} from '@/lib/holiday'

// The courses of the Summer Holiday Intensive Program page, as the directors
// switch them on in the portal (Monitoring › Website): each period's discounts
// (set for the whole period, on its portal page), then a card per course with
// the essentials (dates, time, length, price, overview and topics), opening the
// course's own page (app/courses/summer-holiday-intensive/[course]) with every
// lesson, the discounts and the Enrol button. With none switched on, the page
// says they are coming soon.

const SUBJECT_TONE: Record<string, { bg: string; fg: string }> = {
  Maths: { bg: '#DEE7FF', fg: '#062E63' },
  English: { bg: '#FCE7F3', fg: '#9D174D' },
  Chemistry: { bg: '#D1FAE5', fg: '#065F46' },
  Science: { bg: '#D1FAE5', fg: '#065F46' },
  Physics: { bg: '#FEF3C7', fg: '#92400E' },
  Biology: { bg: '#D1FAE5', fg: '#065F46' },
}
export const toneFor = (subject: string) => SUBJECT_TONE[subject] ?? { bg: '#EEF4FF', fg: '#325099' }

export function Detail({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="text-[10px] tracking-[0.18em] uppercase font-semibold text-[#325099]/70 mb-1">{label}</dt>
      <dd className="text-sm text-[#2A2035]">{children}</dd>
    </div>
  )
}

function CourseCard({ course }: { course: HolidayCourse }) {
  const tone = toneFor(course.subject)
  const time = timeLabel(course), length = lengthLabel(course), price = priceLabel(course), each = perHourLabel(course)
  const days = dayLabels(course.dates)
  // What it covers: the topics if any were written, else the lesson titles.
  const cover = course.topics.length ? course.topics : course.lessons.map((l) => l.title).filter(Boolean)
  return (
    <li className="flex">
      <Link href={coursePath(course)}
        className="group flex flex-col w-full rounded-3xl border border-[#DEE7FF] bg-white p-6 md:p-8 shadow-[0_1px_0_rgba(6,46,99,0.04)] transition hover:border-[#325099]/50 hover:shadow-[0_8px_30px_rgba(6,46,99,0.08)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#325099]">
      {course.subject && (
        <span
          className="self-start text-[10px] tracking-[0.18em] uppercase font-semibold px-3 py-1 rounded-full mb-4"
          style={{ background: tone.bg, color: tone.fg }}
        >
          {course.subject}
        </span>
      )}
      <h3 className="text-xl md:text-2xl font-semibold text-[#2A2035] leading-snug group-hover:text-[#062E63]" style={{ fontFamily: 'var(--font-outfit)' }}>
        {course.name}
      </h3>
      {course.summary && <p className="text-sm md:text-base text-[#364466] leading-relaxed mt-3">{course.summary}</p>}

      {cover.length > 0 && (
        <div className="mt-6">
          <p className="text-[10px] tracking-[0.18em] uppercase font-semibold text-[#325099]/70 mb-3">What we’ll cover</p>
          <ul className="space-y-2">
            {cover.slice(0, 5).map((t, i) => (
              <li key={i} className="flex gap-2.5 text-sm text-[#2A2035] leading-snug">
                <span className="text-[#325099] mt-px" aria-hidden>✓</span>
                <span>{t}</span>
              </li>
            ))}
            {cover.length > 5 && <li className="text-sm text-[#364466]/70 pl-6">and {cover.length - 5} more</li>}
          </ul>
        </div>
      )}

      <dl className="grid grid-cols-2 gap-x-6 gap-y-4 mt-6 pt-6 border-t border-[#DEE7FF]">
        <Detail label="Dates">{datesLabel(course.dates)}</Detail>
        <Detail label="Time">{time || 'To be announced'}</Detail>
        {length && <Detail label="Length">{length}</Detail>}
        <Detail label="Where">{business.suburb} centre</Detail>
      </dl>

      {days.length > 1 && !consecutive(course.dates) && (
        <div className="mt-4">
          <p className="text-[10px] tracking-[0.18em] uppercase font-semibold text-[#325099]/70 mb-2">Sessions</p>
          <ul className="flex flex-wrap gap-1.5">
            {days.map((d) => (
              <li key={d} className="text-xs text-[#364466] bg-[#F4F7FC] border border-[#DEE7FF] rounded-full px-2.5 py-1 tabular-nums">{d}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-auto pt-6">
        <div className="flex items-baseline flex-wrap gap-x-2 gap-y-1 rounded-2xl bg-[#F8FAFF] border border-[#DEE7FF] px-5 py-4">
          {price ? (
            <>
              <span className="text-3xl font-bold tabular-nums text-[#062E63]" style={{ fontFamily: 'var(--font-outfit)' }}>{price}</span>
              <span className="text-sm text-[#364466]/80">for the whole course</span>
              {each && <span className="text-xs text-[#364466]/60 ml-auto">{each}</span>}
            </>
          ) : (
            <span className="text-sm text-[#364466]/80">Fee to be announced</span>
          )}
        </div>
        <p className="mt-4 flex items-center justify-between text-sm font-semibold text-[#325099]">
          <span>{course.lessons.some((l) => l.title || l.points.length) ? 'See each lesson and enrol' : 'More details and enrol'}</span>
          <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
        </p>
      </div>
      </Link>
    </li>
  )
}

export default function HolidayCourses({ periods }: { periods: HolidayPeriod[] }) {
  if (periods.length === 0) {
    return (
      <section className="px-6 py-16 md:py-20">
        <div className="max-w-2xl mx-auto text-center rounded-3xl border border-[#DEE7FF] bg-[#F8FAFF] px-6 py-12">
          <h2 className="text-2xl md:text-3xl font-semibold text-[#2A2035] mb-3" style={{ fontFamily: 'var(--font-outfit)' }}>
            Courses coming soon
          </h2>
          <p className="text-sm md:text-base text-[#364466] leading-relaxed">
            Our next holiday courses will be listed here with their dates, times and fees as soon as they are confirmed.
          </p>
        </div>
      </section>
    )
  }

  return (
    <section className="px-6 py-16 md:py-20">
      <div className="max-w-6xl mx-auto space-y-16">
        {periods.map((period) => (
          <div key={period.id || period.name}>
            <div className="mb-8">
              <h2 className="text-2xl md:text-4xl font-bold tracking-tight text-[#2A2035] leading-tight" style={{ fontFamily: 'var(--font-outfit)' }}>
                {period.name}
              </h2>
              {rangeLabel(period.start, period.end) && (
                <p className="text-sm md:text-base text-[#364466]/80 mt-2">{rangeLabel(period.start, period.end)}</p>
              )}
              {period.discounts.length > 0 && (
                <div className="mt-6">
                  <p className="text-[10px] tracking-[0.18em] uppercase font-semibold text-[#325099]/70 mb-3">Discounts on every course</p>
                  <ul className="flex flex-wrap gap-3">
                    {period.discounts.map((d) => (
                      <li key={`${d.name}|${d.detail}`} className="rounded-2xl border border-[#F5D58A] bg-[#FFFBEB] px-4 py-3 sm:max-w-sm">
                        {d.name && <p className="text-sm font-semibold text-[#7C4A03]">{d.name}</p>}
                        {d.detail && <p className="text-sm text-[#92400E]/90 leading-snug">{d.detail}</p>}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
            <ul className="grid gap-6 lg:grid-cols-2">
              {period.courses.map((course) => <CourseCard key={course.id} course={course} />)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
