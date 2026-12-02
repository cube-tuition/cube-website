/**
 * Single source of truth for the public site's identity.
 *
 * The visible footer/contact details, the LocalBusiness structured data and the
 * sitemap all read from here, so Google always sees the same name, address and
 * phone number that a visitor sees. Keeping them identical is what lets Google
 * tie the website to the Google Business Profile.
 */

/** Canonical origin. The apex redirects to www, so www is the indexed host. */
export const SITE_URL = 'https://www.cubetuition.com.au'

export const business = {
  name: 'CUBE Tuition',
  email: 'admin@cubetuition.com.au',
  /** Display form — exactly as it should appear in every directory listing. */
  phone: '0495 044 639',
  /** Dialable form for tel: links and structured data. */
  phoneE164: '+61495044639',
  street: 'Suite 602, 2 Help Street',
  suburb: 'Chatswood',
  state: 'NSW',
  postcode: '2067',
  countryCode: 'AU',
} as const

/** "Suite 602, 2 Help Street, Chatswood NSW 2067" */
export const fullAddress =
  `${business.street}, ${business.suburb} ${business.state} ${business.postcode}`

/** Mirrors the hours shown in LocationSection and on the contact page. */
export const openingHours = [
  {
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '16:00',
    closes: '20:00',
  },
  { days: ['Saturday'], opens: '10:00', closes: '17:00' },
] as const
