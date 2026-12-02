'use client'

import { useState } from 'react'

/**
 * A replica of the student portal (portal.cubetuition.com.au), following the
 * portal's own PortalNav, /dashboard and /classes pages: same sections,
 * wording and colours, laid out the way the portal looks on a narrow screen.
 *
 * The student is invented ("Taylor" is not the name of any CUBE student or
 * tutor) and no tutor is named. Home and Classes switch views; nothing here
 * talks to the real portal.
 */

const TERM = 'Term 4 · 2026'

const MATHS = { bg: '#DEE7FF', fg: '#062E63', line: '#325099' }
const ENGLISH = { bg: '#FCE7F3', fg: '#9D174D', line: '#9D174D' }

const CLASSES = [
  { name: 'Y9 Maths', day: 'Monday', short: 'Mon', start: '16:30', end: '18:00', room: 'Room 2', col: MATHS },
  { name: 'Y9 English', day: 'Saturday', short: 'Sat', start: '11:00', end: '12:30', room: 'Room 1', col: ENGLISH },
]

const JUMP_IN = [
  { label: 'Classes', emoji: '📈', desc: 'Weekly workbooks, results & attendance', accent: '#DEE7FF' },
  { label: 'Resources', emoji: '📚', desc: 'Build yourself a practice worksheet', accent: '#FEF3C7' },
  { label: 'Drop-in Help', emoji: '🙋', desc: 'Book a free exam & HW help session', accent: '#D1FAE5' },
]

type View = 'home' | 'classes'

function TermChip() {
  return (
    <span className="inline-flex items-center gap-1 text-[8px] font-semibold text-[#062E63] bg-white border border-[#DEE7FF] px-2 py-0.5 rounded-full whitespace-nowrap">
      <span className="w-1 h-1 rounded-full bg-[#325099]" />
      {TERM}
    </span>
  )
}

