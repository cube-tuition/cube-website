import Link from 'next/link'
import { business } from '@/lib/site'
import {
  type HolidayCourse, type HolidayPeriod,
  rangeLabel, datesLabel, dayLabels, consecutive, timeLabel, lengthLabel, priceLabel, perSessionLabel,
} from '@/lib/holiday'

// The courses of the Summer Holiday Intensive Program page, as the directors
// switch them on in the portal (Monitoring › Website), each with everything a
// family needs to decide: dates, every session day, time, length, price and
// what it covers. With none switched on, the page says they are coming soon.

const SUBJECT_TONE: Record<string, { bg: string; fg: string }> = {
  Maths: { bg: '#DEE7FF', fg: '#062E63' },
  English: { bg: '#FCE7F3', fg: '#9D174D' },
  Chemistry: { bg: '#D1FAE5', fg: '#065F46' },
  Science: { bg: '#D1FAE5', fg: '#065F46' },
  Physics: { bg: '#FEF3C7', fg: '#92400E' },
  Biology: { bg: '#D1FAE5', fg: '#065F46' },
}
const toneFor = (subject: string) => SUBJECT_TONE[subject] ?? { bg: '#EEF4FF', fg: '#325099' }

function Detail({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="text-[10px] tracking-[0.18em] uppercase font-semibold text-[#325099]/70 mb-1">{label}</dt>
      <dd className="text-sm text-[#2A2035]">{children}</dd>
    </div>
  )
}

function CourseCard({ course }: { course: HolidayCourse }) {
  const tone = toneFor(course.subject)
  const time = timeLabel(course), length = lengthLabel(course), price = priceLabel(course), each = perSessionLabel(course)
  const days = dayLabels(course.dates)
  return (
    <li className="flex flex-col rounded-3xl border border-[#DEE7FF] bg-white p-6 md:p-8 shadow-[0_1px_0_rgba(6,46,99,0.04)]">
      {course.subject && (
        <span
          className="self-start text-[10px] tracking-[0.18em] uppercase font-semibold px-3 py-1 rounded-full mb-4"
          style={{ background: tone.bg, color: tone.fg }}
        >
          {course.subject}
        </span>
      )}
      <h3 className="text-xl md:text-2xl font-semibold text-[#2A2035] leading-snug" style={{ fontFamily: 'var(--font-outfit)' }}>
        {course.name}
      </h3>
      {course.summary && <p className="text-sm md:text-base text-[#364466] leading-relaxed mt-3">{course.summary}</p>}

      {course.topics.length > 0 && (
        <div className="mt-6">
          <p className="text-[10px] tracking-[0.18em] uppercase font-semibold text-[#325099]/70 mb-3">What we’ll cover</p>
          <ul className="space-y-2">
            {course.topics.map((t) => (
              <li key={t} className="flex gap-2.5 text-sm text-[#2A2035] leading-snug">
                <span className="text-[#325099] mt-px" aria-hidden>✓</span>
                <span>{t}</span>
              </li>
            ))}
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
      </div>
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
            </div>
            <ul className="grid gap-6 lg:grid-cols-2">
              {period.courses.map((course) => <CourseCard key={course.id} course={course} />)}
            </ul>
          </div>
        ))}

        <div className="rounded-3xl bg-[#062E63] text-white px-6 py-10 md:px-12 md:py-12 md:flex md:items-center md:justify-between gap-8">
          <div className="max-w-xl">
            <h2 className="text-2xl md:text-3xl font-semibold mb-2" style={{ fontFamily: 'var(--font-outfit)' }}>Booking a place</h2>
            <p className="text-sm md:text-base text-[#DCE5FF]/85 leading-relaxed">
              Places are limited so every student gets real attention. Call or email us with the course and your child’s name to book.
            </p>
          </div>
          <div className="flex flex-col gap-2 mt-6 md:mt-0 shrink-0 text-sm md:text-base">
            <a href={`tel:${business.phoneE164}`} className="font-semibold hover:underline">{business.phone}</a>
            <a href={`mailto:${business.email}`} className="text-[#DCE5FF]/85 hover:text-white break-all">{business.email}</a>
            <Link href="/contact" className="text-[#DCE5FF]/85 hover:text-white">Visit us in {business.suburb} →</Link>
          </div>
        </div>
      </div>
    </section>
  )
}
