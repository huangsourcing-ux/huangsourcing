import { ArrowRight, Building2, Mail, MessageCircle } from 'lucide-react'
import Link from 'next/link'

import { TrackedEmailLink } from '@/components/analytics/TrackedEmailLink'
import { ContactAgentButton } from '@/components/home/ContactAgentButton'
import { InquiryNextSteps } from '@/components/partnership/PartnershipBlocks'
import { PartnershipInquiryForm } from '@/components/partnership/PartnershipInquiryForm'
import { SiteBreadcrumbs } from '@/components/site/SiteBreadcrumbs'
import { SiteFooter } from '@/components/site/SiteFooter'
import { SiteHeader } from '@/components/site/SiteHeader'
import { SocialLinks } from '@/components/site/SocialLinks'
import { Button } from '@/components/ui/button'
import {
  companyDetails,
  companyDetailsLines,
} from '@/lib/company-details'
import {
  chinaSourcingServicesHref,
  contactHref,
} from '@/lib/site-links'

const singleCheckCards = [
  {
    title: 'Before you pay a deposit',
    body: 'Send the supplier link, company name, quote, payment terms and what worries you.',
    href: '/supplier-verification-china',
    linkLabel: 'Supplier verification',
  },
  {
    title: 'Before balance payment or pickup',
    body: 'Send the product, quantities, packing list, pickup window and factory address.',
    href: '/qc-inspection-china',
    linkLabel: 'QC and pre-shipment inspection',
  },
  {
    title: 'Before an FBA shipment',
    body: 'Send SKU details, label files, carton marks, the shipment plan and your deadline.',
    href: '/amazon-fba-prep-china',
    linkLabel: 'Amazon FBA prep',
  },
]

function ContactPage() {
  return (
    <main className="hs-page min-h-screen overflow-x-clip antialiased">
      <SiteHeader activePage="contact" topBanner={null} />
      <SiteBreadcrumbs currentPath={contactHref} items={[{ label: 'Contact' }]} />

      <section className="hs-hero">
        <div className="hs-container grid items-start gap-8 py-10 sm:py-14 lg:grid-cols-12 lg:py-16">
          <div className="min-w-0 lg:col-span-7">
            <p className="hs-eyebrow">Discuss a partnership</p>
            <h1 className="mt-4 max-w-4xl text-balance text-4xl font-extrabold tracking-tight text-[var(--hs-text)] sm:text-5xl">
              Tell us what you’re making.
            </h1>
            <p className="hs-muted mt-5 max-w-3xl text-base leading-7 sm:text-lg sm:leading-8">
              Share your product, suppliers and timeline. Agent Huang replies
              personally within one business day, usually with a few questions or a
              time for a short call.
            </p>

            <div
              className="hs-card mt-8 scroll-mt-24 bg-white p-5 shadow-[var(--hs-shadow-md)] sm:p-7"
              id="partnership-inquiry"
            >
              <h2 className="text-xl font-extrabold text-[var(--hs-text)]">Partnership inquiry</h2>
              <p className="hs-muted mt-1 text-sm leading-6">
                Takes about two minutes. Fields marked optional can be left blank.
              </p>
              <PartnershipInquiryForm className="mt-6" formLocation="contact_page" />
            </div>
          </div>

          <aside className="grid min-w-0 gap-5 lg:col-span-5">
            <div className="hs-card bg-white p-6 shadow-[var(--hs-shadow-sm)]">
              <h2 className="text-lg font-extrabold text-[var(--hs-text)]">What happens next</h2>
              <div className="mt-4">
                <InquiryNextSteps />
              </div>
            </div>

            <div className="hs-card bg-white p-6 shadow-[var(--hs-shadow-sm)]">
              <h2 className="text-lg font-extrabold text-[var(--hs-text)]">Prefer to talk directly?</h2>
              <div className="mt-4 flex flex-col gap-2 sm:flex-row lg:flex-col xl:flex-row">
                <ContactAgentButton
                  analyticsLabel="Contact page WhatsApp"
                  analyticsLocation="contact_page_aside"
                  className="h-11 rounded-md bg-[#1f7a4d] px-4 text-sm font-extrabold text-white hover:bg-[#17643e]"
                  variant="default"
                >
                  WhatsApp Agent Huang
                </ContactAgentButton>
                <Button
                  asChild
                  className="h-11 rounded-md border-[var(--hs-border)] bg-white px-4 text-sm font-extrabold text-[var(--hs-text)] hover:border-[var(--hs-accent)] hover:text-[var(--hs-accent-strong)]"
                  variant="outline"
                >
                  <TrackedEmailLink
                    className="inline-flex items-center justify-center gap-2"
                    ctaLocation="contact_page_aside"
                    email={companyDetails.email}
                  >
                    <Mail className="size-4 shrink-0" aria-hidden />
                    Email
                  </TrackedEmailLink>
                </Button>
              </div>
              <div className="mt-5 border-t border-[var(--hs-border)] pt-4">
                <p className="text-xs font-extrabold uppercase text-[var(--hs-muted-soft)]">
                  Other channels
                </p>
                <SocialLinks className="mt-3" showSupportingLabel />
              </div>
            </div>

            <div className="hs-card bg-white p-6 shadow-[var(--hs-shadow-sm)]">
              <div className="flex size-10 items-center justify-center rounded-md bg-[var(--hs-accent-soft)] text-[var(--hs-accent)]">
                <Building2 className="size-5" aria-hidden />
              </div>
              <h2 className="mt-4 text-lg font-extrabold text-[var(--hs-text)]">Company details</h2>
              <div className="mt-3 grid gap-2 text-sm font-semibold leading-6 text-[var(--hs-muted)]">
                {companyDetailsLines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
                <p>
                  Email:{' '}
                  <TrackedEmailLink
                    className="font-extrabold text-[var(--hs-accent-strong)] underline-offset-4 hover:underline"
                    ctaLocation="contact_page_company_details"
                    email={companyDetails.email}
                  >
                    {companyDetails.email}
                  </TrackedEmailLink>
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="border-b border-[var(--hs-border)] bg-white">
        <div className="hs-container hs-section">
          <div className="max-w-3xl">
            <p className="hs-eyebrow">Only need a single check?</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[var(--hs-text)]">
              Book one service without a partnership.
            </h2>
            <p className="hs-muted mt-3 text-base leading-7">
              Use the form above or WhatsApp, and include the details below so the
              check can be scoped quickly.
            </p>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {singleCheckCards.map((card) => (
              <article className="hs-card flex flex-col bg-[var(--hs-bg-soft)] p-5" key={card.title}>
                <MessageCircle className="size-5 text-[var(--hs-accent)]" aria-hidden />
                <h3 className="mt-4 text-lg font-extrabold text-[var(--hs-text)]">{card.title}</h3>
                <p className="hs-muted mt-2 text-sm font-medium leading-6">{card.body}</p>
                <Link
                  className="mt-auto inline-flex items-center gap-2 pt-4 text-sm font-extrabold text-[var(--hs-accent)] transition-colors hover:text-[var(--hs-accent-strong)]"
                  href={card.href}
                >
                  {card.linkLabel}
                  <ArrowRight className="size-4" aria-hidden />
                </Link>
              </article>
            ))}
          </div>
          <p className="mt-8 text-center">
            <Link
              className="text-sm font-extrabold text-[var(--hs-accent)] underline-offset-4 hover:underline"
              href={chinaSourcingServicesHref}
            >
              View all China sourcing services
            </Link>
          </p>
        </div>
      </section>

      <SiteFooter />
    </main>
  )
}

export { ContactPage }
