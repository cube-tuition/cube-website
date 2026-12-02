'use client'
import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { sendVisit } from '@/lib/track'

/*
 * Pageview beacon — fires once per route change, straight to the portal's
 * public /api/website-visit endpoint, which aggregates daily counts for the
 * directors' Website monitoring page. Deliberately basic analytics: a path
 * and a "first visit today" flag (this browser's own localStorage mark) —
 * no cookies, no IDs, no third parties. Fire-and-forget: a failed beacon
 * must never affect the page.
 */
export default function VisitBeacon() {
  const pathname = usePathname()

  useEffect(() => {
    if (!pathname) return
    try {
      // First pageview of the (Sydney) day for this browser → counted as a visitor.
      const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Australia/Sydney' })
      const KEY = 'cube_visit_day'
      const first = localStorage.getItem(KEY) !== today
      if (first) localStorage.setItem(KEY, today)

      sendVisit(pathname, first)
    } catch { /* storage blocked or offline — never let analytics break the site */ }
  }, [pathname])

  return null
}
