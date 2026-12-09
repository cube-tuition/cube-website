import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site'
import { courseData } from '@/lib/courses'
import { coursePath, fetchHolidayCourses } from '@/lib/holiday'

/**
 * Every indexable route. `lastModified` is deliberately omitted — a build-time
 * date would tell Google every page changed on every deploy, which is worse
 * than saying nothing.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Each holiday course switched on in the portal has its own page.
  const holiday = (await fetchHolidayCourses()).flatMap((p) => p.courses)
  const routes: Array<{ path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'] }> = [
    { path: '/',                 priority: 1.0, changeFrequency: 'monthly' },
    { path: '/timetable',        priority: 0.9, changeFrequency: 'weekly'  },
    { path: '/free-trial',       priority: 0.9, changeFrequency: 'monthly' },
    { path: '/free-trial-form',  priority: 0.6, changeFrequency: 'yearly'  },
    { path: '/contact',          priority: 0.8, changeFrequency: 'yearly'  },
    { path: '/faq',              priority: 0.7, changeFrequency: 'monthly' },

    ...Object.keys(courseData).map((yearId) => ({
      path: `/courses/${yearId}`,
      priority: 0.9,
      changeFrequency: 'monthly' as const,
    })),
    { path: '/courses/summer-holiday-intensive', priority: 0.8, changeFrequency: 'weekly' },
    ...holiday.map((c) => ({ path: coursePath(c), priority: 0.7, changeFrequency: 'weekly' as const })),

    { path: '/why-cube/small-classes',    priority: 0.6, changeFrequency: 'yearly' },
    { path: '/why-cube/resources',        priority: 0.6, changeFrequency: 'yearly' },
    { path: '/why-cube/progress-reports', priority: 0.6, changeFrequency: 'yearly' },
    { path: '/why-cube/exam-help',        priority: 0.6, changeFrequency: 'yearly' },

    { path: '/privacy-policy', priority: 0.2, changeFrequency: 'yearly' },
    { path: '/terms',          priority: 0.2, changeFrequency: 'yearly' },
  ]

  return routes.map(({ path, priority, changeFrequency }) => ({
    // '/' maps to the bare origin so it matches the canonical tag exactly.
    url: path === '/' ? SITE_URL : `${SITE_URL}${path}`,
    priority,
    changeFrequency,
  }))
}
