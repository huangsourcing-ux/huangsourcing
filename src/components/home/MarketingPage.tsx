import {
  ArrowRight,
  Building2,
  Check,
  ClipboardCheck,
  FileDown,
  Handshake,
  MapPin,
} from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

import { SampleReportDownloadLink } from '@/components/analytics/SampleReportDownloadLink'
import { ContactAgentButton } from '@/components/home/ContactAgentButton'
import { HomeHeroCtas } from '@/components/home/HomeHeroCtas'
import {
  BuyerSidePrinciplesGrid,
  EngagementModelCards,
  ExampleScenariosGrid,
  ExampleWeeklyUpdateCard,
  PartnerAudienceCards,
  PartnershipServiceGroups,
  PartnershipStepsList,
} from '@/components/partnership/PartnershipBlocks'
import { JsonLd } from '@/components/seo/JsonLd'
import { Reveal } from '@/components/site/Reveal'
import { SiteFooter } from '@/components/site/SiteFooter'
import { SiteHeader } from '@/components/site/SiteHeader'
import { Button } from '@/components/ui/button'
import { en } from '@/content/en'
import { companyDetails } from '@/lib/company-details'
import { engagementModelById } from '@/lib/partnership-pricing'
import { servicePricingBySlug } from '@/lib/service-pricing'
import {
  chinaSourcingInspectionPricingHref,
  chinaSourcingPartnerHref,
  chinaSourcingServicesHref,
  contactHref,
  reportHref,
  sampleReportPageHref,
} from '@/lib/site-links'
import { makeHomeJsonLd } from '@/lib/structured-data'

const heroImage = '/images/hero-inspection.webp'
const agentImage = '/images/agent-huang-onsite.webp'
const reportImage = '/images/report-evidence.webp'

const firstProjectPrice = engagementModelById.project.price

const heroStats = [
  { value: '10+ yrs', label: 'China supply-chain experience' },
  { value: 'Weekly', label: 'Written updates on orders and stock' },
  { value: '0%', label: 'Supplier commissions. Paid only by you.' },
]

const singleServicePrices = [
  `Supplier verification ${servicePricingBySlug['supplier-verification-china'].startingPoint.toLowerCase()}`,
  `QC inspection ${servicePricingBySlug['qc-inspection-china'].startingPoint.toLowerCase()}`,
  `Sample consolidation ${servicePricingBySlug['sample-consolidation-china'].startingPoint.toLowerCase()}`,
]

const leadFacts = [
  'Based in Shanghai, on site at factories when it matters',
  'Works in English and Chinese, in writing by email',
  'The same contact from first sample to every reorder',
  'Paid only by you, never by suppliers',
]

const companyFacts = [
  {
    Icon: Building2,
    text: `${companyDetails.displayName}, registered in England and Wales (Company No. ${companyDetails.companyNumber})`,
  },
  {
    Icon: MapPin,
    text: 'Based in Shanghai, working in English and Chinese',
  },
  {
    Icon: Handshake,
    text: 'You contract and pay your factories directly',
  },
]

