import { SITE_URL, business, openingHours } from '@/lib/site'

/** Stable node id so other schema blocks can point back at the business. */
export const ORGANIZATION_ID = `${SITE_URL}/#organization`

/**
 * The business itself. Emitted site-wide from the root layout.
 *
 * This is what lets Google connect cubetuition.com.au to the Google Business
 * Profile, so the name, address, phone and hours here must stay identical to
 * the ones rendered on the page — both read from lib/site.ts.
 */
export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': ['EducationalOrganization', 'LocalBusiness'],
  '@id': ORGANIZATION_ID,
  name: business.name,
  url: SITE_URL,
  logo: `${SITE_URL}/Logo.svg`,
  image: `${SITE_URL}/og-cube-tuition.png`,
  description:
    'Small-group Maths, English and Science tutoring for Years 5–12 in Chatswood, Sydney. Classes are capped at 7 students and include custom workbooks, weekly quizzes, term exams and progress tracking.',
  telephone: business.phoneE164,
  email: business.email,
  priceRange: '$$',
  address: {
    '@type': 'PostalAddress',
    streetAddress: business.street,
    addressLocality: business.suburb,
    addressRegion: business.state,
    postalCode: business.postcode,
    addressCountry: business.countryCode,
  },
  hasMap: `https://www.google.com/maps?q=${encodeURIComponent(
    `${business.street}, ${business.suburb} ${business.state} ${business.postcode}`,
  )}`,
  openingHoursSpecification: openingHours.map(({ days, opens, closes }) => ({
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: [...days],
    opens,
    closes,
  })),
  areaServed: [
    'Chatswood',
    'Willoughby',
    'Artarmon',
    'Lane Cove',
    'Roseville',
    'North Sydney',
  ].map((name) => ({ '@type': 'Place', name })),
}
