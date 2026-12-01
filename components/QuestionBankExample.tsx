import katex from 'katex'
import 'katex/dist/katex.min.css'

/**
 * A real question and worked solution from the CUBE question bank
 * (Year 11 Advanced Maths · Trigonometry · question d4f918e1).
 *
 * The LaTeX below is the bank's own; it is typeset on the server, so no
 * maths library is shipped to the browser. This is one of the bank's own
 * questions — entries that carry a past-paper "Source:" line are not ours to
 * republish on a public page.
 */

/** Inline maths. */
function M({ children }: { children: string }) {
  return (
    <span
      dangerouslySetInnerHTML={{
        __html: katex.renderToString(children, { throwOnError: false }),
      }}
    />
  )
}

/** A centred line of working. */
function Working({ children }: { children: string }) {
  return (
    <div
      className="qbe-working"
      dangerouslySetInnerHTML={{
        __html: katex.renderToString(children, { displayMode: true, throwOnError: false }),
      }}
    />
  )
}

function Step({ n, title, children }: { n: number; title: React.ReactNode; children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <span className="shrink-0 w-5 h-5 mt-0.5 rounded-full bg-[#364466] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
        {n}
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-xs text-[#364466]/70 leading-relaxed">{title}</p>
        {children}
      </div>
    </li>
  )
}

export default function QuestionBankExample() {
  return (
    <div className="bg-white rounded-2xl border border-[#DEE7FF] p-6 shadow-sm w-full">
      <style>{css}</style>

      <div className="flex items-start justify-between gap-4 mb-4">
        <div>
          <p className="text-[10px] tracking-[0.2em] uppercase text-[#325099] font-semibold mb-1">
            Question bank · Year 11 Advanced Maths
          </p>
          <p className="text-xs text-[#364466]/55">Trigonometry — identities and harder equations</p>
        </div>
        <span className="shrink-0 bg-[#EEF2FF] text-[#325099] text-[10px] font-semibold rounded-full px-2.5 py-1">
          3 marks
        </span>
      </div>

      <p className="text-sm font-semibold text-[#364466] mb-4 leading-relaxed">
        Solve <M>{'2\\sin x\\cos x = -\\sin x'}</M> for <M>{'0 \\leq x \\leq 2\\pi'}</M>.
      </p>

      <div className="bg-[#F8FAFF] rounded-xl border border-[#DEE7FF] p-4 mb-3">
        <p className="text-[10px] tracking-[0.18em] uppercase text-[#325099]/70 font-semibold mb-3">
          Worked solution
        </p>
        <ol className="space-y-3 text-[#364466]">
          <Step n={1} title="Bring everything to one side and factorise.">
            <Working>
              {'\\begin{aligned} 2\\sin x\\cos x + \\sin x &= 0\\\\ \\sin x(2\\cos x + 1) &= 0 \\end{aligned}'}
            </Working>
          </Step>
          <Step n={2} title={<>First factor: <M>{'\\sin x = 0'}</M></>}>
            <Working>{'x = 0,\\ \\pi,\\ 2\\pi'}</Working>
          </Step>
          <Step
            n={3}
            title={
              <>
                Second factor: <M>{'\\cos x = -\\dfrac{1}{2}'}</M>. Base angle{' '}
                <M>{'\\dfrac{\\pi}{3}'}</M>, and cos is negative in the 2nd and 3rd quadrants.
              </>
            }
          >
            <Working>
              {'x = \\pi - \\frac{\\pi}{3},\\ \\pi + \\frac{\\pi}{3} = \\frac{2\\pi}{3},\\ \\frac{4\\pi}{3}'}
            </Working>
          </Step>
        </ol>

        <div className="mt-4 pt-3 border-t border-[#DEE7FF] flex items-center justify-between gap-3">
          <span className="text-[10px] tracking-[0.18em] uppercase text-[#325099]/70 font-semibold">
            Answer
          </span>
          <span className="qbe-answer text-[#364466]">
            <M>{'x = 0,\\ \\dfrac{2\\pi}{3},\\ \\pi,\\ \\dfrac{4\\pi}{3},\\ 2\\pi'}</M>
          </span>
        </div>
      </div>

      <div className="bg-[#EEF2FF] rounded-xl p-3 border border-[#DEE7FF]">
        <p className="text-[10px] tracking-[0.15em] uppercase text-[#325099] font-semibold mb-1">
          Teacher tip
        </p>
        <p className="text-xs text-[#364466]/75 leading-relaxed">
          Do not divide by <M>{'\\sin x'}</M>: that loses the solutions of{' '}
          <M>{'\\sin x = 0'}</M>.
        </p>
      </div>
    </div>
  )
}

const css = `
.qbe-working { margin: 0.4rem 0 0; overflow-x: auto; overflow-y: hidden; }
.qbe-working .katex-display { margin: 0; text-align: left; }
.qbe-working .katex-display > .katex { text-align: left; }
.qbe-working .katex { font-size: 0.95rem; }
.qbe-answer .katex { font-size: 0.95rem; }
`
