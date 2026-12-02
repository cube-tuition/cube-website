/*
 * Basic, cookie-free visit counting. Everything goes to the portal's public
 * /api/website-visit endpoint, which only keeps daily totals per path — no
 * visitor rows, IDs or IPs.
 *
 * Two kinds of thing are counted:
 *  - page views (sent by VisitBeacon on every route change), and
 *  - funnel steps (trackStep), sent as paths under /~funnel/ so the portal can
 *    tell them apart from pages and show where enquiries drop off.
 */
const PORTAL_URL = process.env.NEXT_PUBLIC_PORTAL_URL ?? 'https://portal.cubetuition.com.au'

/** Development machines must not add to the live site's numbers. */
function isLocal(): boolean {
  const h = window.location.hostname
  return h === 'localhost' || h === '127.0.0.1' || h === '[::1]' || h.endsWith('.local')
}

export function sendVisit(path: string, first: boolean): void {
  if (typeof window === 'undefined') return
  try {
    if (isLocal()) {
      console.debug('[track]', path, first ? '(first visit today)' : '')
      return
    }
    const body = JSON.stringify({ path, first })
    const url = `${PORTAL_URL}/api/website-visit`
    // sendBeacon survives navigation. The blob is text/plain because that is
    // a CORS-safelisted type (an application/json beacon gets preflighted and
    // dropped); the endpoint parses the body as JSON regardless.
    if (!(navigator.sendBeacon && navigator.sendBeacon(url, new Blob([body], { type: 'text/plain;charset=UTF-8' })))) {
      fetch(url, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=UTF-8' }, body, keepalive: true }).catch(() => {})
    }
  } catch { /* offline or blocked — counting must never affect the page */ }
}

const counted = new Set<string>()

/**
 * Records that a visitor reached a step of a funnel, e.g. 'trial/2-subjects'.
 * Each step counts once per visit, so going back and forward in a form
 * doesn't inflate it.
 */
export function trackStep(step: string): void {
  if (counted.has(step)) return
  counted.add(step)
  sendVisit(`/~funnel/${step}`, false)
}
