'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * Real Year 9 Maths materials, one topic followed through a term: the
 * workbook chapter, the revision quiz on it, and the term exam.
 *
 * All pages are student copies; the teacher editions (answers and marking
 * guides) are deliberately not published.
 */
const DOCS = [
  {
    id: 'workbook',
    when: 'Every lesson',
    name: 'Workbook',
    title: 'Index Laws',
    caption: 'Formulas and common mistakes first, then practice with space to work.',
    pages: [
      { src: '/resources-preview/workbook-1.webp', alt: 'Year 9 Maths workbook, chapter 1: Index Laws — formula boxes and a common-mistake note.' },
      { src: '/resources-preview/workbook-2.webp', alt: 'Year 9 Maths workbook: Questions 1 and 2 on evaluating indices, with ruled working space.' },
    ],
  },
  {
    id: 'quiz',
    when: 'Every week',
    name: 'Revision quiz',
    title: 'Indices · 12 marks',
    caption: 'A short quiz on last week’s topic, so gaps show up while they are small.',
    pages: [
      { src: '/resources-preview/quiz-1.webp', alt: 'Year 9 Maths revision quiz on indices, marked out of 12: multiple-choice Questions 1 to 3.' },
      { src: '/resources-preview/quiz-2.webp', alt: 'Year 9 Maths revision quiz: short-answer Questions 4 and 5, two marks each.' },
    ],
  },
  {
    id: 'exam',
    when: 'Twice a term',
    name: 'Exam',
    title: 'Term 1 Exam · 50 marks',
    caption: 'Sixty minutes under exam conditions, marked and returned with feedback.',
    pages: [
      { src: '/resources-preview/exam-1.webp', alt: 'CUBE Tuition Year 9 Mathematics Term 1 Exam cover page: 60 minutes working time, 50 marks in two sections.' },
      { src: '/resources-preview/exam-2.webp', alt: 'Year 9 Mathematics Term 1 Exam, Section I: multiple-choice Questions 1 to 3.' },
    ],
  },
]

export default function ResourcesShowcase() {
  const rootRef = useRef<HTMLDivElement>(null)
  const viewportRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  // Cycles through the three documents until the visitor picks one.
  const [auto, setAuto] = useState(true)
  const [inView, setInView] = useState(false)
  const [reading, setReading] = useState(false)

  useEffect(() => {
    const el = rootRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.4 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const choose = useCallback((i: number) => {
    setAuto(false)
    setActive(i)
  }, [])

  // With a mouse, the cursor's height over the page scrolls through it.
  // Touch is left alone so swiping the page still scrolls the site.
  const handleMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return
    const el = viewportRef.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const y = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height))
    // Ease the ends so the top and bottom of the page are easy to reach.
    const eased = Math.min(1, Math.max(0, (y - 0.12) / 0.76))
    el.style.setProperty('--py', eased.toFixed(3))
    setReading(true)
  }, [])

  const handleLeave = useCallback(() => setReading(false), [])

  const doc = DOCS[active]

  return (
    <div ref={rootRef} className="bg-white rounded-2xl border border-[#DEE7FF] p-5 shadow-sm w-full">
      <style>{css}</style>

      <div className="flex items-center justify-between gap-3 mb-4">
        <p className="text-[10px] tracking-[0.2em] uppercase text-[#325099] font-semibold">
          Real materials · Year 9 Maths
        </p>
        <p className="text-[10px] text-[#364466]/55 text-right">{doc.title}</p>
      </div>

      <div className="grid grid-cols-3 gap-2 mb-3" role="tablist" aria-label="Example materials">
        {DOCS.map((d, i) => {
          const selected = i === active
          return (
            <button
              key={d.id}
              type="button"
              role="tab"
              id={`rsx-tab-${d.id}`}
              aria-selected={selected}
              aria-controls="rsx-panel"
              onClick={() => choose(i)}
              className={`rsx-tab${selected ? ' is-active' : ''}`}
            >
              <span className="rsx-tab-when">{d.when}</span>
              <span className="rsx-tab-name">{d.name}</span>
              {selected && auto && (
                <span
                  className="rsx-progress"
                  data-running={inView && !reading}
                  onAnimationEnd={() => setActive((cur) => (cur + 1) % DOCS.length)}
                />
              )}
            </button>
          )
        })}
      </div>

      <div
        ref={viewportRef}
        id="rsx-panel"
        role="tabpanel"
        aria-labelledby={`rsx-tab-${doc.id}`}
        className="rsx-viewport"
        data-reading={reading || undefined}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
      >
        {DOCS.map((d, i) => (
          <div key={d.id} className={`rsx-doc${i === active ? ' is-active' : ''}`} aria-hidden={i !== active}>
            <div className="rsx-sheet">
              {d.pages.map((p) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={p.src} src={p.src} alt={p.alt} width={760} height={1075} loading="lazy" draggable={false} />
              ))}
            </div>
          </div>
        ))}
        <span className="rsx-hint" aria-hidden>Move your cursor to read</span>
      </div>

      <p className="text-xs text-[#364466]/65 leading-relaxed mt-3 min-h-[2.5em]">{doc.caption}</p>
    </div>
  )
}

