import katex from 'katex'
import 'katex/dist/katex.min.css'
import type { PracticeQuestion } from '@/components/PortalPreview'

/**
 * Real questions and worked solutions from the CUBE question bank (Year 11
 * Advanced Maths), shown in the portal preview's Practice screen.
 *
 * The LaTeX is the bank's own and is typeset here on the server, so the
 * interactive preview receives finished markup and no maths library reaches
 * the browser. Only the bank's own questions are used: entries that carry a
 * past-paper "Source:" line are not ours to republish.
 */

/** Renders bank text: `$…$` inline maths, `$$…$$` display maths, blank lines as breaks. */
function Latex({ text }: { text: string }) {
  const parts = text.trim().split(/(\$\$[\s\S]+?\$\$|\$[^$]+?\$)/g)
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith('$$')) {
          return (
            <div
              key={i}
              className="ppx-display"
              dangerouslySetInnerHTML={{
                __html: katex.renderToString(part.slice(2, -2), { displayMode: true, throwOnError: false }),
              }}
            />
          )
        }
        if (part.startsWith('$')) {
          return (
            <span
              key={i}
              dangerouslySetInnerHTML={{ __html: katex.renderToString(part.slice(1, -1), { throwOnError: false }) }}
            />
          )
        }
        // Plain text: "\ " is a LaTeX forced space; a blank line is a paragraph break.
        const paragraphs = part.replace(/\\ /g, ' ').split(/\n\s*\n/)
        return paragraphs.map((p, j) => (
          <span key={`${i}-${j}`}>
            {j > 0 && <span className="block h-1.5" />}
            {p.replace(/\n/g, ' ')}
          </span>
        ))
      })}
    </>
  )
}

