import { ArrowRight, Check, Mail } from 'lucide-react'
import Link from 'next/link'

import { TrackedEmailLink } from '@/components/analytics/TrackedEmailLink'
import { ContactAgentButton } from '@/components/home/ContactAgentButton'
import {
  BuyerSidePrinciplesGrid,
  EngagementModelCards,
  ExampleScenariosGrid,
  InquiryNextSteps,
  PartnerAudienceCards,
  PartnerFitLists,
  PartnershipServiceGroups,
  PartnershipStepsList,
} from '@/components/partnership/PartnershipBlocks'
import { PartnershipInquiryForm } from '@/components/partnership/PartnershipInquiryForm'
import { Reveal } from '@/components/site/Reveal'
import { SiteBreadcrumbs } from '@/components/site/SiteBreadcrumbs'
import { SiteFooter } from '@/components/site/SiteFooter'
import { SiteHeader } from '@/components/site/SiteHeader'
import { Button } from '@/components/ui/button'
import { en } from '@/content/en'
import { partnershipFaqs, weeklyDeliverables } from '@/lib/partnership'
import {
  businessEmail,
  chinaSourcingInspectionPricingHref,
  chinaSourcingPartnerHref,
} from '@/lib/site-links'

function SectionIntro({
  eyebrow,
  title,
  body,
}: {
  eyebrow: string
  title: string
  body?: string
}) {
  return (
    <Reveal className="max-w-[720px]">
      <p className="hs-eyebrow">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[var(--hs-text)] sm:text-4xl">
        {title}
      </h2>
      {body ? <p className="mt-4 text-base leading-[1.65] text-[#374151]">{body}</p> : null}
    </Reveal>
  )
}

