'use client'

import { useState } from 'react'

/**
 * A pared-back, clickable version of the student portal
 * (portal.cubetuition.com.au). The screens, wording and colours come from the
 * portal's own nav, dashboard, class page (week tabs, weekly workbook,
 * locked solutions) and drop-in booking page; each screen is cut down to its
 * one main job, and everything shown can be clicked.
 *
 * All data is invented. "Taylor" is not the name of any CUBE student or
 * tutor, and no tutor is named. Nothing here talks to the real portal.
 */

const TERM = 'Term 4 · 2026'
const CURRENT_WEEK = 8

type Attendance = 'Present' | 'Late' | 'Absent'
type Week = { topic: string; quiz: number | null; att: Attendance }

const CLASSES: {
  name: string
  day: string
  time: string
  col: { bg: string; fg: string; line: string }
  weeks: Week[]
}[] = [
  {
    name: 'Y9 Maths',
    day: 'Monday',
    time: '16:30–18:00',
    col: { bg: '#DEE7FF', fg: '#062E63', line: '#325099' },
    weeks: [
      { topic: 'Index Laws', quiz: null, att: 'Present' },
      { topic: 'Fractional Indices & Surds', quiz: 72, att: 'Present' },
      { topic: 'Algebraic Techniques', quiz: 78, att: 'Present' },
      { topic: 'Linear Relationships', quiz: 70, att: 'Late' },
      { topic: 'Coordinate Geometry', quiz: 82, att: 'Present' },
      { topic: 'Equations & Inequalities', quiz: null, att: 'Absent' },
      { topic: 'Quadratic Expressions', quiz: 85, att: 'Present' },
      { topic: 'Simultaneous Equations', quiz: 90, att: 'Present' },
    ],
  },
  {
    name: 'Y9 English',
    day: 'Saturday',
    time: '11:00–12:30',
    col: { bg: '#FCE7F3', fg: '#9D174D', line: '#9D174D' },
    weeks: [
      { topic: 'Narrative Voice', quiz: null, att: 'Present' },
      { topic: 'Characterisation', quiz: 75, att: 'Present' },
      { topic: 'Setting & Mood', quiz: 80, att: 'Present' },
      { topic: 'Persuasive Techniques', quiz: 78, att: 'Present' },
      { topic: 'Essay Structure', quiz: 84, att: 'Present' },
      { topic: 'Poetry Analysis', quiz: 81, att: 'Late' },
      { topic: 'Comparative Writing', quiz: 88, att: 'Present' },
      { topic: 'Exam Preparation', quiz: 86, att: 'Present' },
    ],
  },
]

const SESSIONS = [
  { id: 'a', dow: 'Wed', date: '9 Dec', time: '4:00pm – 6:00pm', left: 9, cap: 12 },
  { id: 'b', dow: 'Sat', date: '12 Dec', time: '10:00am – 12:00pm', left: 4, cap: 12 },
  { id: 'c', dow: 'Wed', date: '16 Dec', time: '4:00pm – 6:00pm', left: 0, cap: 12 },
]

const ATT_STYLE: Record<Attendance, { bg: string; fg: string }> = {
  Present: { bg: '#D1FAE5', fg: '#065F46' },
  Late: { bg: '#FEF3C7', fg: '#92400E' },
  Absent: { bg: '#FEE2E2', fg: '#991B1B' },
}

type View = 'home' | 'classes' | 'class' | 'dropin'

const focusRing = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#325099]'
const eyebrow = 'text-[9px] tracking-[0.28em] uppercase text-[#325099] font-semibold'

function TermChip({ dot = '#325099' }: { dot?: string }) {
  return (
    <span className="inline-flex items-center gap-1 text-[9px] font-semibold text-[#062E63] bg-white border border-[#DEE7FF] px-2 py-0.5 rounded-full whitespace-nowrap">
      <span className="w-1 h-1 rounded-full" style={{ background: dot }} />
      {TERM}
    </span>
  )
}

