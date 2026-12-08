import type { Metadata } from 'next'

import { ChinaPartnershipPage } from '@/components/partnership/ChinaPartnershipPage'
import { JsonLd } from '@/components/seo/JsonLd'
import { partnershipFaqs } from '@/lib/partnership'
import {
  engagementModelById,
  makeEngagementModelOffers,
} from '@/lib/partnership-pricing'
import { chinaSourcingPartnerHref } from '@/lib/site-links'
import {
  makeFaqPageJsonLd,
  makeServiceJsonLd,
  makeWebPageJsonLd,
} from '@/lib/structured-data'

const title = 'China Supply Chain Partner for Studios & Brands'
const description = `A buyer-side supply chain partner in China for studios and brands: sourcing, supplier management, purchase orders, QC, stock and reorder tracking, and shipping coordination from Shanghai. Projects from $${engagementModelById.project.priceValue}, monthly partnership from $${engagementModelById.monthly.priceValue}.`

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: chinaSourcingPartnerHref,
  },
  openGraph: {
    title,
    description,
    url: chinaSourcingPartnerHref,
    siteName: 'Huang Sourcing',
    type: 'website',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Huang Sourcing, China supply chain partner for studios and brands',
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

const jsonLd = [
  makeWebPageJsonLd({
    name: title,
    description,
    path: chinaSourcingPartnerHref,
    mainEntity: makeServiceJsonLd(
      {
        name: 'China supply chain partnership',
        description,
        serviceType: 'China supply chain management: sourcing, purchase orders, quality control, stock and logistics coordination',
        url: chinaSourcingPartnerHref,
        offers: makeEngagementModelOffers(`${chinaSourcingPartnerHref}#pricing`),
      },
      { includeContext: false },
    ),
  }),
  makeFaqPageJsonLd(partnershipFaqs),
]

export default function ChinaSourcingPartner() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <ChinaPartnershipPage />
    </>
  )
}
