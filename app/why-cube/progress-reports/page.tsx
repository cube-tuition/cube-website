import Link from 'next/link'
import WhyCubeHero from '@/components/WhyCubeHero'
import CtaBanner from '@/components/CtaBanner'
import ReportPreview from '@/components/ReportPreview'
import PortalPreview from '@/components/PortalPreview'
import AnalyticsPreview from '@/components/AnalyticsPreview'
import { practiceQuestions } from '@/components/PracticeQuestions'

export const metadata = {
  title: 'Progress Reports & Analytics',
  description:
    'Detailed term reports, weekly quiz tracking and visual progress dashboards — every CUBE student and parent sees exactly where they stand and what to focus on next.',
  alternates: { canonical: '/why-cube/progress-reports' },
}

// ── Mockups (moved from former homepage section) ───────────────────────────

// ── Page ────────────────────────────────────────────────────────────────────

export default function ProgressReportsPage() {
  return (
    <main>
      <WhyCubeHero
        tagline="Progress Tracking & Analytics"
        heading="Progress Reporting & Analytics, Every Term"
        description="Every CUBE student gets detailed reports, performance analytics, and a personal portal — so learning never stops outside the classroom."
      />

      <section className="bg-[#F8FAFF] border-t border-b border-[#DEE7FF] px-6 py-24">
        <div className="max-w-6xl mx-auto flex flex-col gap-40">
          {/* Row 1 — Reports */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <p
                className="text-xs tracking-[0.3em] uppercase text-[#325099] font-semibold mb-4"
                style={{ fontFamily: 'var(--font-outfit)' }}
              >
                Progress Reports
              </p>
              <h2
                className="text-2xl md:text-3xl font-light text-[#364466] mb-5 leading-snug"
                style={{ fontFamily: 'var(--font-outfit)' }}
              >
                Clear reports, every term
              </h2>
              <p className="text-gray-500 text-sm leading-relaxed mb-6">
                Every student receives a detailed term report showing quiz scores,
                mid-term and end-of-term exam results, areas mastered, and exactly
                what to focus on next.
              </p>
              <ul className="space-y-2">
                {[
                  'Quiz scores tracked week by week',
                  'Mid-term and end-of-term exam breakdowns',
                  'Colour-coded performance by topic',
                  'Teacher notes and recommended next steps',
                ].map(p => (
                  <li key={p} className="flex items-start gap-2 text-sm text-gray-500">
                    <span className="text-[#325099] mt-0.5">✓</span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
            <div className="md:pl-8">
              <ReportPreview />
            </div>
          </div>

          {/* Row 2 — Analytics (reversed) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="md:pr-8 order-2 md:order-1">
              <AnalyticsPreview />
            </div>
            <div className="order-1 md:order-2">
              <p
                className="text-xs tracking-[0.3em] uppercase text-[#325099] font-semibold mb-4"
                style={{ fontFamily: 'var(--font-outfit)' }}
              >
                Analytics
              </p>
              <h2
                className="text-2xl md:text-3xl font-light text-[#364466] mb-5 leading-snug"
                style={{ fontFamily: 'var(--font-outfit)' }}
              >
                Data-driven progress tracking
              </h2>
              <p className="text-gray-500 text-sm leading-relaxed mb-6">
                Visual dashboards show performance trends over time so students
                and parents can see exactly how much improvement is happening
                each term.
              </p>
              <ul className="space-y-2">
                {[
                  'Performance trend graphs by subject',
                  'Comparison against class average',
                  'Homework completion rates',
                  'Exam score history at a glance',
                ].map(p => (
                  <li key={p} className="flex items-start gap-2 text-sm text-gray-500">
                    <span className="text-[#325099] mt-0.5">✓</span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Row 3 — Portal */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <p
                className="text-xs tracking-[0.3em] uppercase text-[#325099] font-semibold mb-4"
                style={{ fontFamily: 'var(--font-outfit)' }}
              >
                Student Portal
              </p>
              <h2
                className="text-2xl md:text-3xl font-light text-[#364466] mb-5 leading-snug"
                style={{ fontFamily: 'var(--font-outfit)' }}
              >
                Everything in one place
              </h2>
              <p className="text-gray-500 text-sm leading-relaxed mb-6">
                Students log in to access their timetable, homework, resources,
                and past reports — all in one clean, easy-to-use portal.
              </p>
              <ul className="space-y-2">
                {[
                  'Access homework and workbooks online',
                  'View upcoming class schedules',
                  'View past reports and exams',
                  'Message your tutor directly',
                ].map(p => (
                  <li key={p} className="flex items-start gap-2 text-sm text-gray-500">
                    <span className="text-[#325099] mt-0.5">✓</span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
            <div className="md:pl-8">
              <PortalPreview practice={practiceQuestions} />
            </div>
          </div>
        </div>
      </section>

      {/* Cross-link to other differentiators */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <p className="text-xs tracking-[0.3em] uppercase text-[#325099]/70 font-semibold text-center mb-6">
          Also explore
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { href: '/why-cube/resources',     label: 'Extensive Resources' },
            { href: '/why-cube/small-classes', label: 'Small Classes' },
            { href: '/why-cube/exam-help',     label: 'Exam Help Drop-in' },
          ].map(item => (
            <Link
              key={item.href}
              href={item.href}
              className="group rounded-xl border border-[#DEE7FF] bg-white px-5 py-4 hover:border-[#BACBFF] hover:bg-[#F8FAFF] transition flex items-center justify-between"
            >
              <span className="text-sm font-semibold text-[#364466]">{item.label}</span>
              <span className="text-[#325099] transition-transform group-hover:translate-x-1">→</span>
            </Link>
          ))}
        </div>
      </section>

      <CtaBanner />
    </main>
  )
}
