import type { Metadata } from 'next'

import { ContactPage } from '@/components/contact/ContactPage'
import { JsonLd } from '@/components/seo/JsonLd'
import { contactHref } from '@/lib/site-links'
import { makeWebPageJsonLd } from '@/lib/structured-data'

const title = 'Contact & Partnership Inquiry'
const description =
  'Tell Huang Sourcing what you are making. Send a partnership inquiry for China-side sourcing, samples, production follow-up, QC and shipping coordination, or book a single check.'

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: contactHref,
  },
  openGraph: {
    title,
    description,
    url: contactHref,
    siteName: 'Huang Sourcing',
    type: 'website',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Contact Huang Sourcing, China supply chain partner for studios and brands',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/og-image.png'],
  },
}

const jsonLd = makeWebPageJsonLd({
  type: 'ContactPage',
  name: title,
  description,
  path: contactHref,
})

export default function ContactRoutePage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <ContactPage />
    </>
  )
}
