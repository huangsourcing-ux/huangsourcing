/**
 * Partnership engagement models and their starting prices.
 * This is the single place to change partnership pricing: the homepage,
 * partnership page, pricing page and structured data all read from here.
 */

import { getAbsoluteUrl } from '@/lib/site-url'

export type EngagementModelId = 'project' | 'prepaid-hours' | 'monthly'

export type EngagementModel = {
  id: EngagementModelId
  name: string
  price: string
  priceUnit: string
  /** Lowest published price in USD, used for structured data. */
  priceValue: string
  billingDuration?: 'P1M'
  summary: string
  includes: string[]
  bestFor: string
  highlight?: boolean
}

export const engagementModels: EngagementModel[] = [
  {
    id: 'project',
    name: 'Project-based',
    price: 'From $490',
    priceUnit: 'per project',
    priceValue: '490',
    summary:
      'One clearly scoped piece of work, with a fixed price and deliverables agreed in writing before we start.',
    includes: [
      'Supplier search and shortlist for one product',
      'One sample development or comparison round',
      'Follow-up of one purchase order through to shipment',
    ],
    bestFor: 'Getting started, or testing how we work together.',
  },
  {
    id: 'prepaid-hours',
    name: 'Prepaid support hours',
    price: '$790',
    priceUnit: 'for 10 hours',
    priceValue: '790',
    summary:
      'A bank of hours for China-side tasks as they come up, with no monthly commitment.',
    includes: [
      'Supplier calls, quotes and follow-ups in Chinese',
      'Sample checks and factory visits when needed',
      'Time logged in 15-minute steps and shared with you',
    ],
    bestFor: 'Studios and brands with irregular or smaller tasks.',
  },
  {
    id: 'monthly',
    name: 'Monthly partnership',
    price: 'From $990',
    priceUnit: 'per month',
    priceValue: '990',
    billingDuration: 'P1M',
    summary:
      'Ongoing management of your China side: suppliers, purchase orders, quality, stock and shipments.',
    includes: [
      'Up to 15 hours a month and up to 2 active suppliers',
      'Shared order and stock tracker, plus a weekly written update',
      'Reorder reminders based on your sales and lead times',
      'Priority replies on China working days',
      'Larger scope from $2,490/month: up to 35 hours and 5 active suppliers',
    ],
    bestFor: 'Studios and brands that order from China every month.',
    highlight: true,
  },
]

export const partnershipThirdPartyCostNote =
  'Inspector days, travel outside Shanghai, lab tests, samples, freight, duties and storage are quoted separately and only booked after your written approval.'

export const partnershipTermsNote =
  'Monthly partnerships run month to month after a first project. No long-term contract.'

export const engagementModelById = Object.fromEntries(
  engagementModels.map((model) => [model.id, model]),
) as Record<EngagementModelId, EngagementModel>

/**
 * Schema.org offers for the engagement models. "From" prices are published
 * as a minimum price so structured data matches the visible copy.
 */
export function makeEngagementModelOffers(path: string) {
  return engagementModels.map((model) => ({
    '@type': 'Offer',
    name: model.name,
    description: model.summary,
    url: getAbsoluteUrl(path),
    priceSpecification: {
      '@type': 'UnitPriceSpecification',
      ...(model.price.startsWith('From')
        ? { minPrice: model.priceValue }
        : { price: model.priceValue }),
      priceCurrency: 'USD',
      description: `${model.price} ${model.priceUnit}`,
      ...(model.billingDuration ? { billingDuration: model.billingDuration } : {}),
    },
  }))
}