export function MarketingPage() {
  const homeJsonLd = makeHomeJsonLd()

  return (
    <main className="hs-page min-h-screen overflow-x-clip antialiased">
      <SiteHeader
        activePage="home"
        topBanner="Based in Shanghai · China supply chain partner for studios and brands · Free first consultation by email"
      />
      <JsonLd data={homeJsonLd} />

      <section className="relative overflow-hidden border-b border-[var(--hs-border)] bg-[radial-gradient(circle_at_76%_18%,rgba(200,61,50,0.07),transparent_25rem),radial-gradient(circle_at_16%_4%,rgba(17,24,39,0.08),transparent_20rem),linear-gradient(180deg,#fffdf9_0%,#f4f0e8_100%)]">
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-[linear-gradient(180deg,transparent,rgba(247,245,241,0.82))]"
          aria-hidden
        />
        <div className="hs-container relative grid items-center gap-12 py-12 sm:py-16 lg:grid-cols-12 lg:py-20">
          <Reveal className="min-w-0 lg:col-span-6">
            <p className="max-w-full break-words text-xs font-extrabold uppercase leading-5 tracking-[0.08em] text-[var(--hs-blue-gray)]">
              For studios and brands making products in China
            </p>
            <h1 className="mt-3 max-w-[22rem] break-words text-balance text-[2.15rem] font-extrabold leading-[1.08] tracking-tight text-[var(--hs-text)] sm:max-w-full sm:text-5xl lg:text-[3.45rem]">
              Your supply chain partner in China.
            </h1>
            <p className="mt-6 max-w-[640px] break-words text-[15px] leading-[1.65] text-[#374151] sm:text-lg">
              From finding the right factories to every reorder: we manage your
              suppliers, purchase orders, stock and shipments from Shanghai, and report
              to you every week. Your team stays focused on design and sales.
            </p>
            <div className="mt-8">
              <HomeHeroCtas
                primary={{ href: contactHref, label: en.Nav.cta }}
                secondary={{ href: chinaSourcingServicesHref, label: 'Explore Our Services' }}
              />
            </div>
            <p className="mt-4 text-sm font-semibold leading-6 text-[var(--hs-muted)]">
              Replies within one business day · First project {firstProjectPrice.toLowerCase()} · No long-term contract
            </p>
            <div className="mt-8 grid max-w-2xl grid-cols-1 gap-3 border-y border-[var(--hs-border)] py-5 sm:grid-cols-3">
              {heroStats.map((stat) => (
                <div className="rounded-md bg-white/60 p-3 ring-1 ring-black/[0.04]" key={stat.value}>
                  <p className="text-2xl font-extrabold text-[var(--hs-text)]">{stat.value}</p>
                  <p className="mt-1 text-[13px] font-semibold leading-5 text-[#4B5563]">{stat.label}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal className="lg:col-span-6" delayMs={120}>
            <div className="relative mx-auto max-w-[34rem] lg:ml-auto">
              <figure className="relative overflow-hidden rounded-lg border border-[var(--hs-border)] bg-slate-100 shadow-[var(--hs-shadow-md)]">
                <div className="relative aspect-[16/10] lg:aspect-[2/1]">
                  <Image
                    alt="Agent Huang checking products and shipment labels in a warehouse in China"
                    className="object-cover object-[58%_center]"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 34rem"
                    src={heroImage}
                  />
                </div>
                <figcaption className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-extrabold text-[var(--hs-text)] shadow-[var(--hs-shadow-sm)] backdrop-blur">
                  Agent Huang · on site in China
                </figcaption>
              </figure>
              <div className="relative -mt-10 px-3 sm:-mt-16 sm:ml-10 sm:px-0 lg:-mt-[20%] motion-safe:animate-[hs-report-float_6s_ease-in-out_infinite]">
                <ExampleWeeklyUpdateCard />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-[var(--hs-border)] bg-white" id="who-we-work-with">
        <div className="hs-container hs-section">
          <Reveal className="max-w-[720px]">
            <p className="hs-eyebrow">Who we work with</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[var(--hs-text)] sm:text-4xl">
              Built for studios and brands without a team in China.
            </h2>
            <p className="mt-4 text-base leading-[1.65] text-[#374151]">
              You design, sell and build the brand. We run the China side: factory
              calls, sample rounds, purchase orders, stock, inspections and
              handoffs.
            </p>
          </Reveal>
          <div className="mt-9">
            <PartnerAudienceCards />
          </div>
        </div>
      </section>

      <section className="border-b border-[var(--hs-border)] bg-[var(--hs-bg)]" id="services">
        <div className="hs-container hs-section">
          <Reveal className="max-w-[720px]">
            <p className="hs-eyebrow">What we handle</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[var(--hs-text)] sm:text-4xl">
              One partner for the whole China side.
            </h2>
            <p className="mt-4 text-base leading-[1.65] text-[#374151]">
              Three areas of work, handled by one consistent contact who knows your
              product, your suppliers and your deadlines.
            </p>
          </Reveal>
          <div className="mt-9">
            <PartnershipServiceGroups />
          </div>
          <Reveal className="mt-6">
            <Link
              className="inline-flex items-center gap-2 text-sm font-extrabold text-[var(--hs-accent)] transition-colors hover:text-[var(--hs-accent-strong)]"
              href={chinaSourcingServicesHref}
            >
              See all services
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-[var(--hs-border)] bg-white" id="your-china-lead">
        <div className="hs-container hs-section grid items-center gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="overflow-hidden rounded-lg border border-[var(--hs-border)] bg-slate-100 shadow-[var(--hs-shadow-md)]">
              <div className="relative aspect-[4/3]">
                <Image
                  alt="Agent Huang, founder of Huang Sourcing, on a warehouse visit in China"
                  className="object-cover object-[40%_center]"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  src={agentImage}
                />
              </div>
            </div>
          </Reveal>
          <Reveal className="lg:col-span-7" delayMs={120}>
            <p className="hs-eyebrow">A real person on the China side</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[var(--hs-text)] sm:text-4xl">
              One contact for your suppliers, orders and stock.
            </h2>
            <p className="mt-4 max-w-[640px] text-base leading-[1.65] text-[#374151]">
              Agent Huang, the founder of Huang Sourcing, is your day-to-day contact in
              Shanghai: calling your factories in Chinese, following every purchase
              order, keeping track of stock and checking goods before they ship. No
              hand-offs to a different agent for every order.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {leadFacts.map((fact) => (
                <li
                  className="flex gap-3 rounded-md border border-[var(--hs-border)] bg-[var(--hs-bg-soft)] p-3 text-sm font-semibold leading-[1.55] text-[var(--hs-muted)] shadow-[var(--hs-shadow-sm)]"
                  key={fact}
                >
                  <Check className="mt-0.5 size-4 shrink-0 text-[var(--hs-accent)]" aria-hidden />
                  {fact}
                </li>
              ))}
            </ul>
            <Link
              className="mt-6 inline-flex items-center gap-2 text-sm font-extrabold text-[var(--hs-accent)] transition-colors hover:text-[var(--hs-accent-strong)]"
              href="/about"
            >
              More about Agent Huang
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-[var(--hs-border)] bg-[var(--hs-bg-soft)]" id="how-it-works">
        <div className="hs-container hs-section">
          <Reveal className="max-w-[720px]">
            <p className="hs-eyebrow">How a partnership starts</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[var(--hs-text)] sm:text-4xl">
              Start small. Keep going if it works.
            </h2>
            <p className="mt-4 text-base leading-[1.65] text-[#374151]">
              No one should hand over their supply chain on day one. We earn the
              ongoing work with one clearly scoped first project.
            </p>
          </Reveal>
          <div className="mt-9">
            <PartnershipStepsList />
          </div>
          <Reveal className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button
              asChild
              className="h-12 rounded-md bg-[var(--hs-accent)] px-6 text-sm font-extrabold text-white shadow-[var(--hs-shadow-md)] transition-all hover:bg-[var(--hs-accent-strong)] active:scale-[0.98] sm:px-8"
              size="lg"
            >
              <Link href={contactHref}>
                {en.Nav.cta}
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </Button>
            <Button
              asChild
              className="h-12 rounded-md border-[var(--hs-border)] bg-white px-6 text-sm font-extrabold text-[var(--hs-text)] shadow-[var(--hs-shadow-sm)] transition-all hover:border-[var(--hs-accent)] hover:text-[var(--hs-accent-strong)] active:scale-[0.98] sm:px-8"
              size="lg"
              variant="outline"
            >
              <Link href={chinaSourcingPartnerHref}>How the partnership works</Link>
            </Button>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-[var(--hs-border)] bg-white" id="pricing">
        <div className="hs-container hs-section">
          <Reveal className="max-w-[720px]">
            <p className="hs-eyebrow">Ways to work together</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[var(--hs-text)] sm:text-4xl">
              Clear starting prices, confirmed in writing.
            </h2>
            <p className="mt-4 text-base leading-[1.65] text-[#374151]">
              Pick the setup that matches how often you need help. The exact scope
              and price are agreed before any work starts.
            </p>
          </Reveal>
          <div className="mt-9">
            <EngagementModelCards />
          </div>
          <Reveal className="mt-6 flex flex-col gap-4 rounded-lg border border-[var(--hs-border)] bg-white p-5 shadow-[var(--hs-shadow-sm)] md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.06em] text-[var(--hs-muted-soft)]">
                Only need one check?
              </p>
              <p className="mt-1 text-base font-extrabold text-[var(--hs-text)]">
                Single services are still available at published prices.
              </p>
              <p className="hs-muted mt-1 text-sm leading-6">{singleServicePrices.join(' · ')}</p>
            </div>
            <Link
              className="inline-flex shrink-0 items-center gap-2 text-sm font-extrabold text-[var(--hs-accent)] transition-colors hover:text-[var(--hs-accent-strong)]"
              href={chinaSourcingInspectionPricingHref}
            >
              See all prices
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-[var(--hs-border)] bg-[#F8FAFC]" id="integrity">
        <div className="hs-container hs-section grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="hs-eyebrow">Buyer-side by design</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[var(--hs-text)] sm:text-4xl">
              On your side of the table.
            </h2>
            <p className="mt-4 max-w-[620px] text-base leading-[1.65] text-[#374151]">
              Huang Sourcing is paid only by the studios and brands it works for.
              We take no supplier commissions, so our notes, recommendations and
              pushback stay aligned with your product and your margin.
            </p>
            <ul className="mt-6 grid gap-3">
              {companyFacts.map(({ Icon, text }) => (
                <li className="flex gap-3 text-sm font-semibold leading-6 text-[var(--hs-muted)]" key={text}>
                  <Icon className="mt-0.5 size-4 shrink-0 text-[var(--hs-blue-gray)]" aria-hidden />
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <div className="lg:col-span-7">
            <BuyerSidePrinciplesGrid />
          </div>
        </div>
      </section>

      <section className="border-b border-[var(--hs-border)] bg-[var(--hs-bg)]" id="examples">
        <div className="hs-container hs-section">
          <Reveal className="max-w-[720px]">
            <p className="hs-eyebrow">What it can look like</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[var(--hs-text)] sm:text-4xl">
              Three typical ways a partnership is set up.
            </h2>
          </Reveal>
          <div className="mt-9">
            <ExampleScenariosGrid />
          </div>
        </div>
      </section>

      <section className="border-b border-[var(--hs-border)] bg-[var(--hs-navy)] text-white">
        <div className="hs-container hs-section grid items-center gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <p className="hs-eyebrow hs-eyebrow-on-dark">Sample report</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
              See how we report before you work with us.
            </h2>
            <p className="mt-4 max-w-[640px] text-base leading-[1.65] text-slate-200">
              The sample report shows the decision note, packaging and label evidence,
              next-step recommendations and the limits the report does not claim.
            </p>
            <ul className="mt-5 grid gap-2 text-sm text-slate-200 sm:grid-cols-2">
              {['Recommended decision note', 'Packaging and label evidence', 'Next-step recommendations', 'Honest scope limits'].map((item) => (
                <li className="flex gap-2" key={item}>
                  <Check className="mt-0.5 size-4 shrink-0 text-slate-300" aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button
                asChild
                className="h-11 rounded-md bg-[var(--hs-accent)] px-6 text-sm font-extrabold text-white shadow-[0_12px_28px_rgba(200,61,50,0.28)] transition-all hover:bg-[var(--hs-accent-strong)] hover:shadow-[0_16px_34px_rgba(200,61,50,0.34)] active:scale-[0.98]"
              >
                <Link href={sampleReportPageHref}>
                  View sample report page
                  <ArrowRight className="size-4" aria-hidden />
                </Link>
              </Button>
              <Button
                asChild
                className="h-11 rounded-md border-white/15 bg-transparent px-6 text-sm font-bold text-slate-200 shadow-none transition-all hover:bg-white hover:text-slate-950 hover:shadow-md active:scale-[0.98]"
                variant="outline"
              >
                <SampleReportDownloadLink
                  ctaLocation="homepage_sample_report_section"
                  href={reportHref}
                >
                  <FileDown className="size-4" aria-hidden />
                  Download PDF (520 KB)
                </SampleReportDownloadLink>
              </Button>
            </div>
          </Reveal>
          <Reveal className="lg:col-span-6" delayMs={120}>
            <div className="relative mx-auto max-w-xl">
              <div className="absolute -right-2 top-4 h-full w-full rounded-lg border border-white/10 bg-white/10 shadow-[0_24px_70px_rgba(0,0,0,0.28)]" aria-hidden />
              <div className="hs-report-mockup relative overflow-hidden rounded-lg border border-white/15 bg-white p-3 text-[var(--hs-text)] shadow-[0_28px_80px_rgba(0,0,0,0.34)]">
                <div className="relative aspect-[16/10] overflow-hidden rounded-md">
                  <Image
                    alt="Inspection report pages with defect photos, checklist, barcode labels, and red pen"
                    className="object-cover"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    src={reportImage}
                  />
                </div>
                <div className="grid gap-3 p-3 sm:grid-cols-[1fr_auto] sm:items-end">
                  <div>
                    <p className="text-xs font-extrabold uppercase text-[var(--hs-muted-soft)]">Decision note</p>
                    <p className="mt-1 text-xl font-extrabold">Wait before paying the balance.</p>
                  </div>
                  <div className="flex flex-wrap gap-2 sm:justify-end">
                    {['Label evidence', 'Carton check', 'Scope limits'].map((tag) => (
                      <span className="rounded-full border border-[#E5E7EB] bg-[#F3F4F6] px-2.5 py-1 text-xs font-extrabold text-[#4B5563]" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mx-3 mb-3 flex items-center gap-2 rounded-md border border-[var(--hs-border)] bg-[var(--hs-bg-soft)] p-3 text-sm font-bold text-[var(--hs-muted)]">
                  <ClipboardCheck className="size-4 shrink-0 text-[var(--hs-blue-gray)]" aria-hidden />
                  Photo-backed evidence for your next decision.
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-white">
        <div className="hs-container hs-section">
          <Reveal className="hs-cta-band px-6 py-10 text-white sm:px-10 lg:flex lg:items-center lg:justify-between lg:gap-10">
            <div className="relative">
              <h2 className="text-3xl font-extrabold tracking-tight">Tell us what you’re making.</h2>
              <p className="mt-3 max-w-2xl text-base leading-7 text-slate-300">
                Share your product, suppliers and timeline. Agent Huang replies by
                email within one business day, usually with a few questions.
              </p>
            </div>
            <div className="relative mt-7 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:shrink-0">
              <Button
                asChild
                className="h-12 rounded-md bg-[var(--hs-accent)] px-6 text-sm font-extrabold text-white shadow-[var(--hs-shadow-sm)] transition-all hover:bg-[var(--hs-accent-strong)] hover:shadow-[var(--hs-shadow-md)] active:scale-[0.98]"
                size="lg"
              >
                <Link href={contactHref}>
                  {en.Nav.cta}
                  <ArrowRight className="size-4" aria-hidden />
                </Link>
              </Button>
              <ContactAgentButton
                analyticsLabel="Homepage final email"
                analyticsLocation="homepage_final_cta"
                className="h-12 border-white/20 bg-transparent px-6 text-sm font-extrabold text-white shadow-[var(--hs-shadow-sm)] hover:bg-white hover:text-[var(--hs-navy)]"
                size="lg"
                variant="outline"
              >
                Email Agent Huang
              </ContactAgentButton>
            </div>
          </Reveal>
        </div>
      </section>

      <SiteFooter />
    </main>
  )
}
