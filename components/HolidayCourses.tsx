import Link from 'next/link'
import { fetchHolidayCourses, rangeLabel, datesLabel, timeLabel, lengthLabel, priceLabel } from '@/lib/holiday'

// Holiday courses — shown only while the directors have at least one course
// switched on in the portal (Monitoring › Website). With none on, this renders
// nothing and the page reads exactly as it did.

const SUBJECT_TONE: Record<string, { bg: string; fg: string }> = {
  Maths: { bg: '#DEE7FF', fg: '#062E63' },
  English: { bg: '#FCE7F3', fg: '#9D174D' },
  Chemistry: { bg: '#D1FAE5', fg: '#065F46' },
  Science: { bg: '#D1FAE5', fg: '#065F46' },
  Physics: { bg: '#FEF3C7', fg: '#92400E' },
  Biology: { bg: '#D1FAE5', fg: '#065F46' },
}
const toneFor = (subject: string) => SUBJECT_TONE[subject] ?? { bg: '#EEF4FF', fg: '#325099' }

export default async function HolidayCourses() {
  const periods = await fetchHolidayCourses()
  if (periods.length === 0) return null

  return (
    <section id="holiday-courses" className="bg-white px-6 py-16 md:py-20 border-b border-[#DEE7FF]">
      <div className="max-w-6xl mx-auto space-y-14">
        {periods.map((period) => (
          <div key={period.id || period.name}>
            <p
              className="text-[10px] md:text-xs tracking-[0.35em] uppercase text-[#325099] font-semibold mb-4"
              style={{ fontFamily: 'var(--font-outfit)' }}
            >
              Holiday courses
            </p>
            <h2
              className="text-3xl md:text-5xl font-bold tracking-tight text-[#2A2035] leading-tight mb-3"
              style={{ fontFamily: 'var(--font-outfit)' }}
            >
              {period.name}
            </h2>
            <p className="text-sm md:text-base text-[#2A2035]/70 max-w-2xl leading-relaxed mb-8">
              {rangeLabel(period.start, period.end) ? `${rangeLabel(period.start, period.end)}. ` : ''}
              Short, focused courses in small groups at our Chatswood centre.
            </p>

            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {period.courses.map((course) => {
                const tone = toneFor(course.subject)
                const time = timeLabel(course), length = lengthLabel(course), price = priceLabel(course)
                return (
                  <li key={course.id} className="flex flex-col rounded-2xl border border-[#DEE7FF] bg-[#F8FAFF] p-6">
                    {course.subject && (
                      <span
                        className="self-start text-[10px] tracking-[0.18em] uppercase font-semibold px-3 py-1 rounded-full mb-4"
                        style={{ background: tone.bg, color: tone.fg }}
                      >
                        {course.subject}
                      </span>
                    )}
                    <h3 className="text-lg font-semibold text-[#2A2035] leading-snug mb-3" style={{ fontFamily: 'var(--font-outfit)' }}>
                      {course.name}
                    </h3>
                    <dl className="space-y-1.5 text-sm text-[#364466] mb-5">
                      <div className="flex gap-2">
                        <dt className="sr-only">Dates</dt>
                        <dd>{datesLabel(course.dates)}</dd>
                      </div>
                      {time && (
                        <div className="flex gap-2">
                          <dt className="sr-only">Time</dt>
                          <dd>{time}</dd>
                        </div>
                      )}
                      {length && (
                        <div className="flex gap-2">
                          <dt className="sr-only">Length</dt>
                          <dd className="text-[#364466]/70">{length}</dd>
                        </div>
                      )}
                    </dl>
                    <div className="mt-auto flex items-end justify-between gap-3 pt-4 border-t border-[#DEE7FF]">
                      <p className="text-[#2A2035]">
                        {price ? (
                          <>
                            <span className="text-2xl font-bold tabular-nums" style={{ fontFamily: 'var(--font-outfit)' }}>{price}</span>
                            <span className="text-xs text-[#364466]/70 ml-1.5">for the course</span>
                          </>
                        ) : (
                          <span className="text-sm text-[#364466]/80">Fee on enquiry</span>
                        )}
                      </p>
                      <Link
                        href="/contact"
                        className="shrink-0 bg-[#39496B] text-white px-5 py-2.5 rounded-full text-xs font-semibold tracking-[0.12em] cta cta-primary"
                        aria-label={`Enquire about ${course.name}`}
                      >
                        <span className="cta-label">Enquire</span>
                      </Link>
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
