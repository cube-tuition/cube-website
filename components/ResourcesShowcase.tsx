'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * Real Year 9 Maths materials shown as an open booklet: the current
 * Simultaneous Equations workbook and its revision quiz (both from the
 * portal's booklet builder), and a term exam.
 *
 * All pages are student copies; solutions and marking guides are not
 * published. Nothing moves on its own: arrows turn the pages, tabs jump to a
 * document, and clicking a page opens it large enough to read.
 */
const DOCS = [
  {
    id: 'workbook',
    when: 'Every lesson',
    name: 'Workbook',
    title: 'Simultaneous Equations',
    total: 22,
    caption: 'Each chapter explains the idea, works an example, then gives space to practise.',
  },
  {
    id: 'quiz',
    when: 'Every week',
    name: 'Revision quiz',
    title: 'Simultaneous Equations · 8 marks',
    total: 2,
    caption: 'A short quiz on last week’s topic, so gaps show up while they are small.',
  },
  {
    id: 'exam',
    when: 'Twice a term',
    name: 'Exam',
    title: 'Term 1 Exam · 50 marks',
    total: 13,
    caption: 'Sixty minutes under exam conditions, marked and returned with feedback.',
  },
] as const

type Page = { doc: number; n: number; file: string; alt: string }

const PAGES: Page[] = [
  { doc: 0, n: 1, file: 'workbook-1', alt: 'Cover of the Year 9 Maths workbook on simultaneous equations.' },
  { doc: 0, n: 2, file: 'workbook-2', alt: 'Workbook chapter 1, Introduction to Simultaneous Equations: a definition, a note and a graph of two lines crossing at (3, 2).' },
  { doc: 0, n: 3, file: 'workbook-3', alt: 'Workbook worked solution showing that (3, 2) solves a pair of equations, followed by Question 1.' },
  { doc: 0, n: 4, file: 'workbook-4', alt: 'Workbook chapter 2, The Substitution Method: five steps and a worked solution.' },
  { doc: 1, n: 1, file: 'quiz-1', alt: 'Revision quiz on simultaneous equations, marked out of 8: Question 1 by substitution and Question 2 by elimination.' },
  { doc: 1, n: 2, file: 'quiz-2', alt: 'Revision quiz Question 3: a three-mark word problem about concert ticket prices.' },
  { doc: 2, n: 1, file: 'exam-1', alt: 'CUBE Tuition Year 9 Mathematics Term 1 Exam cover page: 60 minutes working time, 50 marks in two sections.' },
  { doc: 2, n: 2, file: 'exam-2', alt: 'Year 9 Mathematics Term 1 Exam, Section I: multiple-choice Questions 1 to 3.' },
]

// Pages are shown two at a time, like an open booklet.
const SPREADS = PAGES.reduce<number[][]>((acc, _p, i) => {
  if (i % 2 === 0) acc.push([i, i + 1])
  return acc
}, [])

const src = (file: string, size: 'sm' | 'lg') => `/resources-preview/${file}-${size}.webp`

export default function ResourcesShowcase() {
  const [spread, setSpread] = useState(0)
  const [dir, setDir] = useState<'next' | 'prev'>('next')
  const [zoomed, setZoomed] = useState<number | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)

  const doc = PAGES[SPREADS[spread][0]].doc

  const go = useCallback((to: number) => {
    if (to < 0 || to >= SPREADS.length || to === spread) return
    setDir(to > spread ? 'next' : 'prev')
    setSpread(to)
  }, [spread])

  const openDoc = (d: number) => go(SPREADS.findIndex((s) => PAGES[s[0]].doc === d))

  // The enlarged view is a native modal dialog: it traps focus, closes on
  // Escape and sits above everything without any extra machinery.
  useEffect(() => {
    const dlg = dialogRef.current
    if (!dlg) return
    const isOpen = zoomed !== null
    if (isOpen && !dlg.open) dlg.showModal()
    if (!isOpen && dlg.open) dlg.close()
    // Stop the page behind from scrolling while a page is enlarged.
    document.documentElement.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.documentElement.style.overflow = '' }
  }, [zoomed])

  const closeZoom = useCallback(() => setZoomed(null), [])

  const stepZoom = useCallback((delta: number) => {
    if (zoomed === null) return
    const next = Math.min(PAGES.length - 1, Math.max(0, zoomed + delta))
    setZoomed(next)
    // Keep the booklet behind the dialog on the same page.
    go(Math.floor(next / 2))
  }, [zoomed, go])

  const zoomPage = zoomed !== null ? PAGES[zoomed] : null

  return (
    <div className="bg-white rounded-2xl border border-[#DEE7FF] p-5 shadow-sm w-full">
      <style>{css}</style>

      <div className="flex items-center justify-between gap-3 mb-4">
        <p className="text-[10px] tracking-[0.2em] uppercase text-[#325099] font-semibold">
          Real materials · Year 9 Maths
        </p>
        <p className="text-[10px] text-[#364466]/55 text-right">{DOCS[doc].title}</p>
      </div>

      <div className="grid grid-cols-3 gap-2 mb-3">
        {DOCS.map((d, i) => (
          <button
            key={d.id}
            type="button"
            aria-pressed={i === doc}
            onClick={() => openDoc(i)}
            className={`rsx-tab${i === doc ? ' is-active' : ''}`}
          >
            <span className="rsx-tab-when">{d.when}</span>
            <span className="rsx-tab-name">{d.name}</span>
          </button>
        ))}
      </div>

      <div className="rsx-stage">
        <button
          type="button"
          className="rsx-arrow rsx-arrow-prev"
          onClick={() => go(spread - 1)}
          disabled={spread === 0}
          aria-label="Previous pages"
        >
          ‹
        </button>

        <div key={spread} className={`rsx-spread rsx-in-${dir}`}>
          {SPREADS[spread].map((pi) => {
            const p = PAGES[pi]
            return (
              <button
                key={p.file}
                type="button"
                className="rsx-page"
                onClick={() => setZoomed(pi)}
                aria-label={`Enlarge: ${DOCS[p.doc].name}, page ${p.n}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src(p.file, 'sm')} alt={p.alt} width={480} height={679} draggable={false} />
                <span className="rsx-zoom" aria-hidden>
                  <span className="rsx-mouse">Click</span>
                  <span className="rsx-touch">Tap</span> to enlarge
                </span>
              </button>
            )
          })}
        </div>

        <button
          type="button"
          className="rsx-arrow rsx-arrow-next"
          onClick={() => go(spread + 1)}
          disabled={spread === SPREADS.length - 1}
          aria-label="Next pages"
        >
          ›
        </button>
      </div>

      <div className="flex items-center justify-center gap-1.5 mt-3" aria-hidden>
        {SPREADS.map((_s, i) => (
          <span key={i} className={`rsx-dot${i === spread ? ' is-active' : ''}`} />
        ))}
      </div>

      <p className="text-xs text-[#364466]/65 leading-relaxed mt-3 min-h-[2.5em]">{DOCS[doc].caption}</p>

      <dialog
        ref={dialogRef}
        className="rsx-dialog"
        aria-label="Enlarged page"
        onClose={closeZoom}
        onClick={(e) => { if (e.target === e.currentTarget) closeZoom() }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') stepZoom(1)
          if (e.key === 'ArrowLeft') stepZoom(-1)
        }}
      >
        {zoomPage && (
          <div className="rsx-dialog-inner">
            <div className="rsx-dialog-bar">
              <p>
                <strong>{DOCS[zoomPage.doc].name}</strong>
                <span> · page {zoomPage.n} of {DOCS[zoomPage.doc].total}</span>
              </p>
              <button type="button" onClick={closeZoom} className="rsx-close" aria-label="Close">
                ✕
              </button>
            </div>
            <div className="rsx-dialog-body">
              <button
                type="button"
                className="rsx-arrow rsx-arrow-prev"
                onClick={() => stepZoom(-1)}
                disabled={zoomed === 0}
                aria-label="Previous page"
              >
                ‹
              </button>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img key={zoomPage.file} src={src(zoomPage.file, 'lg')} alt={zoomPage.alt} width={1100} height={1555} />
              <button
                type="button"
                className="rsx-arrow rsx-arrow-next"
                onClick={() => stepZoom(1)}
                disabled={zoomed === PAGES.length - 1}
                aria-label="Next page"
              >
                ›
              </button>
            </div>
          </div>
        )}
      </dialog>
    </div>
  )
}

const css = `
.rsx-tab {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
  padding: 0.5rem 0.65rem 0.55rem;
  border-radius: 0.75rem;
  border: 1px solid #DEE7FF;
  background: #F8FAFF;
  text-align: left;
  cursor: pointer;
  transition: background 200ms ease, border-color 200ms ease;
}
.rsx-tab:hover { border-color: #BACBFF; }
.rsx-tab:focus-visible, .rsx-page:focus-visible, .rsx-arrow:focus-visible, .rsx-close:focus-visible {
  outline: 2px solid #325099;
  outline-offset: 2px;
}
.rsx-tab.is-active { background: #364466; border-color: #364466; }
.rsx-tab-when { font-size: 9px; font-weight: 600; letter-spacing: .12em; text-transform: uppercase; color: rgba(50, 80, 153, .7); }
.rsx-tab-name { font-size: 12px; font-weight: 600; color: #364466; line-height: 1.2; }
.rsx-tab.is-active .rsx-tab-when { color: #BACBFF; }
.rsx-tab.is-active .rsx-tab-name { color: #fff; }

/* The open booklet */
.rsx-stage {
  position: relative;
  border-radius: 0.75rem;
  border: 1px solid #DEE7FF;
  background: #EEF2FF;
  padding: 0.9rem 2.1rem;
  overflow: hidden;
}
.rsx-spread {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3px;
  filter: drop-shadow(0 10px 14px rgba(54, 68, 102, .22));
}
.rsx-in-next { animation: rsx-in-next 320ms cubic-bezier(.22,.61,.36,1); }
.rsx-in-prev { animation: rsx-in-prev 320ms cubic-bezier(.22,.61,.36,1); }
@keyframes rsx-in-next { from { opacity: 0; transform: translateX(22px); } to { opacity: 1; transform: none; } }
@keyframes rsx-in-prev { from { opacity: 0; transform: translateX(-22px); } to { opacity: 1; transform: none; } }

.rsx-page {
  position: relative;
  display: block;
  padding: 0;
  border: 0;
  background: #fff;
  cursor: zoom-in;
  overflow: hidden;
  transition: transform 180ms ease;
}
.rsx-page:first-child { border-radius: 5px 1px 1px 5px; }
.rsx-page:last-child  { border-radius: 1px 5px 5px 1px; }
.rsx-page img { display: block; width: 100%; height: auto; }
/* The fold down the middle of the booklet */
.rsx-page:first-child::after, .rsx-page:last-child::before {
  content: '';
  position: absolute;
  top: 0; bottom: 0;
  width: 9%;
  pointer-events: none;
}
.rsx-page:first-child::after { right: 0; background: linear-gradient(to right, rgba(54,68,102,0), rgba(54,68,102,.10)); }
.rsx-page:last-child::before { left: 0; background: linear-gradient(to left, rgba(54,68,102,0), rgba(54,68,102,.10)); }

.rsx-zoom {
  position: absolute;
  left: 50%;
  bottom: 0.6rem;
  transform: translate(-50%, 6px);
  padding: 0.2rem 0.55rem;
  border-radius: 999px;
  background: rgba(54, 68, 102, .92);
  color: #fff;
  font-size: 9px;
  font-weight: 600;
  letter-spacing: .05em;
  white-space: nowrap;
  opacity: 0;
  transition: opacity 160ms ease, transform 160ms ease;
  pointer-events: none;
}
@media (hover: hover) {
  .rsx-page:hover { transform: translateY(-2px); }
  .rsx-page:hover .rsx-zoom, .rsx-page:focus-visible .rsx-zoom { opacity: 1; transform: translate(-50%, 0); }
}
.rsx-touch { display: none; }
/* No hover on touch screens, so the label is always shown there. */
@media (hover: none) {
  .rsx-zoom { opacity: 1; transform: translate(-50%, 0); font-size: 8px; }
  .rsx-mouse { display: none; }
  .rsx-touch { display: inline; }
}

.rsx-arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 2;
  width: 1.6rem;
  height: 1.6rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  border: 1px solid #DEE7FF;
  background: #fff;
  color: #364466;
  font-size: 1.05rem;
  line-height: 1;
  padding-bottom: 2px;
  cursor: pointer;
  box-shadow: 0 2px 6px rgba(54, 68, 102, .15);
  transition: background 160ms ease, opacity 160ms ease;
}
.rsx-arrow:hover:not(:disabled) { background: #364466; color: #fff; border-color: #364466; }
.rsx-arrow:disabled { opacity: .3; cursor: default; }
.rsx-arrow-prev { left: 0.3rem; }
.rsx-arrow-next { right: 0.3rem; }

.rsx-dot { width: 6px; height: 6px; border-radius: 999px; background: #DEE7FF; transition: background 200ms ease, width 200ms ease; }
.rsx-dot.is-active { background: #364466; width: 16px; }

/* Enlarged view */
.rsx-dialog {
  padding: 0;
  border: 0;
  background: transparent;
  max-width: 100vw;
  max-height: 100dvh;
  width: 100vw;
  height: 100dvh;
  overflow: hidden;
}
.rsx-dialog::backdrop { background: rgba(20, 28, 48, .86); }
.rsx-dialog[open] { display: flex; align-items: center; justify-content: center; }
.rsx-dialog-inner { display: flex; flex-direction: column; gap: 0.6rem; max-width: 96vw; }
.rsx-dialog-bar { display: flex; align-items: center; justify-content: space-between; gap: 1rem; color: #fff; font-size: 13px; }
.rsx-dialog-bar span { opacity: .75; }
.rsx-close {
  width: 2rem; height: 2rem;
  border-radius: 999px;
  border: 1px solid rgba(255,255,255,.35);
  background: rgba(255,255,255,.1);
  color: #fff;
  cursor: pointer;
}
.rsx-close:hover { background: rgba(255,255,255,.25); }
.rsx-dialog-body { position: relative; display: flex; justify-content: center; padding: 0 2.4rem; }
.rsx-dialog-body img {
  display: block;
  width: auto;
  height: auto;
  max-width: 100%;
  max-height: calc(100dvh - 5.5rem);
  border-radius: 6px;
  background: #fff;
  box-shadow: 0 20px 50px rgba(0, 0, 0, .4);
}
.rsx-dialog .rsx-arrow { width: 2rem; height: 2rem; font-size: 1.3rem; }
.rsx-dialog .rsx-arrow-prev { left: 0; }
.rsx-dialog .rsx-arrow-next { right: 0; }

@media (prefers-reduced-motion: reduce) {
  .rsx-in-next, .rsx-in-prev { animation: none; }
  .rsx-page, .rsx-zoom { transition: none; }
}
`
