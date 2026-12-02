'use client'

import { useState } from 'react'

/**
 * A pared-back, clickable version of the student portal
 * (portal.cubetuition.com.au). The screens, wording and colours come from the
 * portal's own nav, dashboard, class page (week tabs, weekly workbook, locked
 * solutions), Practice page (the question bank) and drop-in booking page.
 * Each screen is cut down to its one main job, and everything shown can be
 * clicked.
 *
 * The student, classes, marks and sessions are invented ("Taylor" is not the
 * name of any CUBE student or tutor, and no tutor is named). The practice
 * questions are real question-bank questions, typeset on the server and
 * passed in. Nothing here talks to the real portal.
 */

export type PracticeQuestion = {
  id: string
  topic: string
  marks: number
  stem: React.ReactNode
  solution: React.ReactNode
}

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
    name: 'Y11 Adv Maths',
    day: 'Tuesday',
    time: '18:00–20:00',
    col: { bg: '#DEE7FF', fg: '#062E63', line: '#325099' },
    weeks: [
      { topic: 'Functions & Relations', quiz: null, att: 'Present' },
      { topic: 'Quadratics & Cubics', quiz: 70, att: 'Present' },
      { topic: 'Further Functions', quiz: 75, att: 'Present' },
      { topic: 'Trigonometric Ratios', quiz: 70, att: 'Late' },
      { topic: 'Trig Identities & Equations', quiz: 80, att: 'Present' },
      { topic: 'Index & Log Laws', quiz: null, att: 'Absent' },
      { topic: 'Exponential & Log Functions', quiz: 85, att: 'Present' },
      { topic: 'Introduction to Calculus', quiz: 90, att: 'Present' },
    ],
  },
  {
    name: 'Y11 Chemistry',
    day: 'Wednesday',
    time: '18:00–20:00',
    col: { bg: '#D1FAE5', fg: '#065F46', line: '#065F46' },
    weeks: [
      { topic: 'Properties of Matter', quiz: null, att: 'Present' },
      { topic: 'Atomic Structure', quiz: 75, att: 'Present' },
      { topic: 'Periodicity', quiz: 80, att: 'Present' },
      { topic: 'Chemical Bonding', quiz: 80, att: 'Present' },
      { topic: 'The Mole Concept', quiz: 85, att: 'Present' },
      { topic: 'Concentration', quiz: 80, att: 'Late' },
      { topic: 'Gas Laws', quiz: 90, att: 'Present' },
      { topic: 'Chemical Reactions', quiz: 85, att: 'Present' },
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

// The portal's "How hard was it?" buttons.
const RATINGS = [
  { label: 'Easy', cls: 'text-[#166534] border-[#BBF7D0] hover:bg-[#F0FDF4]' },
  { label: 'Medium', cls: 'text-[#1E40AF] border-[#BFDBFE] hover:bg-[#EFF6FF]' },
  { label: 'Hard', cls: 'text-[#92400E] border-[#FDE68A] hover:bg-[#FFFBEB]' },
  { label: 'Very hard', cls: 'text-[#991B1B] border-[#FECACA] hover:bg-[#FEF2F2]' },
]

type View = 'home' | 'classes' | 'class' | 'practice' | 'dropin'

const focusRing = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#325099]'
const eyebrow = 'text-[9px] tracking-[0.28em] uppercase text-[#325099] font-semibold'
const title = 'text-xl font-bold tracking-tight text-[#2A2035]'

function TermChip() {
  return (
    <span className="inline-flex items-center gap-1 text-[9px] font-semibold text-[#062E63] bg-white border border-[#DEE7FF] px-2 py-0.5 rounded-full whitespace-nowrap">
      <span className="w-1 h-1 rounded-full bg-[#325099]" />
      {TERM}
    </span>
  )
}

export default function PortalPreview({ practice }: { practice: PracticeQuestion[] }) {
  const [view, setView] = useState<View>('home')
  // Until the first click, the shortcuts pulse to show the demo is live.
  const [touched, setTouched] = useState(false)
  const [classIdx, setClassIdx] = useState(0)
  const [week, setWeek] = useState(CURRENT_WEEK)
  const [booked, setBooked] = useState<string | null>(null)

  const topics = [...new Set(practice.map((q) => q.topic))]
  const [topic, setTopic] = useState(topics[0])
  const [done, setDone] = useState<string[]>([])
  const [showSolution, setShowSolution] = useState(false)

  const go = (v: View) => { setTouched(true); setView(v) }
  const openClass = (i: number) => { setClassIdx(i); setWeek(CURRENT_WEEK); go('class') }

  const cls = CLASSES[classIdx]
  const wk: Week | undefined = cls.weeks[week - 1]

  const inTopic = practice.filter((q) => q.topic === topic)
  const stream = inTopic.filter((q) => !done.includes(q.id))
  const question = stream[0]

  const nav: { label: string; target: View; active: boolean }[] = [
    { label: 'Home', target: 'home', active: view === 'home' },
    { label: 'Classes', target: 'classes', active: view === 'classes' || view === 'class' },
    { label: 'Resources', target: 'practice', active: view === 'practice' },
    { label: 'Drop-in Help', target: 'dropin', active: view === 'dropin' },
  ]

  const screen = (v: View) =>
    `[grid-area:1/1] min-w-0 transition-opacity duration-200 ${view === v ? 'opacity-100' : 'opacity-0 invisible'}`

  return (
    <div className="w-full">
      <style>{css}</style>

      {/* Says plainly that this is a working demo */}
      <div className="flex items-center justify-between gap-3 mb-2 px-1">
        <span className="inline-flex items-center gap-2 text-[10px] font-bold tracking-[0.18em] uppercase text-[#325099]">
          <span className="relative flex w-2 h-2">
            {!touched && <span className="ppx-ping absolute inset-0 rounded-full bg-[#325099]" />}
            <span className="relative w-2 h-2 rounded-full bg-[#325099]" />
          </span>
          Interactive demo
        </span>
        <span className="text-[11px] font-semibold text-[#364466]/70">Click anything to try it ↓</span>
      </div>

      <div className="rounded-2xl border border-[#DEE7FF] shadow-sm overflow-hidden bg-white">
        {/* Portal nav */}
        <div className="flex items-center justify-between gap-2 px-3 sm:px-4 py-2.5 border-b border-[#DEE7FF]">
          <div className="flex items-center gap-1.5 shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/Logo.svg" alt="" className="h-4 w-auto" />
            <span className="text-sm font-bold tracking-tight text-[#062E63]">CUBE</span>
          </div>
          <div className="flex items-center min-w-0">
            {nav.map((n) => (
              <button
                key={n.label}
                type="button"
                aria-pressed={n.active}
                onClick={() => go(n.target)}
                className={`text-[10px] px-2 py-1 rounded-full whitespace-nowrap cursor-pointer transition-colors ${focusRing} ${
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

        {/* The screens share one grid cell, so the frame keeps the height of
            the tallest and nothing jumps when moving between them. */}
        <div className="grid grid-cols-[minmax(0,1fr)] px-4 py-5">
          {/* ── Home ── */}
          <div className={screen('home')} aria-hidden={view !== 'home'}>
            <div className="flex items-center gap-2 mb-2">
              <p className={eyebrow}>Good afternoon, Taylor</p>
              <TermChip />
            </div>
            <p className={`${title} mb-4`} style={{ fontFamily: 'var(--font-outfit)' }}>Ready when you are. 👋</p>

            <div className="grid grid-cols-3 gap-2 mb-4">
              {[
                { label: 'Classes', emoji: '📈', accent: '#DEE7FF', target: 'classes' as View },
                { label: 'Resources', emoji: '📚', accent: '#FEF3C7', target: 'practice' as View },
                { label: 'Drop-in Help', emoji: '🙋', accent: '#D1FAE5', target: 'dropin' as View },
              ].map((c) => (
                <button
                  key={c.label}
                  type="button"
                  onClick={() => go(c.target)}
                  className={`ppx-tile group bg-white rounded-xl border border-[#DEE7FF] px-2 py-2.5 flex flex-col items-center gap-1.5 text-center cursor-pointer hover:border-[#325099] hover:-translate-y-0.5 hover:shadow-md transition ${focusRing} ${touched ? '' : 'ppx-hint'}`}
                >
                  <span className="w-8 h-8 rounded-lg flex items-center justify-center text-base" style={{ background: c.accent }}>{c.emoji}</span>
                  <span className="text-[11px] font-semibold text-[#2A2035] leading-tight">
                    {c.label} <span className="text-[#325099] inline-block transition-transform group-hover:translate-x-0.5">→</span>
                  </span>
                </button>
              ))}
            </div>

            <p className={`${eyebrow} mb-1.5`}>Today</p>
            <button
              type="button"
              onClick={() => openClass(0)}
              className={`group w-full flex items-center gap-3 rounded-xl px-3 py-2.5 border border-[#DEE7FF] bg-[#F8FAFF] text-left cursor-pointer hover:border-[#325099] hover:shadow-md transition ${focusRing}`}
            >
              <span className="w-1 h-8 rounded-full shrink-0" style={{ background: CLASSES[0].col.fg }} />
              <span className="flex-1 min-w-0">
                <span className="block font-semibold text-[12px] text-[#2A2035]">{CLASSES[0].name}</span>
                <span className="block text-[10px] text-[#2A2035]/60">🕐 {CLASSES[0].time}</span>
              </span>
              <span className="text-[10px] font-semibold text-[#325099] whitespace-nowrap">
                Open <span className="inline-block transition-transform group-hover:translate-x-0.5">→</span>
              </span>
            </button>
          </div>

          {/* ── Classes ── */}
          <div className={screen('classes')} aria-hidden={view !== 'classes'}>
            <div className="flex items-center gap-2 mb-2">
              <p className={eyebrow}>Your classes</p>
              <TermChip />
            </div>
            <p className={`${title} mb-4`} style={{ fontFamily: 'var(--font-outfit)' }}>Classes</p>
            <div className="grid grid-cols-2 gap-2.5">
              {CLASSES.map((c, i) => (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => openClass(i)}
                  className={`group rounded-xl border border-[#DEE7FF] bg-white overflow-hidden text-left cursor-pointer hover:border-[#325099] hover:-translate-y-0.5 hover:shadow-md transition ${focusRing}`}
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
              onClick={() => go('classes')}
              className={`text-[10px] font-semibold text-[#325099] hover:text-[#062E63] hover:underline cursor-pointer rounded ${focusRing}`}
            >
              ← Your classes
            </button>
            <div className="flex items-baseline justify-between gap-2 mt-1.5 mb-3">
              <p className={title} style={{ fontFamily: 'var(--font-outfit)' }}>{cls.name}</p>
              <p className="text-[10px] text-[#2A2035]/60 whitespace-nowrap">{cls.day} · {cls.time}</p>
            </div>

            <p className="text-[9px] text-[#2A2035]/45 mb-1.5">Pick a week</p>
            <div className="flex items-center justify-between gap-0.5 mb-3">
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
                    className={`relative shrink-0 w-[24px] h-[24px] sm:w-8 sm:h-8 rounded-full text-[10px] sm:text-[11px] font-semibold border border-[#DEE7FF] cursor-pointer transition hover:scale-110 hover:border-[#325099] ${focusRing}`}
                    style={{
                      background: active ? cls.col.bg : '#fff',
                      borderColor: active ? cls.col.fg : undefined,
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

          {/* ── Practice: the question bank ── */}
          <div className={screen('practice')} aria-hidden={view !== 'practice'}>
            <p className={`${eyebrow} mb-2`}>Resources</p>
            <p className={`${title} mb-1`} style={{ fontFamily: 'var(--font-outfit)' }}>Practice</p>
            <p className="text-[10px] text-[#2A2035]/60 leading-relaxed mb-3">
              Do each question, then tap how hard it felt to get the next one.
            </p>

            <div className="flex flex-wrap gap-1.5 mb-1.5">
              {topics.map((t) => {
                const on = t === topic
                return (
                  <button
                    key={t}
                    type="button"
                    aria-pressed={on}
                    onClick={() => { setTopic(t); setShowSolution(false) }}
                    className={`text-[10px] font-semibold px-2.5 py-1 rounded-full border cursor-pointer transition-colors ${focusRing} ${
                      on ? 'bg-[#325099] text-white border-[#325099]' : 'bg-white text-[#2A2035]/60 border-[#DEE7FF] hover:border-[#325099] hover:text-[#062E63]'
                    }`}
                  >
                    {t}
                  </button>
                )
              })}
            </div>
            <p className="text-[9px] text-[#2A2035]/45 mb-2">
              {stream.length} question{stream.length === 1 ? '' : 's'} to go
              {inTopic.length > stream.length ? ` · ${inTopic.length - stream.length} done` : ''}
            </p>

            {question ? (
              <div className="rounded-xl border border-[#E5ECFF] shadow-sm overflow-hidden">
                <div className="px-3 pt-3 pb-2.5">
                  <p className="text-[9px] font-semibold text-[#325099]/70 mb-1.5">
                    {inTopic.length - stream.length + 1}. {question.topic}
                  </p>
                  <div className="flex items-start gap-2">
                    <div className="ppx-math flex-1 min-w-0 text-[12px] text-[#1f2a44] leading-relaxed">{question.stem}</div>
                    <span className="text-[10px] text-[#2A2035]/45 shrink-0 mt-0.5">[{question.marks}]</span>
                  </div>
                  {showSolution && (
                    <div className="ppx-math mt-2 px-2.5 py-2 rounded-md bg-[#F0FDF4] border-l-[3px] border-[#16A34A] text-[11px] text-[#166534] leading-relaxed">
                      <span className="font-semibold">Solution. </span>
                      {question.solution}
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => setShowSolution((s) => !s)}
                    className={`mt-2 text-[10px] font-semibold text-[#325099] hover:text-[#062E63] underline underline-offset-2 cursor-pointer rounded ${focusRing}`}
                  >
                    {showSolution ? 'Hide solution' : 'Show solution'}
                  </button>
                </div>
                <div className="px-3 py-2 bg-[#F8FAFF] border-t border-[#EEF2FF]">
                  <p className="text-[9px] font-semibold text-[#2A2035]/50 mb-1.5">How hard was it?</p>
                  <div className="grid grid-cols-4 gap-1.5">
                    {RATINGS.map((r) => (
                      <button
                        key={r.label}
                        type="button"
                        onClick={() => { setDone((d) => [...d, question.id]); setShowSolution(false) }}
                        className={`text-[9px] sm:text-[10px] font-semibold px-1 py-1.5 rounded-lg border bg-white cursor-pointer transition-colors ${r.cls} ${focusRing}`}
                      >
                        {r.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="rounded-xl border border-[#DEE7FF] px-3 py-5 text-center">
                <p className="text-2xl mb-1">🏆</p>
                <p className="text-[12px] font-semibold text-[#2A2035]">You’ve done every question here!</p>
                <button
                  type="button"
                  onClick={() => setDone((d) => d.filter((id) => !inTopic.some((q) => q.id === id)))}
                  className={`mt-2 text-[10px] font-semibold text-[#325099] hover:text-[#062E63] underline underline-offset-2 cursor-pointer rounded ${focusRing}`}
                >
                  Try them again
                </button>
              </div>
            )}
          </div>

          {/* ── Drop-in booking ── */}
          <div className={screen('dropin')} aria-hidden={view !== 'dropin'}>
            <p className={`${eyebrow} mb-2`}>Free exam &amp; homework help</p>
            <p className={`${title} mb-4`} style={{ fontFamily: 'var(--font-outfit)' }}>Book a drop-in session.</p>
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
                    className={`w-full flex items-center gap-3 rounded-xl border px-3 py-2 text-left transition ${focusRing} ${
                      isBooked ? 'border-[#10b981] bg-[#D1FAE5] cursor-pointer'
                      : full ? 'border-[#FCA5A5] bg-[#FEE2E2] cursor-not-allowed'
                      : 'border-[#DEE7FF] bg-white hover:border-[#325099] hover:shadow-md cursor-pointer'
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
                      <span className="text-[9px] font-bold uppercase tracking-widest text-[#065F46]">Booked ✓</span>
                    ) : full ? (
                      <span className="text-[9px] font-bold uppercase tracking-widest text-[#991B1B]">Full</span>
                    ) : (
                      <span className="text-[10px] font-semibold text-white bg-[#325099] px-2.5 py-1 rounded-full whitespace-nowrap">Book →</span>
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
        Our student portal, with a made-up student and real question-bank questions.
      </p>
    </div>
  )
}

const css = `
/* A soft pulse on the "Interactive demo" dot and the Home shortcuts, until
   the first click. */
.ppx-ping { animation: ppx-ping 1.6s cubic-bezier(0, 0, .2, 1) infinite; }
@keyframes ppx-ping { 0% { transform: scale(1); opacity: .7; } 80%, 100% { transform: scale(2.6); opacity: 0; } }
.ppx-hint { animation: ppx-ring 2.2s ease-in-out infinite; }
.ppx-hint:nth-child(2) { animation-delay: .25s; }
.ppx-hint:nth-child(3) { animation-delay: .5s; }
@keyframes ppx-ring {
  0%, 100% { box-shadow: 0 0 0 0 rgba(50, 80, 153, 0); border-color: #DEE7FF; }
  50% { box-shadow: 0 0 0 4px rgba(50, 80, 153, .14); border-color: #325099; }
}

/* Typeset maths inside the small cards */
.ppx-math .katex { font-size: 1em; }
.ppx-math .ppx-display { margin: 0.35rem 0; overflow-x: auto; overflow-y: hidden; }
.ppx-math .katex-display { margin: 0; text-align: left; }
.ppx-math .katex-display > .katex { text-align: left; }

@media (prefers-reduced-motion: reduce) {
  .ppx-ping, .ppx-hint { animation: none; }
}
`
