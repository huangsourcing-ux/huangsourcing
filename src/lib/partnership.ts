import type { LucideIcon } from 'lucide-react'
import {
  ClipboardCheck,
  Palette,
  PenTool,
  Search,
  Store,
  Truck,
} from 'lucide-react'

import { servicePricingBySlug } from '@/lib/service-pricing'
import {
  forwarderPickupChinaRisksArticleHref,
  preShipmentBeforePickupArticleHref,
} from '@/lib/site-links'

export type PartnershipServiceItem = {
  title: string
  description: string
  href?: string
  startingPoint?: string
}

export type PartnershipServiceGroup = {
  id: 'sourcing' | 'quality' | 'logistics'
  title: string
  summary: string
  Icon: LucideIcon
  items: PartnershipServiceItem[]
}

export const partnershipServiceGroups: PartnershipServiceGroup[] = [
  {
    id: 'sourcing',
    title: 'Sourcing & Product Development',
    summary:
      'From a sketch, sample or tech pack to the right factory and an approved sample.',
    Icon: Search,
    items: [
      {
        title: 'Supplier search & shortlisting',
        description:
          'Find factories that fit your product, quality level, MOQ and budget, with a short note on why each one made the list.',
      },
      {
        title: 'Supplier verification',
        description:
          'Check who you are really dealing with before you commit: company details, factory or trader signals and quote terms.',
        href: '/supplier-verification-china',
        startingPoint: servicePricingBySlug['supplier-verification-china'].startingPoint,
      },
      {
        title: 'Sample development',
        description:
          'Brief factories in Chinese, follow each sample round and compare the results side by side.',
        href: '/compare-china-supplier-samples',
      },
      {
        title: 'Quotes, MOQs & lead times',
        description:
          'Compare quotes like for like and agree the terms that matter for a first order.',
      },
    ],
  },
  {
    id: 'quality',
    title: 'Orders, Quality & Suppliers',
    summary:
      'Keep every purchase order on track, catch problems while goods are still at the factory, and keep suppliers accountable.',
    Icon: ClipboardCheck,
    items: [
      {
        title: 'Purchase orders & production',
        description:
          'Track each order against quantities, payment dates and the ship date, check real progress at the factory and flag delays early.',
      },
      {
        title: 'QC inspection',
        description:
          'In-line or final checks of product, packaging, labels and cartons, with photo evidence.',
        href: '/qc-inspection-china',
        startingPoint: servicePricingBySlug['qc-inspection-china'].startingPoint,
      },
      {
        title: 'Pre-shipment inspection',
        description:
          'Confirm quantities, cartons and shipping marks before the balance payment or pickup.',
        href: '/china-pre-shipment-inspection',
        startingPoint: servicePricingBySlug['china-pre-shipment-inspection'].startingPoint,
      },
      {
        title: 'Supplier reviews',
        description:
          'Regular reviews of price, lead time, quality and communication, so you know which suppliers to keep, push or replace.',
      },
      {
        title: 'Issue handling',
        description:
          'When something is wrong, document it, agree the fix with the factory and check the rework.',
      },
    ],
  },
  {
    id: 'logistics',
    title: 'Stock, Shipping & Logistics',
    summary:
      'Know what stock is where, reorder on time and get finished goods handed over correctly.',
    Icon: Truck,
    items: [
      {
        title: 'Stock & reorder tracking',
        description:
          'Track finished stock held at your factory or forwarder and, from the sales numbers you share, flag when it is time to reorder. We do not run a warehouse.',
      },
      {
        title: 'Shipment readiness',
        description:
          'Check cartons, counts, labels and shipping marks against your shipping plan.',
        href: preShipmentBeforePickupArticleHref,
      },
      {
        title: 'Forwarder handoff',
        description:
          'Coordinate pickup timing and paperwork between the factory and your forwarder.',
        href: forwarderPickupChinaRisksArticleHref,
      },
      {
        title: 'Amazon FBA prep',
        description:
          'FNSKU, carton labels and SKU separation checked before goods leave China.',
        href: '/amazon-fba-prep-china',
        startingPoint: servicePricingBySlug['amazon-fba-prep-china'].startingPoint,
      },
      {
        title: 'Sample shipping',
        description:
          'Collect samples from several suppliers and send them to you in one parcel.',
        href: '/sample-consolidation-china',
        startingPoint: servicePricingBySlug['sample-consolidation-china'].startingPoint,
      },
    ],
  },
]

export type PartnerAudience = {
  title: string
  body: string
  Icon: LucideIcon
}

export const partnerAudiences: PartnerAudience[] = [
  {
    title: 'Independent brands',
    body: 'DTC, Shopify and Amazon brands reordering from one to five suppliers in China, with no one on the ground.',
    Icon: Store,
  },
  {
    title: 'Design & product studios',
    body: 'Studios turning designs into manufactured products, for their own label or for clients, from first sample to first production run.',
    Icon: PenTool,
  },
  {
    title: 'Creative & merch studios',
    body: 'Studios and IP owners making branded goods, packaging and limited runs that have to match the artwork.',
    Icon: Palette,
  },
]

export const goodFitSignals = [
  'You sell, or are about to launch, a physical product',
  'You reorder from China regularly, or plan to',
  'You need someone who can talk to factories in Chinese and visit when it matters',
  'You want one contact for orders, stock and suppliers, not a new agent for every order',
]

