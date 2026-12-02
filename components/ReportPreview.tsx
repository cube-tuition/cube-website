'use client'

import { useState } from 'react'

/**
 * A replica of the end-of-term report that the CUBE portal generates for
 * parents (portal: components/reports/StudentReport.js and
 * StudentExamAnalysisView.js). The layout, sections, labels and colours follow
 * the real report; every name, mark and comment below is invented.
 */

const TERM = 'Term 3 · 2026'
const CLASS_NAME = 'Y9 Maths'
const STUDENT = 'Sample Student'
const BLUE = '#062E63' // the portal's Mathematics accent
const LINE = '#325099'

const PAGES = ['Summary', 'Pre / post test', 'Quiz trend', 'Exam analytics'] as const

type Status = 'present' | 'late' | 'absent'
const WEEKS: { week: number; status: Status; hw: 'A' | 'B' | null; score: number | null }[] = [
  { week: 2, status: 'present', hw: 'B', score: 72 },
  { week: 3, status: 'present', hw: 'A', score: 78 },
  { week: 4, status: 'late',    hw: 'B', score: 70 },
  { week: 5, status: 'present', hw: 'A', score: 82 },
  { week: 6, status: 'absent',  hw: null, score: null },
  { week: 7, status: 'present', hw: 'B', score: 85 },
  { week: 8, status: 'present', hw: 'A', score: 90 },
  { week: 9, status: 'present', hw: 'A', score: 94 },
]

const ATT = {
  present: { bar: '#10b981', bg: '#D1FAE5', fg: '#065F46', label: 'Present' },
  late:    { bar: '#f59e0b', bg: '#FEF3C7', fg: '#92400E', label: 'Late' },
  absent:  { bar: '#ef4444', bg: '#FEE2E2', fg: '#991B1B', label: 'Absent' },
}
const HW = {
  A: { bg: '#D1FAE5', fg: '#065F46' },
  B: { bg: '#DEE7FF', fg: '#062E63' },
}

const CRITERIA: { label: string; grade: 'A' | 'B' | 'C' | 'D' }[] = [
  { label: 'Subject Knowledge & Understanding', grade: 'A' },
  { label: 'Class Participation & Engagement', grade: 'B' },
  { label: 'Class Behaviour', grade: 'A' },
  { label: 'Homework Effort & Completion', grade: 'B' },
]
const GRADE = { A: '#10B981', B: '#325099', C: '#F59E0B', D: '#EF4444' }

const PREPOST = [
  { topic: 'Indices', pre: 50, post: 90 },
  { topic: 'Equations', pre: 40, post: 80 },
  { topic: 'Linear graphs', pre: 30, post: 70 },
  { topic: 'Trigonometry', pre: 50, post: 80 },
]

const EXAM = [
  { topic: 'Indices', got: 9, max: 10, cls: 74 },
  { topic: 'Simultaneous Equations', got: 10, max: 12, cls: 70 },
  { topic: 'Algebraic Techniques', got: 7, max: 10, cls: 72 },
  { topic: 'Financial Maths', got: 9, max: 10, cls: 76 },
  { topic: 'Trigonometry', got: 4, max: 8, cls: 64 },
]
const band = (p: number) =>
  p >= 80 ? { color: '#059669', bg: '#D1FAE5', label: 'Strong' }
  : p >= 60 ? { color: '#D97706', bg: '#FEF3C7', label: 'Solid' }
  : { color: '#DC2626', bg: '#FEE2E2', label: 'Needs focus' }

// ── Small building blocks, mirroring the portal's ───────────────────────────

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 mb-2.5">
      <span className="w-1 h-3.5 rounded-full" style={{ background: BLUE }} />
      <h4 className="text-[10px] font-bold tracking-[0.22em] uppercase" style={{ color: BLUE }}>{children}</h4>
    </div>
  )
}

function StatBox({ label, value, sub }: { label: string; value: string; sub: string }) {
  return (
    <div className="rounded-xl border border-[#DEE7FF] bg-[#F8FAFF] px-2.5 py-2.5 min-w-0">
      <p className="text-[8px] sm:text-[9px] tracking-[0.12em] sm:tracking-[0.18em] uppercase text-[#325099] font-semibold mb-1 leading-tight">{label}</p>
      <p className="text-lg font-bold text-[#2A2035] tabular-nums leading-none">{value}</p>
      <p className="text-[9px] text-[#2A2035]/55 mt-1">{sub}</p>
    </div>
  )
}

