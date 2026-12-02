'use client'

import { useState } from 'react'

/**
 * The "Weekly Tracker" from the student portal's class page (portal:
 * components/CourseDetail.js): the course header, the stat cards and the
 * revision-quiz line graph, with the selected week's row from the table
 * beneath it. Points on the graph can be clicked, like hovering the real one.
 *
 * Marks are invented and belong to the same made-up student as the portal
 * preview. Year 11 classes carry no homework grade in the portal, so there
 * is no homework card here either.
 */

type Att = 'Present' | 'Late'
const QUIZZES: { week: number; score: number; max: number; att: Att }[] = [
  { week: 2, score: 14, max: 20, att: 'Present' },
  { week: 3, score: 15, max: 20, att: 'Present' },
  { week: 4, score: 14, max: 20, att: 'Late' },
  { week: 5, score: 16, max: 20, att: 'Present' },
  { week: 7, score: 17, max: 20, att: 'Present' },
  { week: 8, score: 18, max: 20, att: 'Present' },
]
const ATT_STYLE: Record<Att, { bg: string; fg: string }> = {
  Present: { bg: '#D1FAE5', fg: '#065F46' },
  Late: { bg: '#FEF3C7', fg: '#92400E' },
}

const LINE = '#325099'
const pct = (q: { score: number; max: number }) => Math.round((q.score / q.max) * 100)

// Chart geometry, in viewBox units.
const W = 440, H = 200
const L = 38, R = 428, T = 12, B = 168
const x = (i: number) => L + ((R - L) * (i + 0.5)) / QUIZZES.length
const y = (v: number) => B - ((B - T) * v) / 100

