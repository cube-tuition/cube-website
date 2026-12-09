// Holiday courses, as the directors switch them on in the portal
// (Monitoring › Website). The portal's public feed lists only the courses that
// are switched on, for holiday periods that have not finished, with what the
// directors wrote about each. They are listed on /courses/summer-holiday-intensive,
// each card opening the course's own page there (/courses/summer-holiday-intensive/<id>-<name>)
// with every lesson, the period's discounts and an Enrol button to the portal's form.
// With none on, the page says the courses are coming soon.

export type HolidayCourse = {
  id: number
  /** "Year 9/10 Maths Summer Course" */
  name: string
  years: number[]
  /** "Maths", "English", "Chemistry" … or "" */
  subject: string
  /** The days it runs, "YYYY-MM-DD", in order. Empty until its dates are set. */
  dates: string[]
  /** Session time, "09:00" / "11:00". Empty when not set. */
  start: string
  end: string
  sessions: number
  /** Total teaching hours, or null when a time is missing. */
  hours: number | null
  /** Whole-course fee in AUD, or null when none is set. */
  price: number | null
  /** A sentence or two the directors wrote for families, or "". */
  /** The course's own title ("Algebra Head Start"), or "": shown as the headline, the name beneath. */
  title: string
  summary: string
  /** What the course covers, one topic each. Empty until written. */
  topics: string[]
  /** Each lesson, by number: lessons[0] goes with dates[0]. A lesson may be blank. */
  lessons: HolidayLesson[]
}

export type HolidayLesson = { title: string; points: string[] }
export type HolidayDiscount = { name: string; detail: string }

export type HolidayPeriod = {
  id: string
  /** "2026/27 Summer Holidays" */
  name: string
  start: string
  end: string
  /** Discount options for every course of the period (the directors apply them on confirming). */
  discounts: HolidayDiscount[]
  courses: HolidayCourse[]
}

const PORTAL_URL = process.env.PORTAL_URL ?? 'https://portal.cubetuition.com.au'
const ISO = /^\d{4}-\d{2}-\d{2}$/
const HHMM = /^\d{2}:\d{2}$/
const str = (v: unknown) => (typeof v === 'string' ? v : '')
const num = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) ? v : null)

// The feed is another system's answer: keep only what has the shape we print.
function readCourse(v: unknown): HolidayCourse | null {
  if (!v || typeof v !== 'object') return null
  const c = v as Record<string, unknown>
  const id = num(c.id), name = str(c.name).trim()
  if (id == null || !name) return null
  return {
    id, name,
    years: Array.isArray(c.years) ? c.years.filter((y): y is number => typeof y === 'number') : [],
    subject: str(c.subject),
    dates: Array.isArray(c.dates) ? c.dates.filter((d): d is string => typeof d === 'string' && ISO.test(d)) : [],
    start: HHMM.test(str(c.start)) ? str(c.start) : '',
    end: HHMM.test(str(c.end)) ? str(c.end) : '',
    sessions: num(c.sessions) ?? 0,
    hours: num(c.hours),
    price: num(c.price),
    title: str(c.title).trim(),
    summary: str(c.summary).trim(),
    topics: strings(c.topics),
    lessons: Array.isArray(c.lessons) ? c.lessons.map(readLesson) : [],
  }
}

const strings = (v: unknown) =>
  Array.isArray(v) ? v.filter((t): t is string => typeof t === 'string' && t.trim() !== '').map((t) => t.trim()) : []

function readLesson(v: unknown): HolidayLesson {
  const l = v && typeof v === 'object' ? (v as Record<string, unknown>) : {}
  return { title: str(l.title).trim(), points: strings(l.points) }
}

function readDiscount(v: unknown): HolidayDiscount | null {
  if (!v || typeof v !== 'object') return null
  const d = v as Record<string, unknown>
  const name = str(d.name).trim(), detail = str(d.detail).trim()
  return name || detail ? { name, detail } : null
}

function readPeriod(v: unknown): HolidayPeriod | null {
  if (!v || typeof v !== 'object') return null
  const p = v as Record<string, unknown>
  const courses = Array.isArray(p.courses) ? p.courses.map(readCourse).filter((c): c is HolidayCourse => c !== null) : []
  if (!courses.length) return null
  return {
    id: str(p.id), name: str(p.name).trim() || 'Holiday courses',
    start: ISO.test(str(p.start)) ? str(p.start) : '', end: ISO.test(str(p.end)) ? str(p.end) : '',
    discounts: Array.isArray(p.discounts) ? p.discounts.map(readDiscount).filter((d): d is HolidayDiscount => d !== null) : [],
    courses,
  }
}

/** The page listing every course, and each course's own page under it. */
export const HOLIDAY_PATH = '/courses/summer-holiday-intensive'

/** "/courses/summer-holiday-intensive/691-year-9-10-maths-summer-course" (the portal links here too). */
export function coursePath(c: Pick<HolidayCourse, 'id' | 'name'>): string {
  const slug = c.name.toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80)
  return `${HOLIDAY_PATH}/${c.id}${slug ? `-${slug}` : ''}`
}

