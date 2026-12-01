import type { Metadata } from 'next'
import { business, fullAddress } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Contact — Tutoring in Chatswood',
  description:
    `Get in touch with CUBE Tuition in Chatswood. Phone ${business.phone}, email ${business.email}, or visit ${fullAddress}.`,
  alternates: { canonical: '/contact' },
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children
}