export function ChinaPartnershipPage() {
  return (
    <main className="hs-page min-h-screen overflow-x-clip antialiased">
      <SiteHeader activePage="partnership" topBanner={null} />
      <SiteBreadcrumbs
        currentPath={chinaSourcingPartnerHref}
        items={[{ label: 'China partnership' }]}
      />

      <section className="hs-hero">
        <div className="hs-container grid items-center gap-10 py-10 sm:py-14 lg:grid-cols-12 lg:py-16">
          <Reveal className="lg:col-span-7">
            <p className="hs-eyebrow">China supply chain partnership for studios & brands</p>
            <h1 className="mt-4 max-w-4xl text-balance text-4xl font-extrabold tracking-tight text-[var(--hs-text)] sm:text-5xl">
              A China-side supply chain partner that works like part of your team.
            </h1>
            <p className="hs-muted mt-5 max-w-3xl text-base leading-7 sm:text-lg sm:leading-8">
              For studios and brands that make physical products in China but have no
              one there. One consistent contact in Shanghai for suppliers, purchase
              orders, quality, stock and shipping, paid only by you.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button
                asChild
                className="h-12 rounded-md bg-[var(--hs-accent)] px-6 text-sm font-extrabold text-white shadow-[var(--hs-shadow-md)] transition-all hover:bg-[var(--hs-accent-strong)] active:scale-[0.98] sm:px-8"
                size="lg"
              >
                <a href="#discuss">
                  {en.Nav.cta}
                  <ArrowRight className="size-4" aria-hidden />
                </a>
              </Button>
              <Button
                asChild
                className="h-12 rounded-md border-[var(--hs-border)] bg-white/80 px-6 text-sm font-extrabold text-[var(--hs-text)] shadow-[var(--hs-shadow-sm)] transition-all hover:border-[var(--hs-accent)] hover:bg-white hover:text-[var(--hs-accent-strong)] active:scale-[0.98] sm:px-8"
                size="lg"
                variant="outline"
              >
                <a href="#pricing">See partnership pricing</a>
              </Button>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-5" delayMs={120}>
            <div className="hs-card bg-white p-6 shadow-[var(--hs-shadow-md)]">
              <p className="text-xs font-extrabold uppercase tracking-[0.06em] text-[var(--hs-muted-soft)]">
                On every active project
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[var(--hs-text)]">
                What you get each week
              </h2>
              <ul className="mt-5 grid gap-3">
                {weeklyDeliverables.map((item) => (
                  <li className="flex gap-3 text-sm font-semibold leading-6 text-[var(--hs-muted)]" key={item}>
                    <Check className="mt-1 size-4 shrink-0 text-[var(--hs-accent)]" aria-hidden />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-[var(--hs-border)] bg-white" id="who-its-for">
        <div className="hs-container hs-section">
          <SectionIntro
            body="The partnership is built for teams that design and sell products but cannot be at the factory themselves."
            eyebrow="Who it is for"
            title="Studios and brands without anyone in China."
          />
          <div className="mt-9 grid gap-6">
            <PartnerAudienceCards />
            <PartnerFitLists />
          </div>
        </div>
      </section>

      <section className="border-b border-[var(--hs-border)] bg-[var(--hs-bg)]" id="what-we-handle">
        <div className="hs-container hs-section">
          <SectionIntro
            body="Use all three areas as an ongoing partnership, or start with the one that hurts most today. Where a single service has a published price, it is shown."
            eyebrow="What we handle"
            title="Suppliers, orders, stock and shipping, under one contact."
          />
          <div className="mt-9">
            <PartnershipServiceGroups showPrices />
          </div>
        </div>
      </section>

      <section className="border-b border-[var(--hs-border)] bg-white" id="how-we-start">
        <div className="hs-container hs-section">
          <SectionIntro
            body="Trust is earned on real work. We start with one clearly scoped project, and you decide whether to continue."
            eyebrow="How we start"
            title="From first call to ongoing operations."
          />
          <div className="mt-9">
            <PartnershipStepsList />
          </div>
        </div>
      </section>

      <section className="scroll-mt-20 border-b border-[var(--hs-border)] bg-[var(--hs-bg-soft)]" id="pricing">
        <div className="hs-container hs-section">
          <SectionIntro
            body="Starting prices for each way of working. The exact scope and price are agreed in writing before any work starts."
            eyebrow="Pricing"
            title="Three ways to work together."
          />
          <div className="mt-9">
            <EngagementModelCards />
          </div>
          <Reveal className="mt-6">
            <Link
              className="inline-flex items-center gap-2 text-sm font-extrabold text-[var(--hs-accent)] transition-colors hover:text-[var(--hs-accent-strong)]"
              href={chinaSourcingInspectionPricingHref}
            >
              See single-service prices
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-[var(--hs-border)] bg-[#F8FAFC]" id="principles">
        <div className="hs-container hs-section grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="hs-eyebrow">Buyer-side by design</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[var(--hs-text)] sm:text-4xl">
              We work for you, not for the factory.
            </h2>
            <p className="mt-4 text-base leading-[1.65] text-[#374151]">
              Many sourcing agents are paid by the suppliers they recommend. We are
              not. That is what lets us push back on factories when your product,
              timeline or margin is at stake.
            </p>
          </Reveal>
          <div className="lg:col-span-7">
            <BuyerSidePrinciplesGrid />
          </div>
        </div>
      </section>

      <section className="border-b border-[var(--hs-border)] bg-[var(--hs-bg)]" id="examples">
        <div className="hs-container hs-section">
          <SectionIntro eyebrow="Examples" title="What a partnership can look like." />
          <div className="mt-9">
            <ExampleScenariosGrid />
          </div>
        </div>
      </section>

      <section className="border-b border-[var(--hs-border)] bg-white" id="faq">
        <div className="hs-container hs-section max-w-4xl">
          <Reveal>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--hs-text)]">
              Questions studios and brands ask first.
            </h2>
          </Reveal>
          <div className="mt-6 grid gap-3">
            {partnershipFaqs.map((faq, index) => (
              <Reveal
                as="article"
                className="hs-card bg-[var(--hs-bg-soft)] p-5"
                key={faq.question}
                staggerIndex={index}
              >
                <h3 className="text-base font-extrabold text-[var(--hs-text)]">{faq.question}</h3>
                <p className="hs-muted mt-2 text-sm leading-6">{faq.answer}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="scroll-mt-20 bg-[var(--hs-bg)]" id="discuss">
        <div className="hs-container hs-section grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="hs-eyebrow">Discuss a partnership</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[var(--hs-text)] sm:text-4xl">
              Tell us what you’re making.
            </h2>
            <p className="mt-4 text-base leading-[1.65] text-[#374151]">
              It takes about two minutes. No commitment, and no sales sequence.
            </p>
            <h3 className="mt-8 text-sm font-extrabold uppercase tracking-[0.06em] text-[var(--hs-muted-soft)]">
              What happens next
            </h3>
            <div className="mt-4">
              <InquiryNextSteps />
            </div>
            <div className="mt-8 rounded-lg border border-[var(--hs-border)] bg-white p-5 shadow-[var(--hs-shadow-sm)]">
              <p className="text-sm font-extrabold text-[var(--hs-text)]">Prefer to talk directly?</p>
              <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                <ContactAgentButton
                  analyticsLabel="Partnership page WhatsApp"
                  analyticsLocation="partnership_page_discuss"
                  className="h-11 rounded-md bg-[#1f7a4d] px-4 text-sm font-extrabold text-white hover:bg-[#17643e]"
                  variant="default"
                >
                  WhatsApp
                </ContactAgentButton>
                <Button
                  asChild
                  className="h-11 rounded-md border-[var(--hs-border)] bg-white px-4 text-sm font-extrabold text-[var(--hs-text)] hover:border-[var(--hs-accent)] hover:text-[var(--hs-accent-strong)]"
                  variant="outline"
                >
                  <TrackedEmailLink
                    className="inline-flex items-center justify-center gap-2"
                    ctaLocation="partnership_page_discuss"
                    email={businessEmail}
                  >
                    <Mail className="size-4 shrink-0" aria-hidden />
                    {businessEmail}
                  </TrackedEmailLink>
                </Button>
              </div>
            </div>
          </Reveal>
          <Reveal className="hs-card bg-white p-5 shadow-[var(--hs-shadow-md)] sm:p-7 lg:col-span-7" delayMs={100}>
            <h3 className="text-xl font-extrabold text-[var(--hs-text)]">Partnership inquiry</h3>
            <p className="hs-muted mt-1 text-sm leading-6">
              Fields marked optional can be left blank.
            </p>
            <PartnershipInquiryForm className="mt-6" formLocation="partnership_page" />
          </Reveal>
        </div>
      </section>

      <SiteFooter />
    </main>
  )
}