/** The course id at the front of a course page's address, or null. */
export const courseIdFrom = (slug: string) => {
  const m = /^(\d+)(?:-|$)/.exec(slug)
  return m ? Number(m[1]) : null
}

/** The portal's enrolment form for a course: requests land on the course's page in the portal. */
export const enrolUrl = (id: number) => `${PORTAL_URL}/holiday-enrol/${id}`

/** A course of a listed period, with its period, or null when it is not listed. */
export async function fetchHolidayCourse(id: number): Promise<{ course: HolidayCourse; period: HolidayPeriod } | null> {
  for (const period of await fetchHolidayCourses()) {
    const course = period.courses.find((c) => c.id === id)
    if (course) return { course, period }
  }
  return null
}

/**
 * The holiday courses to list, period by period. Empty when none is switched
 * on, or when the portal cannot be reached: the section then simply does not
 * render, and the page is unaffected. Re-read every five minutes.
 */
export async function fetchHolidayCourses(): Promise<HolidayPeriod[]> {
  try {
    const res = await fetch(`${PORTAL_URL}/api/website/holiday-courses`, { next: { revalidate: 300 } })
    if (!res.ok) return []
    const body = (await res.json()) as { periods?: unknown }
    if (!Array.isArray(body?.periods)) return []
    return body.periods.map(readPeriod).filter((p): p is HolidayPeriod => p !== null)
  } catch {
    return []
  }
}

// ── How a course reads ───────────────────────────────────────────────────────
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const utc = (iso: string) => new Date(`${iso}T00:00:00Z`)
const dayLabel = (iso: string) => { const d = utc(iso); return `${DAYS[d.getUTCDay()]} ${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}` }

/** "18–23 January 2027" · "29 Jun – 10 Jul 2026" */
export function rangeLabel(start: string, end: string): string {
  if (!start || !end) return ''
  const a = utc(start), b = utc(end)
  const long = b.toLocaleDateString('en-AU', { month: 'long', timeZone: 'UTC' })
  if (a.getUTCMonth() === b.getUTCMonth() && a.getUTCFullYear() === b.getUTCFullYear()) {
    return start === end ? `${a.getUTCDate()} ${long} ${b.getUTCFullYear()}` : `${a.getUTCDate()}–${b.getUTCDate()} ${long} ${b.getUTCFullYear()}`
  }
  return `${a.getUTCDate()} ${MONTHS[a.getUTCMonth()]} – ${b.getUTCDate()} ${MONTHS[b.getUTCMonth()]} ${b.getUTCFullYear()}`
}

// Are the dates one unbroken run of days? Then "Mon 18 to Sat 23 Jan" says it all.
export const consecutive = (dates: string[]) => dates.every((d, i) => i === 0 || utc(d).getTime() - utc(dates[i - 1]).getTime() === 86400000)

/** "Mon 18 Jan to Sat 23 Jan" · "Mon 18 Jan, Wed 20 Jan, Fri 22 Jan" · "Dates to be announced" */
export function datesLabel(dates: string[]): string {
  if (!dates.length) return 'Dates to be announced'
  if (dates.length === 1) return dayLabel(dates[0])
  if (consecutive(dates) || dates.length > 4) return `${dayLabel(dates[0])} to ${dayLabel(dates[dates.length - 1])}`
  return dates.map(dayLabel).join(', ')
}

const clock = (t: string) => {
  const [h, m] = t.split(':').map(Number)
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')}${h < 12 ? 'am' : 'pm'}`
}
/** "9:00am – 11:00am", or "" when the time is not set. */
export const timeLabel = (c: HolidayCourse) => (c.start && c.end ? `${clock(c.start)} – ${clock(c.end)}` : '')

/** "6 sessions · 12 hours" */
export function lengthLabel(c: HolidayCourse): string {
  const parts: string[] = []
  if (c.sessions) parts.push(`${c.sessions} ${c.sessions === 1 ? 'session' : 'sessions'}`)
  if (c.hours) parts.push(`${c.hours} ${c.hours === 1 ? 'hour' : 'hours'}`)
  return parts.join(' · ')
}

/** Each day the course runs: ["Mon 18 Jan", "Tue 19 Jan", …]. */
export const dayLabels = (dates: string[]) => dates.map(dayLabel)

/** "$36 an hour", or "" when there is no fee, a free ($0) course, or the hours are not known. */
export function perHourLabel(c: HolidayCourse): string {
  if (!c.price || !c.hours) return ''
  const each = Math.round((c.price / c.hours) * 100) / 100
  return `$${each.toLocaleString('en-AU', { minimumFractionDigits: each % 1 ? 2 : 0, maximumFractionDigits: 2 })} an hour`
}

/** "$480", "FREE" for a $0 course, or "" when no fee is set. */
export const priceLabel = (c: HolidayCourse) => (c.price == null ? '' : c.price === 0 ? 'FREE'
  : `$${c.price.toLocaleString('en-AU', { maximumFractionDigits: 2 })}`)
