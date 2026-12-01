'use client'

import { useCallback, useRef, useState } from 'react'

/**
 * A real extract from the Year 12 Chemistry workbook (Module 5, Lesson 4).
 * These are the student copies — the teacher editions with worked solutions
 * are deliberately not published here.
 */
const PAGES = [
  {
    src: '/workbook-preview/page-1.webp',
    label: 'Theory',
    alt: 'Workbook page: chapter 1, Le Chatelier’s Principle — syllabus dot points and the definition of the principle.',
  },
  {
    src: '/workbook-preview/page-2.webp',
    label: 'Method',
    alt: 'Workbook page: a five-step flowchart for answering Le Chatelier’s principle questions.',
  },
  {
    src: '/workbook-preview/page-3.webp',
    label: 'Practice',
    alt: 'Workbook page: Question 1 on iron thiocyanate equilibrium, with ruled space for the student’s answer.',
  },
]

export default function WorkbookPreview() {
  const stageRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  // Tilt is written straight to CSS custom properties so pointer movement
  // never triggers a re-render. Sweeping left-to-right across the stack also
  // brings the page under the cursor forward — that only re-renders when the
  // selected page actually changes.
  const handleMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    const el = stageRef.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    el.style.setProperty('--mx', (px - 0.5).toFixed(3))
    el.style.setProperty('--my', (((e.clientY - r.top) / r.height) - 0.5).toFixed(3))

    const idx = Math.min(PAGES.length - 1, Math.max(0, Math.floor(px * PAGES.length)))
    setActive((cur) => (cur === idx ? cur : idx))
  }, [])

  const handleLeave = useCallback(() => {
    const el = stageRef.current
    if (!el) return
    el.style.setProperty('--mx', '0')
    el.style.setProperty('--my', '0')
  }, [])

  return (
    <div className="bg-white rounded-2xl border border-[#DEE7FF] p-6 shadow-sm w-full">
      <style>{css}</style>

      <div className="flex items-start justify-between mb-5 gap-4">
        <div>
          <p className="text-[10px] tracking-[0.2em] uppercase text-[#325099] font-semibold mb-1">
            Workbook · Year 12 Chemistry
          </p>
          <p className="text-base font-semibold text-[#364466]">
            Module 5, Lesson 4
          </p>
          <p className="text-xs text-[#364466]/55 mt-0.5">
            Le Chatelier’s Principle
          </p>
        </div>
        <div className="bg-[#EEF2FF] rounded-xl px-3 py-1.5 text-center shrink-0">
          <p className="text-[9px] text-[#325099] font-semibold">Pages</p>
          <p className="text-lg font-bold text-[#364466]">26</p>
        </div>
      </div>

      <div
        className="wbp-frame"
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
      >
        <div className="wbp-stage" ref={stageRef}>
          {PAGES.map((page, i) => {
            // Pages keep a fixed place in the fan so they never swap around
            // underneath the cursor; only depth and lift change on hover.
            const spread = i - (PAGES.length - 1) / 2
            return (
              <button
                key={page.src}
                type="button"
                className={`wbp-page${i === active ? ' is-active' : ''}`}
                style={{
                  ['--rest-x' as string]: `${spread * 26}%`,
                  ['--rest-y' as string]: `${Math.abs(spread) * 2}%`,
                  ['--rest-rot' as string]: `${spread * 5}deg`,
                  // Outer pages drift further with the cursor, which reads as depth.
                  ['--drift' as string]: `${spread * 30}px`,
                  zIndex: i === active ? 20 : 10 - Math.abs(i - active),
                }}
                // Hover is handled by the frame; these cover keyboard and touch.
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                aria-label={`${page.label} — show this workbook page`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={page.src} alt={page.alt} loading="lazy" draggable={false} />
                <span className="wbp-tag">{page.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      <p className="text-[11px] text-[#364466]/45 text-center mt-4">
        A real extract — move across the pages, or tap one
      </p>
    </div>
  )
}

const css = `
.wbp-frame {
  perspective: 1400px;
  padding: 0.5rem 0 1.25rem;
}
.wbp-stage {
  position: relative;
  width: 100%;
  aspect-ratio: 1 / 0.9;
  transform-style: preserve-3d;
  transform:
    rotateX(calc(var(--my, 0) * -8deg))
    rotateY(calc(var(--mx, 0) * 12deg));
  transition: transform 280ms cubic-bezier(.22,.61,.36,1);
}
.wbp-page {
  position: absolute;
  top: 0;
  left: 50%;
  width: 58%;
  margin-left: -29%;
  padding: 0;
  border: 1px solid #DEE7FF;
  border-radius: 6px;
  background: #fff;
  overflow: hidden;
  cursor: pointer;
  transform-style: preserve-3d;
  transform:
    translateX(calc(var(--rest-x) + var(--mx, 0) * var(--drift)))
    translateY(var(--rest-y))
    translateZ(0)
    rotate(var(--rest-rot))
    scale(1);
  box-shadow: 0 10px 24px -12px rgba(54, 68, 102, .4);
  transition: transform 320ms cubic-bezier(.22,.61,.36,1),
              box-shadow 320ms ease,
              filter 320ms ease;
  filter: saturate(.9) brightness(.97);
}
.wbp-page.is-active {
  transform:
    translateX(calc(var(--rest-x) + var(--mx, 0) * var(--drift)))
    translateY(calc(var(--rest-y) - 3%))
    translateZ(70px)
    rotate(calc(var(--rest-rot) * 0.4))
    scale(1.04);
  box-shadow: 0 30px 52px -18px rgba(54, 68, 102, .5);
  filter: none;
}
.wbp-page:focus-visible {
  outline: 2px solid #325099;
  outline-offset: 3px;
}
.wbp-page img {
  display: block;
  width: 100%;
  height: auto;
}
.wbp-tag {
  position: absolute;
  left: 0;
  bottom: 0;
  margin: 0.5rem;
  padding: 0.15rem 0.5rem;
  border-radius: 999px;
  background: #364466;
  color: #fff;
  font-size: 9px;
  font-weight: 600;
  letter-spacing: .08em;
  text-transform: uppercase;
  opacity: 0;
  transition: opacity 240ms ease;
}
.wbp-page.is-active .wbp-tag { opacity: 1; }

/* Touch devices get the fan without the tilt, since there's no cursor. */
@media (hover: none) {
  .wbp-stage { transform: none; }
}

@media (prefers-reduced-motion: reduce) {
  .wbp-stage { transform: none; }
  .wbp-page,
  .wbp-page.is-active {
    transition: none;
    transform:
      translateX(var(--rest-x))
      translateY(var(--rest-y))
      rotate(var(--rest-rot));
  }
}
`