export default function AnalyticsPreview() {
  const [sel, setSel] = useState(QUIZZES.length - 1)
  const q = QUIZZES[sel]
  const avg = Math.round(QUIZZES.reduce((a, r) => a + pct(r), 0) / QUIZZES.length)

  return (
    <div className="w-full">
      <div className="bg-white rounded-2xl border border-[#DEE7FF] shadow-sm overflow-hidden">
        {/* Course header */}
        <div className="px-5 py-4 border-b border-[#DEE7FF] bg-[#F5F8FF]">
          <p className="text-[9px] tracking-[0.28em] uppercase font-semibold text-[#062E63] mb-0.5">Mathematics</p>
          <div className="flex items-baseline justify-between gap-3">
            <p className="text-lg font-bold text-[#2A2035]" style={{ fontFamily: 'var(--font-outfit)' }}>Y11 Adv Maths</p>
            <p className="text-[10px] text-[#2A2035]/60 whitespace-nowrap">Tuesday · 18:00–20:00</p>
          </div>
        </div>

        <div className="p-5">
          {/* Stat cards */}
          <div className="grid grid-cols-2 gap-2.5 mb-5">
            {[
              { label: 'Quiz average', value: `${avg}%`, sub: `${QUIZZES.length} quizzes` },
              { label: 'Attendance', value: '88%', sub: '7/8 sessions' },
            ].map((s) => (
              <div key={s.label} className="rounded-xl border border-[#DEE7FF] px-3.5 py-3">
                <p className="text-[8px] tracking-[0.25em] uppercase text-[#325099] font-semibold mb-1">{s.label}</p>
                <p className="text-xl font-bold text-[#2A2035] leading-none tabular-nums">{s.value}</p>
                <p className="text-[10px] text-[#2A2035]/50 mt-1">{s.sub}</p>
              </div>
            ))}
          </div>

          {/* Weekly tracker */}
          <p className="text-[8px] tracking-[0.28em] uppercase text-[#325099] font-semibold mb-0.5">Term progress</p>
          <p className="text-[13px] font-semibold text-[#2A2035]">Weekly Tracker</p>

          {/* Extra room above the graph for the label over the chosen point */}
          <div className="relative mt-7" style={{ aspectRatio: `${W} / ${H}` }}>
            <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 w-full h-full" role="img" aria-label={`Line graph of revision quiz results rising from ${pct(QUIZZES[0])}% in week ${QUIZZES[0].week} to ${pct(QUIZZES[QUIZZES.length - 1])}% in week ${QUIZZES[QUIZZES.length - 1].week}.`}>
              {[0, 25, 50, 75, 100].map((v) => (
                <g key={v}>
                  <line x1={L} x2={R} y1={y(v)} y2={y(v)} stroke="#DEE7FF" strokeDasharray="3 3" />
                  <text x={L - 6} y={y(v) + 3} textAnchor="end" fontSize="10" fill="#6B7280">{v}%</text>
                </g>
              ))}
              {QUIZZES.map((r, i) => (
                <g key={r.week}>
                  <line x1={x(i)} x2={x(i)} y1={T} y2={B} stroke="#DEE7FF" strokeDasharray="3 3" />
                  <text x={x(i)} y={B + 16} textAnchor="middle" fontSize="10" fontWeight={i === sel ? 700 : 400} fill={i === sel ? '#062E63' : '#6B7280'}>
                    Wk {r.week}
                  </text>
                </g>
              ))}
              <polyline
                points={QUIZZES.map((r, i) => `${x(i)},${y(pct(r))}`).join(' ')}
                fill="none" stroke={LINE} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round"
              />
              {QUIZZES.map((r, i) => (
                <circle key={r.week} cx={x(i)} cy={y(pct(r))} r={i === sel ? 6 : 4} fill={LINE} stroke="#fff" strokeWidth={i === sel ? 2 : 0} />
              ))}
            </svg>

            {/* Click targets over each point, and the label for the chosen one */}
            {QUIZZES.map((r, i) => (
              <button
                key={r.week}
                type="button"
                aria-pressed={i === sel}
                aria-label={`Week ${r.week}: ${pct(r)}%`}
                onClick={() => setSel(i)}
                className="apx-point absolute w-9 h-9 -translate-x-1/2 -translate-y-1/2 rounded-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#325099]"
                style={{ left: `${(x(i) / W) * 100}%`, top: `${(y(pct(r)) / H) * 100}%` }}
              />
            ))}
            <div
              className="absolute -translate-x-1/2 pointer-events-none rounded-lg border border-[#DEE7FF] bg-white shadow-md px-2 py-1 text-center transition-[left,top] duration-200"
              style={{ left: `${(x(sel) / W) * 100}%`, top: `calc(${(y(pct(q)) / H) * 100}% - 46px)` }}
            >
              <p className="text-[9px] font-semibold text-[#325099] leading-tight">Wk {q.week}</p>
              <p className="text-[11px] font-bold text-[#2A2035] leading-tight tabular-nums">{pct(q)}%</p>
            </div>
          </div>

          <p className="mt-2 text-[10px] font-semibold text-[#364466]/70">↑ Click any point to see that week</p>

          {/* The chosen week's row from the tracker table */}
          <div className="mt-2 rounded-xl border border-[#DEE7FF] overflow-hidden">
            <div className="grid grid-cols-4 bg-[#F8FAFF] border-b border-[#DEE7FF] px-3 py-1.5 text-[8px] tracking-[0.2em] uppercase font-semibold text-[#325099]">
              <span>Week</span><span>Attendance</span><span>Score</span><span>%</span>
            </div>
            <div className="grid grid-cols-4 items-center px-3 py-2 text-[11px] text-[#2A2035]" aria-live="polite">
              <span className="font-semibold">Wk {q.week}</span>
              <span>
                <span className="inline-block text-[9px] font-semibold px-2 py-0.5 rounded-full" style={{ background: ATT_STYLE[q.att].bg, color: ATT_STYLE[q.att].fg }}>{q.att}</span>
              </span>
              <span className="tabular-nums">{q.score} / {q.max}</span>
              <span className="font-semibold tabular-nums">{pct(q)}%</span>
            </div>
          </div>
        </div>
      </div>

      <p className="text-[11px] text-[#364466]/50 text-center mt-3">
        The Weekly Tracker from our student portal, with made-up marks.
      </p>

      <style>{`
        .apx-point:hover { background: rgba(50, 80, 153, .12); }
      `}</style>
    </div>
  )
}