const RAW: { id: string; topic: string; marks: number; stem: string; solution: string }[] = [
  {
    id: 't1',
    topic: 'Trigonometry',
    marks: 3,
    stem: String.raw`Solve $2\sin x\cos x = -\sin x$ for $0 \leq x \leq 2\pi$.`,
    solution: String.raw`$$\begin{aligned}
2\sin x\cos x + \sin x &= 0\\
\sin x(2\cos x + 1) &= 0
\end{aligned}$$

(Do not divide by $\sin x$: that loses the solutions of $\sin x = 0$.)

$\sin x = 0$

$$\Rightarrow x = 0,\ \pi,\ 2\pi$$

$\cos x = -\dfrac{1}{2}$ \ (base angle $\dfrac{\pi}{3}$, $\cos$ negative in the 2nd and 3rd quadrants)

$$\Rightarrow x = \pi - \frac{\pi}{3},\ \pi + \frac{\pi}{3} = \frac{2\pi}{3},\ \frac{4\pi}{3}$$

$$\therefore\ \boxed{x = 0,\ \frac{2\pi}{3},\ \pi,\ \frac{4\pi}{3},\ 2\pi}$$`,
  },
  {
    id: 't2',
    topic: 'Trigonometry',
    marks: 2,
    stem: String.raw`Solve the equation $\cos\left(\dfrac{3x}{2}\right) = \dfrac{1}{\sqrt{2}}$ for $-\dfrac{\pi}{2} \leq x \leq \dfrac{\pi}{2}$.`,
    solution: String.raw`$\cos\left(\dfrac{3x}{2}\right) = \dfrac{1}{\sqrt{2}}$, \ where $-\dfrac{3\pi}{4} \leq \dfrac{3x}{2} \leq \dfrac{3\pi}{4}$

$\Rightarrow$ Base angle $= \dfrac{\pi}{4}$, and $\cos$ is positive in the $1$st$/4$th quadrants

$$\begin{aligned}
\frac{3x}{2} &= \frac{-\pi}{4},\ \frac{\pi}{4},\ \frac{7\pi}{4},\ \ldots\\
\therefore\ x &= \frac{-\pi}{6},\ \frac{\pi}{6},\ \frac{7\pi}{6}\\
&= \boxed{\frac{-\pi}{6},\ \frac{\pi}{6}} \quad \left(-\frac{\pi}{2} \leq x \leq \frac{\pi}{2}\right)
\end{aligned}$$`,
  },
  {
    id: 'l1',
    topic: 'Logarithms',
    marks: 3,
    stem: String.raw`Solve the equation $2\log_{3}(x + 1) - \log_{3}(x + 7) = 1$.`,
    solution: String.raw`$$\begin{aligned}
2\log_{3}(x + 1) - \log_{3}(x + 7) &= 1\\
\log_{3}(x + 1)^{2} - \log_{3}(x + 7) &= 1\\
\log_{3}\left(\frac{(x + 1)^{2}}{x + 7}\right) &= 1\\
\frac{(x + 1)^{2}}{x + 7} &= 3\\
x^{2} + 2x + 1 &= 3x + 21\\
x^{2} - x - 20 &= 0\\
(x - 5)(x + 4) &= 0
\end{aligned}$$

For the logs to be defined, $x + 1 > 0$ and $x + 7 > 0$, i.e.\ $x > -1$.

$\therefore \boxed{x = 5} \quad (x \neq -4 \text{ as } x > -1)$`,
  },
  {
    id: 'l2',
    topic: 'Logarithms',
    marks: 3,
    stem: String.raw`Solve $\log_{2}(t) - \log_{2}\left(t^{2} - 5\right) = -2$ for $t$.`,
    solution: String.raw`$$\begin{aligned}
\log_{2}(t) - \log_{2}\left(t^{2} - 5\right) &= -2\\
\log_{2}\left(\frac{t}{t^{2} - 5}\right) &= -2\\
\frac{t}{t^{2} - 5} &= 2^{-2} = \frac{1}{4}\\
t^{2} - 5 &= 4t\\
t^{2} - 4t - 5 &= 0\\
(t - 5)(t + 1) &= 0
\end{aligned}$$

For the logs to be defined, $t > 0$ and $t^{2} - 5 > 0$, i.e.\ $t > \sqrt{5}$.

$\therefore \boxed{t = 5} \quad (t > 0,\ t \neq -1)$`,
  },
  {
    id: 'f1',
    topic: 'Functions',
    marks: 3,
    stem: String.raw`Find the values of $k$ for which the expression $x^{2} - 5x + (3 - 4k)$ is always positive.`,
    solution: String.raw`$y = x^{2} - 5x + (3 - 4k)$ is a concave up parabola ($a = 1 > 0$)

$\Rightarrow$ Always positive (no roots) if $\Delta < 0$

$$\begin{aligned}
b^{2} - 4ac &< 0\\
(-5)^{2} - 4 \cdot 1 \cdot (3 - 4k) &< 0\\
25 - 12 + 16k &< 0\\
16k &< -13\\
k &< \boxed{-\frac{13}{16}}
\end{aligned}$$`,
  },
  {
    id: 'f2',
    topic: 'Functions',
    marks: 3,
    stem: String.raw`Find the points of intersection of $y = -3 - 2x$ and $y = 5 - 4x - x^{2}$.`,
    solution: String.raw`Substitute $y = -3 - 2x$ into $y = 5 - 4x - x^{2}$:

$$\begin{aligned}
-3 - 2x &= 5 - 4x - x^{2}\\
x^{2} + 2x - 8 &= 0\\
(x + 4)(x - 2) &= 0
\end{aligned}$$

$\therefore\ x = -4$ or $2$

When $x = -4$, $y = -3 - 2(-4) = 5$

When $x = 2$, $y = -3 - 2(2) = -7$

$\therefore$ Intersection at $\boxed{(-4, 5) \text{ and } (2, -7)}$`,
  },
]

export const practiceQuestions: PracticeQuestion[] = RAW.map((q) => ({
  id: q.id,
  topic: q.topic,
  marks: q.marks,
  stem: <Latex text={q.stem} />,
  solution: <Latex text={q.solution} />,
}))
