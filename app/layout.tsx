import type { Metadata } from 'next'
import { Inter, Outfit } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import VisitBeacon from '@/components/VisitBeacon'
import JsonLd from '@/components/JsonLd'
import { SITE_URL, business } from '@/lib/site'
import { organizationSchema } from '@/lib/structured-data'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit' })

const DESCRIPTION =
  'Small-group Maths, English and Science tutoring for Years 5–12 in Chatswood. Classes capped at 7, custom workbooks, progress tracking and free exam help drop-ins included.'

export const metadata: Metadata = {
  // Lets every page below declare its canonical and social URLs as a path.
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Maths & English Tutoring in Chatswood | CUBE Tuition',
    template: '%s | CUBE Tuition',
  },
  description: DESCRIPTION,
  applicationName: business.name,
  alternates: { canonical: '/' },
  // No title/description here on purpose: Next falls back to each page's own
  // title and description, so a shared link to a year page shows that page.
  openGraph: {
    type: 'website',
    siteName: business.name,
    locale: 'en_AU',
    url: '/',
    images: [
      {
        url: '/og-cube-tuition.png',
        width: 1200,
        height: 630,
        alt: 'CUBE Tuition — small-group Maths, English and Science tutoring for Years 5–12 in Chatswood.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-cube-tuition.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AU">
      <body className="bg-white text-cube-navy">
        <JsonLd data={organizationSchema} />
        <VisitBeacon />
        <Navbar />
        <div className="min-h-screen">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  )
}