function HomeView({ onOpenClasses }: { onOpenClasses: () => void }) {
  return (
    <>
      <section className="bg-gradient-to-r from-[#F8FAFF] via-[#EEF4FF] to-[#BFD1FF] border-b border-[#DEE7FF] px-4 py-5">
        <div className="flex items-center gap-2 mb-2">
          <p className="text-[8px] tracking-[0.3em] uppercase text-[#325099] font-semibold">Good afternoon, Taylor</p>
          <TermChip />
        </div>
        <p className="text-xl font-bold leading-tight tracking-tight text-[#2A2035] mb-1" style={{ fontFamily: 'var(--font-outfit)' }}>
          Ready when you are. 👋
        </p>
        <p className="text-[10px] text-[#2A2035]/70">Chatswood High School · Year 9</p>

        <div className="grid grid-cols-2 gap-2 mt-4 max-w-[17rem]">
          {[{ label: 'Today', value: '1', unit: 'class' }, { label: 'Classes', value: '2', unit: 'enrolled' }].map((s) => (
            <div key={s.label} className="bg-white/70 rounded-xl border border-[#DEE7FF] px-3 py-2">
              <p className="text-[7px] tracking-[0.22em] uppercase text-[#325099] font-semibold mb-0.5">{s.label}</p>
              <p className="text-base font-bold text-[#2A2035] leading-tight">
                {s.value}
                <span className="text-[9px] font-medium text-[#2A2035]/50 ml-1">{s.unit}</span>
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-4 py-4">
        <p className="text-[7px] tracking-[0.28em] uppercase text-[#325099] font-semibold mb-2">Jump in</p>
        <div className="space-y-1.5 mb-4">
          {JUMP_IN.map((c) => {
            const inner = (
              <>
                <span className="w-7 h-7 rounded-lg flex items-center justify-center text-sm shrink-0" style={{ background: c.accent }}>{c.emoji}</span>
                <span className="flex-1 min-w-0 text-left">
                  <span className="block text-[11px] font-semibold text-[#2A2035] leading-tight">{c.label}</span>
                  <span className="block text-[9px] text-[#2A2035]/50 truncate">{c.desc}</span>
                </span>
                <span className="text-[#325099] text-xs">→</span>
              </>
            )
            const cls = 'w-full bg-white rounded-xl border border-[#DEE7FF] px-2.5 py-2 flex items-center gap-2.5'
            // Only "Classes" leads somewhere in this preview.
            return c.label === 'Classes' ? (
              <button key={c.label} type="button" onClick={onOpenClasses} className={`${cls} cursor-pointer hover:border-[#BACBFF] hover:bg-[#F8FAFF] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#325099]`}>
                {inner}
              </button>
            ) : (
              <div key={c.label} className={cls}>{inner}</div>
            )
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <div className="bg-white rounded-xl border border-[#DEE7FF] p-3">
            <div className="flex items-start justify-between gap-2 mb-2">
              <div>
                <p className="text-[7px] tracking-[0.28em] uppercase text-[#325099] font-semibold mb-0.5">Today</p>
                <p className="text-[11px] font-semibold text-[#2A2035]">Monday&rsquo;s Classes</p>
              </div>
              <span className="text-[7px] tracking-widest uppercase font-semibold text-[#325099]/60 whitespace-nowrap">1 scheduled</span>
            </div>
            <div className="flex items-center gap-2 rounded-lg px-2.5 py-2 border border-[#DEE7FF] bg-[#F8FAFF]">
              <span className="w-1 h-7 rounded-full shrink-0" style={{ background: MATHS.fg }} />
              <div className="min-w-0">
                <p className="font-semibold text-[10px] text-[#2A2035]">Y9 Maths</p>
                <p className="text-[8px] text-[#2A2035]/60">🕐 16:30–18:00 · 📍 Room 2</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-[#DEE7FF] p-3">
            <p className="text-[7px] tracking-[0.28em] uppercase text-[#325099] font-semibold mb-0.5">All week</p>
            <p className="text-[11px] font-semibold text-[#2A2035] mb-1">My Classes</p>
            <div className="divide-y divide-[#DEE7FF]">
              {CLASSES.map((c) => (
                <div key={c.name} className="flex items-center justify-between gap-2 py-1.5">
                  <span className="text-[8px] font-semibold px-2 py-0.5 rounded-full whitespace-nowrap" style={{ background: c.col.bg, color: c.col.fg }}>{c.name}</span>
                  <span className="text-[9px] font-medium text-[#325099] whitespace-nowrap">{c.day} · {c.start}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

function ClassesView() {
  return (
    <>
      <section className="bg-gradient-to-r from-[#F8FAFF] via-[#EEF4FF] to-[#BFD1FF] border-b border-[#DEE7FF] px-4 py-5">
        <div className="flex items-center gap-2 mb-2">
          <p className="text-[8px] tracking-[0.3em] uppercase text-[#325099] font-semibold">Your classes</p>
          <TermChip />
        </div>
        <p className="text-xl font-bold leading-tight tracking-tight text-[#2A2035] mb-1" style={{ fontFamily: 'var(--font-outfit)' }}>
          Classes
        </p>
        <p className="text-[10px] text-[#2A2035]/70 leading-relaxed max-w-sm">
          Open a class for its weekly workbooks and resources, and to see how you&rsquo;re tracking.{' '}
          <span className="text-[#325099] font-semibold">Past terms →</span>
        </p>
      </section>

      <section className="px-4 py-4">
        <div className="grid grid-cols-2 gap-2.5">
          {CLASSES.map((c) => (
            <div key={c.name} className="rounded-xl border border-[#DEE7FF] bg-white overflow-hidden">
              <div className="h-1 w-full" style={{ background: c.col.line }} />
              <div className="p-3">
                <p className="text-[12px] font-bold text-[#062E63]">{c.name}</p>
                <p className="text-[9px] text-[#2A2035]/55 mt-0.5">{c.short} · {c.start}–{c.end}</p>
                <p className="mt-3 text-[9px] font-bold" style={{ color: c.col.fg }}>Open class →</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

export default function PortalPreview() {
  const [view, setView] = useState<View>('home')

  const navLink = (label: string, target?: View) => {
    const active = target === view
    const base = 'text-[9px] px-2 py-1 rounded-full whitespace-nowrap'
    if (!target) return <span key={label} className={`${base} hidden sm:inline text-[#2A2035]/70 font-medium`}>{label}</span>
    return (
      <button
        key={label}
        type="button"
        aria-pressed={active}
        onClick={() => setView(target)}
        className={`${base} cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#325099] ${
          active ? 'bg-[#DEE7FF] text-[#062E63] font-semibold' : 'text-[#2A2035]/70 font-medium hover:text-[#062E63] hover:bg-[#F8FAFF]'
        }`}
      >
        {label}
      </button>
    )
  }

  return (
    <div className="w-full">
      <div className="rounded-2xl border border-[#DEE7FF] shadow-sm overflow-hidden bg-white">
        {/* Browser bar */}
        <div className="flex items-center gap-2 px-3 py-2 bg-[#F4F7FF] border-b border-[#DEE7FF]">
          <span className="flex gap-1" aria-hidden>
            <span className="w-2 h-2 rounded-full bg-[#F87171]/70" />
            <span className="w-2 h-2 rounded-full bg-[#FBBF24]/70" />
            <span className="w-2 h-2 rounded-full bg-[#34D399]/70" />
          </span>
          <span className="flex-1 min-w-0 truncate text-center text-[9px] text-[#364466]/60 bg-white border border-[#DEE7FF] rounded-full px-3 py-0.5">
            portal.cubetuition.com.au/{view === 'home' ? 'dashboard' : 'classes'}
          </span>
        </div>

        {/* PortalNav */}
        <div className="flex items-center justify-between gap-2 px-3 py-2 border-b border-[#DEE7FF]">
          <div className="flex items-center gap-1.5 shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/Logo.svg" alt="" className="h-4 w-auto" />
            <span className="text-[13px] font-bold tracking-tight text-[#062E63]">CUBE</span>
          </div>
          <div className="flex items-center gap-0.5 min-w-0">
            {navLink('Home', 'home')}
            {navLink('Classes', 'classes')}
            {navLink('Resources')}
            {navLink('Drop-in Help')}
          </div>
          <span className="inline-flex items-center gap-1.5 text-[9px] font-semibold text-[#062E63] bg-[#F8FAFF] border border-[#DEE7FF] px-2 py-1 rounded-full shrink-0">
            <span className="w-1 h-1 rounded-full bg-[#10b981]" />
            Taylor
          </span>
        </div>

        {/* Both views share one grid cell, so the frame keeps the height of
            the taller view and doesn't jump when switching. */}
        <div className="grid">
          <div className={`[grid-area:1/1] transition-opacity duration-200 ${view === 'home' ? 'opacity-100' : 'opacity-0 invisible'}`} aria-hidden={view !== 'home'}>
            <HomeView onOpenClasses={() => setView('classes')} />
          </div>
          <div className={`[grid-area:1/1] transition-opacity duration-200 ${view === 'classes' ? 'opacity-100' : 'opacity-0 invisible'}`} aria-hidden={view !== 'classes'}>
            <ClassesView />
          </div>
        </div>

        <p className="border-t border-[#DEE7FF] py-2 text-center text-[7px] tracking-[0.3em] uppercase text-[#325099]/70 font-semibold">
          © CUBE Tuition · Chatswood
        </p>
      </div>

      <p className="text-[11px] text-[#364466]/50 text-center mt-3">
        Our actual student portal, shown with a made-up student. Try Home and Classes.
      </p>
    </div>
  )
}