function SummaryPage() {
  return (
    <>
      <div className="grid grid-cols-3 gap-2 mb-4">
        <StatBox label="Quiz average" value="82%" sub="7 quizzes" />
        <StatBox label="Average HWK grade" value="A" sub="7 weeks logged" />
        <StatBox label="Attendance" value="90%" sub="10 sessions" />
      </div>

      <section className="mb-4">
        <SectionTitle>Student Criteria</SectionTitle>
        <div className="rounded-xl overflow-hidden border border-[#E8EDF8]">
          <div className="grid grid-cols-[1fr_repeat(4,1.6rem)] bg-[#F4F7FF] px-3 py-1.5 border-b border-[#E8EDF8]">
            <span className="text-[8px] font-bold tracking-[0.2em] uppercase text-[#6B7CB8]">Criterion</span>
            {(['A', 'B', 'C', 'D'] as const).map((g) => (
              <span key={g} className="text-[8px] font-bold uppercase text-[#6B7CB8] text-center">{g}</span>
            ))}
          </div>
          {CRITERIA.map((c, i) => (
            <div key={c.label} className={`grid grid-cols-[1fr_repeat(4,1.6rem)] items-center px-3 py-2 border-b last:border-0 border-[#EEF1F9] ${i % 2 === 0 ? 'bg-white' : 'bg-[#F9FAFD]'}`}>
              <span className="text-[11px] text-[#3A3550] leading-snug pr-2">{c.label}</span>
              {(['A', 'B', 'C', 'D'] as const).map((g) => (
                <div key={g} className="flex items-center justify-center">
                  {c.grade === g ? (
                    <span className="w-5 h-5 rounded-full flex items-center justify-center shadow-sm" style={{ background: GRADE[g] }}>
                      <svg width="10" height="8" viewBox="0 0 11 9" fill="none" aria-label={`Grade ${g}`}>
                        <path d="M1 4L4 7.5L10 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  ) : (
                    <span className="w-5 h-5 rounded-full border-2" style={{ borderColor: GRADE[g] + '40', background: GRADE[g] + '0D' }} />
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      <section>
        <SectionTitle>Teacher Comment</SectionTitle>
        <div className="rounded-xl border border-[#E8EDF8] bg-[#F9FAFD] p-3.5 relative overflow-hidden">
          <span className="absolute top-1 right-3 text-5xl font-serif leading-none select-none pointer-events-none" style={{ color: BLUE + '18' }}>&rdquo;</span>
          <p className="text-[12px] text-[#2A2035] leading-relaxed relative z-10">
            A strong term. Their understanding of indices and simultaneous equations is secure, and quiz
            results have climbed steadily since Week 4. They ask good questions in class and work well with
            others. Homework is completed every week; the next step is to show full working on
            multi-step problems. Trigonometry is the area to revise before next term.
          </p>
          <p className="mt-3 pt-2.5 border-t border-[#E8EDF8] text-[9px] font-semibold tracking-[0.15em] uppercase" style={{ color: BLUE + 'BB' }}>
            — Class tutor
          </p>
        </div>
      </section>
    </>
  )
}

function PrePostPage() {
  return (
    <section>
      <SectionTitle>Pre / Post Test</SectionTitle>
      <p className="text-[11px] text-[#2A2035]/55 leading-relaxed mb-3 -mt-1">
        The same short diagnostic test is given at the start and again at the end of the term. Comparing
        the two shows how much your child has improved across each topic over the term.
      </p>
      <div className="rounded-xl border border-[#E8EDF8] overflow-hidden mb-4">
        <div className="grid grid-cols-3 divide-x divide-[#E8EDF8]">
          <div className="px-3 py-2.5 bg-[#FEF2F2]">
            <p className="text-[8px] font-bold tracking-[0.18em] uppercase text-[#EF4444]/70 mb-1">Pre-test</p>
            <p className="text-lg font-bold text-[#EF4444] tabular-nums">43%</p>
            <p className="text-[9px] text-[#2A2035]/50 mt-0.5">17 / 40 marks</p>
          </div>
          <div className="px-3 py-2.5 bg-[#EFF6FF]">
            <p className="text-[8px] font-bold tracking-[0.18em] uppercase text-[#325099]/70 mb-1">Post-test</p>
            <p className="text-lg font-bold text-[#325099] tabular-nums">80%</p>
            <p className="text-[9px] text-[#2A2035]/50 mt-0.5">32 / 40 marks</p>
          </div>
          <div className="px-3 py-2.5 bg-[#F0FDF4]">
            <p className="text-[8px] font-bold tracking-[0.18em] uppercase text-[#2A2035]/50 mb-1">Improvement</p>
            <p className="text-lg font-bold text-[#10B981] tabular-nums">+37pp</p>
            <p className="text-[9px] text-[#2A2035]/50 mt-0.5">percentage points</p>
          </div>
        </div>
      </div>

      <p className="text-[11px] font-semibold mb-2" style={{ color: BLUE }}>Pre/Post test by topic (%)</p>
      <svg viewBox="0 0 440 190" className="w-full h-auto" role="img" aria-label="Bar chart comparing pre-test and post-test percentages for four topics; every topic improved.">
        {[0, 25, 50, 75, 100].map((v) => {
          const y = 150 - v * 1.3
          return (
            <g key={v}>
              <line x1="34" x2="436" y1={y} y2={y} stroke="#EEF4FF" strokeDasharray="3 3" />
              <text x="28" y={y + 3} textAnchor="end" fontSize="9" fill="#325099">{v}%</text>
            </g>
          )
        })}
        {PREPOST.map((t, i) => {
          const cx = 34 + (402 / PREPOST.length) * (i + 0.5)
          return (
            <g key={t.topic}>
              <rect x={cx - 24} y={150 - t.pre * 1.3} width="22" height={t.pre * 1.3} rx="3" fill="#EF4444" />
              <rect x={cx + 2} y={150 - t.post * 1.3} width="22" height={t.post * 1.3} rx="3" fill="#325099" />
              <text x={cx} y="165" textAnchor="middle" fontSize="9" fill="#325099">{t.topic}</text>
            </g>
          )
        })}
        <g fontSize="9" fill="#2A2035">
          <rect x="150" y="177" width="9" height="9" rx="2" fill="#EF4444" />
          <text x="163" y="185">Pre test</text>
          <rect x="222" y="177" width="9" height="9" rx="2" fill="#325099" />
          <text x="235" y="185">Post test</text>
        </g>
      </svg>
    </section>
  )
}

function TrendPage() {
  const L = 40, R = 452, T = 10, B = 150
  const bandW = (R - L) / WEEKS.length
  const x = (i: number) => L + bandW * (i + 0.5)
  const y = (v: number) => B - ((B - T) * v) / 100
  const pts = WEEKS.map((w, i) => (w.score == null ? null : `${x(i)},${y(w.score)}`)).filter(Boolean).join(' ')
  return (
    <section>
      <h4 className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#325099] mb-1">Revision quiz trend</h4>
      <p className="text-[10px] text-[#2A2035]/60 mb-2">
        RQ % per week (Wk 2–9) · attendance shaded · previous week&rsquo;s HWK grade shown below each week
      </p>
      <svg viewBox="0 0 460 196" className="w-full h-auto" role="img" aria-label="Line chart of revision quiz scores rising from 72% in week 2 to 94% in week 9, with attendance shaded behind each week.">
        {[0, 25, 50, 75, 100].map((v) => (
          <g key={v}>
            <line x1={L} x2={R} y1={y(v)} y2={y(v)} stroke="#DEE7FF" strokeDasharray="3 3" />
            <text x={L - 6} y={y(v) + 3} textAnchor="end" fontSize="9.5" fontWeight="600" fill="#1F2937">{v}%</text>
          </g>
        ))}
        {WEEKS.map((w, i) => (
          <g key={w.week}>
            <rect x={x(i) - 16} y={T} width="32" height={B - T} fill={ATT[w.status].bar} opacity="0.25" />
            <text x={x(i)} y={B + 14} textAnchor="middle" fontSize="9.5" fill="#6B7280">Wk {w.week}</text>
            {w.hw ? (
              <>
                <rect x={x(i) - 11} y={B + 20} width="22" height="15" rx="5" fill={HW[w.hw].bg} />
                <text x={x(i)} y={B + 31} textAnchor="middle" fontSize="9" fontWeight="bold" fill={HW[w.hw].fg}>{w.hw}</text>
              </>
            ) : (
              <text x={x(i)} y={B + 31} textAnchor="middle" fontSize="9" fill="#CBD5E1">—</text>
            )}
          </g>
        ))}
        <polyline points={pts} fill="none" stroke={LINE} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
        {WEEKS.map((w, i) => w.score != null && <circle key={w.week} cx={x(i)} cy={y(w.score)} r="3.6" fill={LINE} />)}
      </svg>

      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1 mb-3 text-[10px] text-[#2A2035]/70">
        <span className="flex items-center gap-1.5"><span className="inline-block w-2.5 h-2.5 rounded-sm" style={{ background: LINE }} /> RQ score</span>
        {(['present', 'late', 'absent'] as const).map((s) => (
          <span key={s} className="flex items-center gap-1.5">
            <span className="inline-block w-2.5 h-2.5 rounded-sm opacity-40" style={{ background: ATT[s].bar }} /> {ATT[s].label}
          </span>
        ))}
      </div>

      <table className="w-full text-[11px] border-collapse">
        <thead>
          <tr className="bg-[#F8FAFF] border-y border-[#DEE7FF]">
            <th className="text-left px-2 py-1.5 text-[8px] tracking-[0.16em] uppercase font-semibold text-[#325099]">Week</th>
            <th className="text-center px-1 py-1.5 text-[8px] tracking-[0.16em] uppercase font-semibold text-[#325099]">Attendance</th>
            <th className="text-center px-1 py-1.5 text-[8px] tracking-[0.16em] uppercase font-semibold text-[#325099]">Prev. week&rsquo;s HWK</th>
            <th className="text-center px-1 py-1.5 text-[8px] tracking-[0.16em] uppercase font-semibold text-[#325099]">RQ %</th>
          </tr>
        </thead>
        <tbody>
          {WEEKS.map((w) => (
            <tr key={w.week} className="border-b last:border-0 border-[#DEE7FF]">
              <td className="px-2 py-1 font-semibold text-[#2A2035]">Wk {w.week}</td>
              <td className="px-1 py-1 text-center">
                <span className="inline-block text-[9px] font-semibold px-2 py-0.5 rounded-full" style={{ background: ATT[w.status].bg, color: ATT[w.status].fg }}>
                  {ATT[w.status].label}
                </span>
              </td>
              <td className="px-1 py-1 text-center">
                {w.hw ? (
                  <span className="inline-block text-[9px] font-bold px-2 py-0.5 rounded-full" style={{ background: HW[w.hw].bg, color: HW[w.hw].fg }}>{w.hw}</span>
                ) : <span className="text-[#2A2035]/30">—</span>}
              </td>
              <td className="px-1 py-1 text-center font-semibold tabular-nums text-[#2A2035]">
                {w.score == null ? <span className="text-[#2A2035]/30 font-normal">—</span> : `${w.score}%`}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}

function ExamPage() {
  const got = EXAM.reduce((a, r) => a + r.got, 0)
  const max = EXAM.reduce((a, r) => a + r.max, 0)
  const pct = Math.round((got / max) * 100)
  const ov = band(pct)
  const rows = EXAM.map((r) => ({ ...r, pct: Math.round((r.got / r.max) * 100) }))
  const best = rows.filter((r) => r.pct >= 80).map((r) => r.topic)
  const weak = rows.filter((r) => r.pct < 60).map((r) => r.topic)
  return (
    <section>
      <h4 className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#325099] mb-2.5">Exam analytics</h4>

      <div className="rounded-xl px-3.5 py-3 mb-3.5" style={{ background: ov.bg }}>
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wide" style={{ color: ov.color }}>Overall result</p>
            <p className="text-[11px] text-[#2A2035]/55">{STUDENT}</p>
          </div>
          <p className="text-right">
            <span className="text-xl font-bold" style={{ color: ov.color }}>{pct}%</span>
            <span className="block text-[11px] text-[#2A2035]/55">{got} out of {max} marks</span>
          </p>
        </div>
        <div className="grid grid-cols-2 gap-2 mt-2.5 pt-2.5 border-t border-black/10">
          {[{ s: 'Section I', a: 8, m: 10 }, { s: 'Section II', a: 31, m: 40 }].map((x) => {
            const p = Math.round((x.a / x.m) * 100)
            return (
              <div key={x.s} className="text-center">
                <p className="text-[9px] font-semibold text-[#2A2035]/55">{x.s}</p>
                <p className="text-[13px] font-bold" style={{ color: band(p).color }}>{x.a}/{x.m}</p>
                <p className="text-[9px] text-[#2A2035]/45">{p}%</p>
              </div>
            )
          })}
        </div>
      </div>

      <p className="text-[10px] font-bold uppercase tracking-wide text-[#2A2035]/45 mb-2">By topic</p>
      <div className="space-y-2.5">
        {rows.map((r) => {
          const b = band(r.pct)
          return (
            <div key={r.topic}>
              <div className="flex items-baseline justify-between gap-2 mb-1">
                <span className="text-[12px] font-semibold text-[#2A2035] min-w-0 truncate">{r.topic}</span>
                <span className="flex items-baseline gap-1.5 whitespace-nowrap">
                  <span className="text-[10px] text-[#2A2035]/45">{r.got}/{r.max}</span>
                  <span className="text-[12px] font-bold" style={{ color: b.color }}>{r.pct}%</span>
                  <span className="text-[9px] font-semibold px-1.5 py-0.5 rounded-full" style={{ background: b.bg, color: b.color }}>{b.label}</span>
                </span>
              </div>
              <div className="relative h-2.5 rounded-full bg-[#EEF2F7]">
                <div className="h-2.5 rounded-full" style={{ width: `${r.pct}%`, background: b.color }} />
                <div className="absolute -top-[3px] h-[16px] w-[2px] bg-[#475569] rounded" style={{ left: `calc(${r.cls}% - 1px)` }} />
              </div>
            </div>
          )
        })}
      </div>
      <p className="text-[10px] text-[#2A2035]/40 mt-2 flex items-center gap-1.5">
        <span className="inline-block h-[11px] w-[2px] bg-[#475569] rounded" /> marks the class average
      </p>

      <div className="grid grid-cols-2 gap-2 mt-3">
        <div className="rounded-xl border border-[#D1FAE5] bg-[#ECFDF5] p-2.5">
          <p className="text-[10px] font-bold text-[#047857] mb-0.5">Best topics</p>
          <p className="text-[11px] text-[#065F46] leading-snug">{best.join(', ')}</p>
        </div>
        <div className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] p-2.5">
          <p className="text-[10px] font-bold text-[#B91C1C] mb-0.5">Topic needing most improvement</p>
          <p className="text-[11px] text-[#991B1B] leading-snug">{weak.join(', ')}</p>
        </div>
      </div>
    </section>
  )
}

const BODIES = [SummaryPage, PrePostPage, TrendPage, ExamPage]

export default function ReportPreview() {
  const [page, setPage] = useState(0)

  return (
    <div className="w-full">
      {/* Page tabs */}
      <div className="grid grid-cols-4 gap-1.5 mb-3">
        {PAGES.map((name, i) => (
          <button
            key={name}
            type="button"
            aria-pressed={i === page}
            onClick={() => setPage(i)}
            className={`rounded-xl border px-2 py-2 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#325099] ${
              i === page
                ? 'bg-[#364466] border-[#364466] text-white'
                : 'bg-white border-[#DEE7FF] text-[#364466] hover:border-[#BACBFF]'
            }`}
          >
            <span className={`block text-[8px] font-semibold tracking-[0.14em] uppercase ${i === page ? 'text-[#BACBFF]' : 'text-[#325099]/70'}`}>
              Page {i + 1}
            </span>
            <span className="block text-[11px] font-semibold leading-tight">{name}</span>
          </button>
        ))}
      </div>

      {/* The report sheet */}
      <article className="bg-white rounded-2xl border border-[#DEE7FF] p-5 shadow-sm flex flex-col">
        <header className="flex items-start justify-between gap-3 border-b border-[#DEE7FF] pb-3 mb-4">
          <div className="min-w-0">
            <p className="text-[8px] sm:text-[9px] tracking-[0.2em] uppercase font-semibold mb-1" style={{ color: BLUE }}>
              End-of-term report · {TERM} · Page {page + 1} of {PAGES.length}
            </p>
            <h3 className="text-lg font-bold text-[#2A2035] leading-tight" style={{ fontFamily: 'var(--font-outfit)' }}>
              {STUDENT}
            </h3>
            <p className="text-[11px] text-[#2A2035]/60 mt-0.5">Year 9</p>
          </div>
          <p className="text-[11px] font-semibold text-[#2A2035] shrink-0 text-right">{CLASS_NAME}</p>
        </header>

        {/* All four pages share one grid cell, so the sheet keeps the height
            of the tallest page and nothing jumps when switching. */}
        <div className="grid">
          {BODIES.map((Body, i) => (
            <div
              key={PAGES[i]}
              className={`[grid-area:1/1] transition-opacity duration-200 ${i === page ? 'opacity-100' : 'opacity-0 invisible'}`}
              aria-hidden={i !== page}
            >
              <Body />
            </div>
          ))}
        </div>

        <footer className="mt-4 pt-2.5 border-t border-[#DEE7FF] flex items-center justify-between text-[9px] text-[#2A2035]/50">
          <span>CUBE Tuition · Chatswood</span>
          <span>{CLASS_NAME} · {TERM}</span>
        </footer>
      </article>

      <p className="text-[11px] text-[#364466]/50 text-center mt-3">
        Our actual report layout, shown with a made-up student and marks.
      </p>
    </div>
  )
}
