import type { Metadata } from 'next'

import { ChinaSourcingServicesPage } from '@/components/services/ChinaSourcingServicesPage'
import { JsonLd } from '@/components/seo/JsonLd'
import { makeEngagementModelOffers } from '@/lib/partnership-pricing'
import { servicePricingBySlug } from '@/lib/service-pricing'
import {
  chinaSourcingPartnerHref,
  chinaSourcingServicesHref,
} from '@/lib/site-links'
import { getAbsoluteUrl } from '@/lib/site-url'
import {
  makeServiceJsonLd,
  makeWebPageJsonLd,
} from '@/lib/structured-data'

const title = 'China Sourcing Services'
const description =
  'China-side services for studios and brands, grouped into sourcing and product development, quality and supplier operations, and logistics coordination. Work with us as an ongoing partner or book supplier verification, QC inspection, pre-shipment inspection, sample consolidation or Amazon FBA prep on its own.'

type ServiceOverviewJsonLdItem = {
  description: string
  href: string
  name: string
  offers?: unknown
  priceValue?: string
}

const serviceOverviewJsonLdItems: ServiceOverviewJsonLdItem[] = [
  {
    name: 'China Supply Chain Partnership',
    href: chinaSourcingPartnerHref,
    description:
      'Ongoing buyer-side supply chain partner in China for studios and brands: supplier search and management, purchase order follow-up, QC inspection, stock and reorder tracking, and shipping coordination, billed per project, as prepaid hours or monthly.',
    offers: makeEngagementModelOffers(`${chinaSourcingPartnerHref}#pricing`),
  },
  {
    name: 'Supplier Verification China',
    href: '/supplier-verification-china',
    description: servicePricingBySlug['supplier-verification-china'].quoteNote,
    priceValue: servicePricingBySlug['supplier-verification-china'].priceValue,
  },
  {
    name: 'Sample Consolidation China',
    href: '/sample-consolidation-china',
    description: servicePricingBySlug['sample-consolidation-china'].quoteNote,
    priceValue: servicePricingBySlug['sample-consolidation-china'].priceValue,
  },
  {
    name: 'QC Inspection China',
    href: '/qc-inspection-china',
    description: servicePricingBySlug['qc-inspection-china'].quoteNote,
    priceValue: servicePricingBySlug['qc-inspection-china'].priceValue,
  },
  {
    name: 'China Pre-Shipment Inspection',
    href: '/china-pre-shipment-inspection',
    description: servicePricingBySlug['china-pre-shipment-inspection'].quoteNote,
    priceValue: servicePricingBySlug['china-pre-shipment-inspection'].priceValue,
  },
  {
    name: 'Amazon FBA Prep China',
    href: '/amazon-fba-prep-china',
    description: servicePricingBySlug['amazon-fba-prep-china'].quoteNote,
  },
]

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: chinaSourcingServicesHref,
  },
  openGraph: {
    title,
    description,
    url: chinaSourcingServicesHref,
    siteName: 'Huang Sourcing',
    type: 'website',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Huang Sourcing China-side services for studios and brands',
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
  type: 'CollectionPage',
  name: title,
  description,
  path: chinaSourcingServicesHref,
  hasPart: serviceOverviewJsonLdItems.map((item) =>
    makeServiceJsonLd(
      {
        name: item.name,
        description: item.description,
        serviceType: item.name,
        url: item.href,
        offers:
          item.offers ??
          (item.priceValue
            ? {
                '@type': 'Offer',
                price: item.priceValue,
                priceCurrency: 'USD',
                url: getAbsoluteUrl(item.href),
              }
            : {
                '@type': 'Offer',
                priceSpecification: {
                  '@type': 'PriceSpecification',
                  priceCurrency: 'USD',
                  description: 'Custom quote',
                },
                url: getAbsoluteUrl(item.href),
              }),
      },
      { includeContext: false },
    ),
  ),
})

export default function ChinaSourcingServices() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <ChinaSourcingServicesPage />
    </>
  )
}