export default function PortalPreview() {
  const [view, setView] = useState<View>('home')
  const [classIdx, setClassIdx] = useState(0)
  const [week, setWeek] = useState(CURRENT_WEEK)
  const [booked, setBooked] = useState<string | null>(null)

  const openClass = (i: number) => {
    setClassIdx(i)
    setWeek(CURRENT_WEEK)
    setView('class')
  }

  const cls = CLASSES[classIdx]
  const wk: Week | undefined = cls.weeks[week - 1]

  const nav: { label: string; target: View; active: boolean }[] = [
    { label: 'Home', target: 'home', active: view === 'home' },
    { label: 'Classes', target: 'classes', active: view === 'classes' || view === 'class' },
    { label: 'Drop-in Help', target: 'dropin', active: view === 'dropin' },
  ]

  const screen = (v: View) =>
    `[grid-area:1/1] transition-opacity duration-200 ${view === v ? 'opacity-100' : 'opacity-0 invisible'}`

  return (
    <div className="w-full">
      <div className="rounded-2xl border border-[#DEE7FF] shadow-sm overflow-hidden bg-white">
        {/* Portal nav */}
        <div className="flex items-center justify-between gap-2 px-4 py-2.5 border-b border-[#DEE7FF]">
          <div className="flex items-center gap-1.5 shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/Logo.svg" alt="" className="h-4 w-auto" />
            <span className="text-sm font-bold tracking-tight text-[#062E63]">CUBE</span>
          </div>
          <div className="flex items-center gap-0.5 min-w-0">
            {nav.map((n) => (
              <button
                key={n.label}
                type="button"
                aria-pressed={n.active}
                onClick={() => setView(n.target)}
                className={`text-[10px] px-2.5 py-1 rounded-full whitespace-nowrap cursor-pointer transition-colors ${focusRing} ${
                  n.active ? 'bg-[#DEE7FF] text-[#062E63] font-semibold' : 'text-[#2A2035]/70 font-medium hover:text-[#062E63] hover:bg-[#F8FAFF]'
                }`}
              >
                {n.label}
              </button>
            ))}
          </div>
          <span className="hidden sm:inline-flex items-center gap-1.5 text-[10px] font-semibold text-[#062E63] bg-[#F8FAFF] border border-[#DEE7FF] px-2 py-1 rounded-full shrink-0">
            <span className="w-1 h-1 rounded-full bg-[#10b981]" />
            Taylor
          </span>
        </div>

        {/* The four screens share one grid cell, so the frame keeps the height
            of the tallest and nothing jumps when moving between them. */}
        <div className="grid grid-cols-[minmax(0,1fr)] px-4 py-5">
          {/* ── Home ── */}
          <div className={screen('home')} aria-hidden={view !== 'home'}>
            <div className="flex items-center gap-2 mb-2">
              <p className={eyebrow}>Good afternoon, Taylor</p>
              <TermChip />
            </div>
            <p className="text-xl font-bold tracking-tight text-[#2A2035] mb-4" style={{ fontFamily: 'var(--font-outfit)' }}>
              Ready when you are. 👋
            </p>

            <div className="grid grid-cols-2 gap-2 mb-4">
              {[
                { label: 'Classes', emoji: '📈', accent: '#DEE7FF', target: 'classes' as View },
                { label: 'Drop-in Help', emoji: '🙋', accent: '#D1FAE5', target: 'dropin' as View },
              ].map((c) => (
                <button
                  key={c.label}
                  type="button"
                  onClick={() => setView(c.target)}
                  className={`group bg-white rounded-xl border border-[#DEE7FF] px-3 py-2.5 flex items-center gap-2.5 text-left cursor-pointer hover:border-[#BACBFF] hover:bg-[#F8FAFF] transition-colors ${focusRing}`}
                >
                  <span className="w-8 h-8 rounded-lg flex items-center justify-center text-base shrink-0" style={{ background: c.accent }}>{c.emoji}</span>
                  <span className="flex-1 text-[12px] font-semibold text-[#2A2035]">{c.label}</span>
                  <span className="text-[#325099] text-xs transition-transform group-hover:translate-x-0.5">→</span>
                </button>
              ))}
            </div>

            <p className={`${eyebrow} mb-1.5`}>Today</p>
            <button
              type="button"
              onClick={() => openClass(0)}
              className={`group w-full flex items-center gap-3 rounded-xl px-3 py-2.5 border border-[#DEE7FF] bg-[#F8FAFF] text-left cursor-pointer hover:border-[#BACBFF] transition-colors ${focusRing}`}
            >
              <span className="w-1 h-8 rounded-full shrink-0" style={{ background: CLASSES[0].col.fg }} />
              <span className="flex-1 min-w-0">
                <span className="block font-semibold text-[12px] text-[#2A2035]">{CLASSES[0].name}</span>
                <span className="block text-[10px] text-[#2A2035]/60">🕐 {CLASSES[0].time}</span>
              </span>
              <span className="text-[#325099] text-xs transition-transform group-hover:translate-x-0.5">→</span>
            </button>
          </div>

          {/* ── Classes ── */}
          <div className={screen('classes')} aria-hidden={view !== 'classes'}>
            <div className="flex items-center gap-2 mb-2">
              <p className={eyebrow}>Your classes</p>
              <TermChip />
            </div>
            <p className="text-xl font-bold tracking-tight text-[#2A2035] mb-4" style={{ fontFamily: 'var(--font-outfit)' }}>
              Classes
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              {CLASSES.map((c, i) => (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => openClass(i)}
                  className={`group rounded-xl border border-[#DEE7FF] bg-white overflow-hidden text-left cursor-pointer hover:border-[#BACBFF] hover:shadow-md transition ${focusRing}`}
                >
                  <span className="block h-1 w-full" style={{ background: c.col.line }} />
                  <span className="block p-3">
                    <span className="block text-[13px] font-bold text-[#062E63]">{c.name}</span>
                    <span className="block text-[10px] text-[#2A2035]/55 mt-0.5">{c.day.slice(0, 3)} · {c.time}</span>
                    <span className="block mt-3 text-[10px] font-bold" style={{ color: c.col.fg }}>
                      Open class <span className="inline-block transition-transform group-hover:translate-x-0.5">→</span>
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* ── One class: week tabs + that week's work ── */}
          <div className={screen('class')} aria-hidden={view !== 'class'}>
            <button
              type="button"
              onClick={() => setView('classes')}
              className={`text-[10px] font-semibold text-[#325099] hover:text-[#062E63] cursor-pointer rounded ${focusRing}`}
            >
              ← Your classes
            </button>
            <div className="flex items-baseline justify-between gap-2 mt-1.5 mb-3">
              <p className="text-xl font-bold tracking-tight text-[#2A2035]" style={{ fontFamily: 'var(--font-outfit)' }}>{cls.name}</p>
              <p className="text-[10px] text-[#2A2035]/60 whitespace-nowrap">{cls.day} · {cls.time}</p>
            </div>

            <div className="flex items-center justify-between gap-0.5 mb-3">
              <span className="text-[8px] font-bold uppercase tracking-wider text-[#2A2035]/35">Week</span>
              {Array.from({ length: 10 }, (_, i) => i + 1).map((w) => {
                const has = w <= cls.weeks.length
                const active = w === week
                return (
                  <button
                    key={w}
                    type="button"
                    aria-pressed={active}
                    aria-label={`Week ${w}`}
                    onClick={() => setWeek(w)}
                    className={`relative shrink-0 w-[22px] h-[22px] sm:w-7 sm:h-7 rounded-full text-[10px] sm:text-[11px] font-semibold border cursor-pointer transition-colors ${focusRing}`}
                    style={{
                      background: active ? cls.col.bg : '#fff',
                      borderColor: active ? cls.col.fg : '#DEE7FF',
                      color: active ? cls.col.fg : has ? '#2A2035' : '#B9C2D6',
                    }}
                  >
                    {w}
                    {has && !active && (
                      <span className="absolute bottom-[2px] left-1/2 -translate-x-1/2 w-[3px] h-[3px] rounded-full" style={{ background: cls.col.line }} />
                    )}
                  </button>
                )
              })}
            </div>

            <div className="rounded-xl border border-[#DEE7FF] overflow-hidden">
              <p className="px-3 py-1.5 border-b border-[#DEE7FF] bg-[#F8FAFF] text-[10px] font-bold text-[#325099]">
                Week {week} <span className="font-normal text-[#2A2035]/40">workbooks &amp; resources</span>
              </p>
              {wk ? (
                <div className="px-3 py-3">
                  <p className="text-[12px] font-semibold text-[#2A2035]">{wk.topic}</p>
                  <p className="text-[10px] text-[#2A2035]/45 mt-0.5">Workbook — read it in the portal</p>
                  <div className="flex flex-wrap gap-1.5 mt-2.5">
                    <span className="text-[9px] font-semibold px-2 py-0.5 rounded-full" style={{ background: ATT_STYLE[wk.att].bg, color: ATT_STYLE[wk.att].fg }}>
                      {wk.att}
                    </span>
                    <span className="text-[9px] font-semibold px-2 py-0.5 rounded-full bg-[#DEE7FF] text-[#062E63]">
                      Revision quiz {wk.quiz == null ? '—' : `${wk.quiz}%`}
                    </span>
                    {week < CURRENT_WEEK ? (
                      <span className="text-[9px] font-semibold px-2 py-0.5 rounded-full border border-[#BFE3D4] bg-[#F0FAF6] text-[#0E7A5F]">✅ Solutions</span>
                    ) : (
                      <span className="text-[9px] font-semibold px-2 py-0.5 rounded-full border border-[#E3E8F4] bg-[#F8FAFF] text-[#2A2035]/45">🔒 Solutions after next lesson</span>
                    )}
                  </div>
                </div>
              ) : (
                <p className="px-3 py-4 text-[11px] text-[#2A2035]/45 italic">Nothing set for week {week} yet.</p>
              )}
            </div>
          </div>

          {/* ── Drop-in booking ── */}
          <div className={screen('dropin')} aria-hidden={view !== 'dropin'}>
            <p className={`${eyebrow} mb-2`}>Free exam &amp; homework help</p>
            <p className="text-xl font-bold tracking-tight text-[#2A2035] mb-4" style={{ fontFamily: 'var(--font-outfit)' }}>
              Book a drop-in session.
            </p>
            <div className="space-y-1.5">
              {SESSIONS.map((s) => {
                const isBooked = booked === s.id
                const full = s.left === 0
                return (
                  <button
                    key={s.id}
                    type="button"
                    disabled={full}
                    aria-pressed={isBooked}
                    onClick={() => setBooked(isBooked ? null : s.id)}
                    className={`w-full flex items-center gap-3 rounded-xl border px-3 py-2 text-left transition-colors ${focusRing} ${
                      isBooked ? 'border-[#10b981] bg-[#D1FAE5] cursor-pointer'
                      : full ? 'border-[#FCA5A5] bg-[#FEE2E2] cursor-not-allowed'
                      : 'border-[#DEE7FF] bg-white hover:border-[#BACBFF] hover:bg-[#F8FAFF] cursor-pointer'
                    }`}
                  >
                    <span className={`w-10 h-10 rounded-lg flex flex-col items-center justify-center shrink-0 border bg-white ${isBooked ? 'border-[#10b981]' : full ? 'border-[#FCA5A5]' : 'border-[#DEE7FF]'}`}>
                      <span className="text-[7px] tracking-widest uppercase font-semibold text-[#325099] leading-none">{s.dow}</span>
                      <span className="text-[9px] font-bold text-[#2A2035] leading-tight mt-0.5">{s.date}</span>
                    </span>
                    <span className="flex-1 min-w-0">
                      <span className="block text-[12px] font-semibold text-[#2A2035] tabular-nums">{s.time}</span>
                      <span className="block text-[10px] text-[#2A2035]/50">
                        Chatswood centre
                        {!isBooked && (
                          <span className={full ? ' text-[#991B1B] font-semibold' : ' text-[#325099]'}>
                            {' '}· {full ? 'Full' : `${s.left} of ${s.cap} spots left`}
                          </span>
                        )}
                      </span>
                    </span>
                    {isBooked ? (
                      <span className="text-[9px] font-bold uppercase tracking-widest text-[#065F46]">Booked</span>
                    ) : full ? (
                      <span className="text-[9px] font-bold uppercase tracking-widest text-[#991B1B]">Full</span>
                    ) : (
                      <span className="text-[11px] font-semibold text-[#325099] whitespace-nowrap">Book →</span>
                    )}
                  </button>
                )
              })}
            </div>
            <p className="text-[10px] text-[#2A2035]/55 mt-2.5 min-h-[1.2em]" aria-live="polite">
              {booked ? 'You’re booked in. Walk in on the day — no need to check in again.' : ''}
            </p>
          </div>
        </div>
      </div>

      <p className="text-[11px] text-[#364466]/50 text-center mt-3">
        Our student portal, with a made-up student. Click around.
      </p>
    </div>
  )
}