const css = `
.rsx-tab {
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
  padding: 0.5rem 0.65rem 0.6rem;
  border-radius: 0.75rem;
  border: 1px solid #DEE7FF;
  background: #F8FAFF;
  text-align: left;
  cursor: pointer;
  transition: background 200ms ease, border-color 200ms ease;
}
.rsx-tab:hover { border-color: #BACBFF; }
.rsx-tab:focus-visible { outline: 2px solid #325099; outline-offset: 2px; }
.rsx-tab.is-active { background: #364466; border-color: #364466; }
.rsx-tab-when { font-size: 9px; font-weight: 600; letter-spacing: .12em; text-transform: uppercase; color: rgba(50, 80, 153, .7); }
.rsx-tab-name { font-size: 12px; font-weight: 600; color: #364466; line-height: 1.2; }
.rsx-tab.is-active .rsx-tab-when { color: #BACBFF; }
.rsx-tab.is-active .rsx-tab-name { color: #fff; }

/* Fills while a document is on show; when it completes, the next one opens. */
.rsx-progress {
  position: absolute;
  left: 0;
  bottom: 0;
  height: 3px;
  width: 100%;
  background: #BACBFF;
  transform-origin: left;
  transform: scaleX(0);
  animation: rsx-fill 9s linear forwards;
  animation-play-state: paused;
}
.rsx-progress[data-running="true"] { animation-play-state: running; }
@keyframes rsx-fill { to { transform: scaleX(1); } }

.rsx-viewport {
  position: relative;
  aspect-ratio: 5 / 4;
  overflow: hidden;
  container-type: size;
  border-radius: 0.75rem;
  border: 1px solid #DEE7FF;
  background: #EEF2FF;
}
.rsx-viewport::after {
  content: '';
  position: absolute;
  left: 0; right: 0; bottom: 0;
  height: 18%;
  background: linear-gradient(to bottom, rgba(238, 242, 255, 0), rgba(238, 242, 255, .95));
  pointer-events: none;
}
.rsx-doc {
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 350ms ease;
}
.rsx-doc.is-active { opacity: 1; }
.rsx-sheet {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 10px;
  will-change: transform;
}
.rsx-sheet img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 4px;
  background: #fff;
  box-shadow: 0 6px 18px -10px rgba(54, 68, 102, .45);
}

/* Idle: the open document drifts slowly from top to bottom and back. */
.rsx-doc.is-active .rsx-sheet {
  animation: rsx-pan 16s ease-in-out infinite alternate;
}
@keyframes rsx-pan {
  0%, 8%   { transform: translateY(0); }
  92%, 100% { transform: translateY(calc((100% - 100cqh) * -1)); }
}
/* Reading: the cursor takes over. */
.rsx-viewport[data-reading] .rsx-doc.is-active .rsx-sheet {
  animation: none;
  transform: translateY(calc((100% - 100cqh) * var(--py, 0) * -1));
  transition: transform 260ms cubic-bezier(.22,.61,.36,1);
}

.rsx-hint {
  position: absolute;
  right: 0.6rem;
  top: 0.6rem;
  z-index: 2;
  padding: 0.2rem 0.55rem;
  border-radius: 999px;
  background: rgba(54, 68, 102, .88);
  color: #fff;
  font-size: 9px;
  font-weight: 600;
  letter-spacing: .06em;
  pointer-events: none;
  transition: opacity 250ms ease;
}
.rsx-viewport[data-reading] .rsx-hint { opacity: 0; }
@media (hover: none) { .rsx-hint { display: none; } }

@media (prefers-reduced-motion: reduce) {
  .rsx-progress { animation: none; }
  .rsx-doc { transition: none; }
  .rsx-doc.is-active .rsx-sheet { animation: none; }
  .rsx-viewport[data-reading] .rsx-doc.is-active .rsx-sheet { transition: none; }
}
`