export const notAFitSignals = [
  'One-off purchases of a few units',
  'Medical devices, drugs, supplements or other specialist-regulated products',
  'Choosing suppliers on lowest price alone',
  'Work where we would be acting for the factory instead of for you',
]

export type PartnershipStep = {
  title: string
  body: string
}

export const partnershipSteps: PartnershipStep[] = [
  {
    title: 'Intro by email',
    body: 'Tell us about your product, suppliers and timeline by email. Free, with no obligation.',
  },
  {
    title: 'First project',
    body: 'We agree one fixed-scope project, such as a supplier shortlist, a sample round or one purchase order followed through to shipment, with a clear price and deliverables.',
  },
  {
    title: 'Weekly updates',
    body: 'You get written updates with photos, a shared order and stock tracker and a short list of decisions that need you.',
  },
  {
    title: 'Ongoing operations',
    body: 'If it works, we keep running your China side month to month (orders, suppliers, stock and shipments) on prepaid hours or a monthly partnership.',
  },
]

export const weeklyDeliverables = [
  'A shared tracker for purchase orders, stock and suppliers',
  'A weekly written update in plain English',
  'Photos and videos from factories and inspections',
  'Reorder reminders based on your stock and lead times',
  'A short list of decisions that need your approval',
  'Issue reports with options, costs and a recommendation',
]

export type BuyerSidePrinciple = {
  title: string
  body: string
}

export const buyerSidePrinciples: BuyerSidePrinciple[] = [
  {
    title: 'Paid only by you',
    body: 'No supplier commissions, referral fees or markups on your goods.',
  },
  {
    title: 'You stay in control',
    body: 'You contract and pay factories directly. Supplier contacts, files and reports stay yours.',
  },
  {
    title: 'Evidence before decisions',
    body: 'Photos, videos and written notes before you approve samples, payments or shipments.',
  },
  {
    title: 'Clear limits',
    body: 'We do not promise zero risk, replace lab testing or guarantee compliance, and we say so up front.',
  },
]

export type ExampleScenario = {
  label: string
  situation: string
  steps: string[]
  model: string
}

export const exampleScenarios: ExampleScenario[] = [
  {
    label: 'Design studio · Homeware launch',
    situation:
      'A studio launching a ceramic tableware line, with designs ready but no factory yet.',
    steps: [
      'Shortlist four factories',
      'Collect and compare samples side by side',
      'Agree MOQ and lead time for the first run',
      'Final inspection before pickup',
    ],
    model: 'Project-based, then prepaid hours',
  },
  {
    label: 'DTC brand · Bags & accessories',
    situation:
      'A brand reordering every month from three suppliers, with no one checking in between orders.',
    steps: [
      'One shared tracker for every purchase order',
      'Stock checked against sales, with reorder dates flagged',
      'Production check at around 30% complete',
      'FNSKU and carton labels checked before pickup',
    ],
    model: 'Monthly partnership',
  },
  {
    label: 'Merch studio · Limited run',
    situation:
      'A studio producing a limited-edition run where print colours and packaging must match the artwork.',
    steps: [
      'Print and colour proofs photographed in daylight',
      'Packaging and insert check',
      'Carton count and shipping marks verified',
      'Release only after your sign-off',
    ],
    model: 'Project-based',
  },
]

export type PartnershipFaq = {
  question: string
  answer: string
}

export const partnershipFaqs: PartnershipFaq[] = [
  {
    question: 'Do we need to sign a long-term contract?',
    answer:
      'No. We start with one fixed-scope project. If it works for both sides, monthly support runs month to month.',
  },
  {
    question: 'Can you work with factories we already use?',
    answer:
      'Yes. We can take over day-to-day follow-up with your current suppliers, find additional ones, or both. You keep the direct relationship and the contracts.',
  },
  {
    question: 'Do you hold stock or run a warehouse?',
    answer:
      'No. Finished goods stay with your factory or your forwarder. We keep the stock numbers up to date with them, arrange a count when needed, and tell you when it is time to reorder.',
  },
  {
    question: 'Do you handle payments to factories?',
    answer:
      'No. You pay your factories directly. We never take a commission or add a markup to your goods: you only pay Huang Sourcing for our own work and any third-party costs you have approved.',
  },
  {
    question: 'Who will we actually work with?',
    answer:
      'You work directly with Agent Huang, the founder, based in Shanghai. If a job needs someone on site in another city, we tell you who will go and what it costs before anything is booked.',
  },
  {
    question: 'Which products are not a good fit?',
    answer:
      'We do not take on medical devices, drugs, supplements or other products that need specialist regulatory work. If your product needs a specialist, we will tell you in our first reply.',
  },
  {
    question: 'How do updates and time zones work?',
    answer:
      'Everything is in writing by email, in English, with photos and a shared tracker, so your team can read updates and reply on its own schedule. China is on UTC+8, and replies usually arrive within one business day.',
  },
]

export const inquiryNextSteps = [
  'Agent Huang replies by email within one business day, usually with a few questions.',
  'Over email, we go through your product, suppliers, timeline and what is not working today.',
  'If there is a fit, you get a short written proposal for a first project, with scope, deliverables and price.',
]
