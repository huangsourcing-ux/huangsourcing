import {
  ArrowRight,
  Check,
  CircleAlert,
  CircleCheck,
  Clock,
  ShieldCheck,
  X,
} from 'lucide-react'
import Link from 'next/link'

import { Reveal } from '@/components/site/Reveal'
import {
  buyerSidePrinciples,
  exampleScenarios,
  goodFitSignals,
  inquiryNextSteps,
  notAFitSignals,
  partnerAudiences,
  partnershipServiceGroups,
  partnershipSteps,
} from '@/lib/partnership'
import {
  engagementModels,
  partnershipTermsNote,
  partnershipThirdPartyCostNote,
} from '@/lib/partnership-pricing'
import { cn } from '@/lib/utils'

function stepNumber(index: number) {
  return String(index + 1).padStart(2, '0')
}

export function PartnerAudienceCards() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {partnerAudiences.map(({ title, body, Icon }, index) => (
        <Reveal
          as="article"
          className="hs-card hs-card-hover bg-white p-6"
          key={title}
          staggerIndex={index}
        >
          <div className="flex size-11 items-center justify-center rounded-md bg-[var(--hs-accent-soft)] text-[var(--hs-accent)]">
            <Icon className="size-5" aria-hidden />
          </div>
          <h3 className="mt-5 text-xl font-extrabold leading-7 text-[var(--hs-text)]">{title}</h3>
          <p className="hs-muted mt-2 text-sm leading-6">{body}</p>
        </Reveal>
      ))}
    </div>
  )
}

export function PartnerFitLists() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Reveal className="hs-card bg-white p-6">
        <h3 className="text-lg font-extrabold text-[var(--hs-text)]">A good fit if…</h3>
        <ul className="mt-4 grid gap-3">
          {goodFitSignals.map((item) => (
            <li className="flex gap-3 text-sm font-semibold leading-6 text-[var(--hs-muted)]" key={item}>
              <Check className="mt-1 size-4 shrink-0 text-[var(--hs-accent)]" aria-hidden />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </Reveal>
      <Reveal className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-6" delayMs={100}>
        <h3 className="text-lg font-extrabold text-[var(--hs-text)]">Not the right fit for…</h3>
        <ul className="mt-4 grid gap-3">
          {notAFitSignals.map((item) => (
            <li className="flex gap-3 text-sm font-semibold leading-6 text-[var(--hs-muted)]" key={item}>
              <X className="mt-1 size-4 shrink-0 text-slate-500" aria-hidden />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  )
}

export function PartnershipServiceGroups({ showPrices = false }: { showPrices?: boolean }) {
  return (
    <div className="grid gap-5 lg:grid-cols-3">
      {partnershipServiceGroups.map((group, index) => (
        <Reveal
          as="article"
          className="hs-card flex flex-col bg-white p-6"
          id={`services-${group.id}`}
          key={group.id}
          staggerIndex={index}
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex size-11 items-center justify-center rounded-md bg-[var(--hs-navy)] text-white shadow-[var(--hs-shadow-sm)]">
              <group.Icon className="size-5" aria-hidden />
            </div>
            <span className="text-xs font-extrabold tracking-[0.08em] text-[var(--hs-muted-soft)]">
              {stepNumber(index)}
            </span>
          </div>
          <h3 className="mt-5 text-xl font-extrabold leading-7 text-[var(--hs-text)]">{group.title}</h3>
          <p className="hs-muted mt-2 text-sm leading-6">{group.summary}</p>
          <ul className="mt-5 grid gap-4 border-t border-[var(--hs-border)] pt-5">
            {group.items.map((item) => (
              <li key={item.title}>
                <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1">
                  {item.href ? (
                    <Link
                      className="group inline-flex items-center gap-1 font-extrabold text-[var(--hs-text)] transition-colors hover:text-[var(--hs-accent)]"
                      href={item.href}
                    >
                      {item.title}
                      <ArrowRight
                        className="size-3.5 shrink-0 transition-transform group-hover:translate-x-0.5"
                        aria-hidden
                      />
                    </Link>
                  ) : (
                    <p className="font-extrabold text-[var(--hs-text)]">{item.title}</p>
                  )}
                  {showPrices && item.startingPoint ? (
                    <span className="rounded-full bg-[var(--hs-accent-soft)] px-2.5 py-0.5 text-xs font-extrabold text-[var(--hs-accent-strong)]">
                      {item.startingPoint}
                    </span>
                  ) : null}
                </div>
                <p className="hs-muted mt-1 text-sm leading-6">{item.description}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      ))}
    </div>
  )
}

export function PartnershipStepsList() {
  return (
    <ol className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {partnershipSteps.map((step, index) => (
        <Reveal
          as="li"
          className="hs-card bg-white p-5"
          key={step.title}
          staggerIndex={index}
        >
          <span className="flex size-9 items-center justify-center rounded-md bg-[var(--hs-navy)] text-sm font-extrabold text-white">
            {stepNumber(index)}
          </span>
          <h3 className="mt-4 text-lg font-extrabold text-[var(--hs-text)]">{step.title}</h3>
          <p className="hs-muted mt-2 text-sm leading-6">{step.body}</p>
        </Reveal>
      ))}
    </ol>
  )
}

export function EngagementModelCards() {
  return (
    <>
      <div className="grid gap-5 pt-3 lg:grid-cols-3">
        {engagementModels.map((model, index) => (
          <Reveal
            as="article"
            className={cn(
              'relative flex flex-col rounded-lg border bg-white p-6',
              model.highlight
                ? 'border-[var(--hs-accent)] shadow-[var(--hs-shadow-md)] ring-1 ring-[var(--hs-accent-soft)]'
                : 'border-[var(--hs-border)] shadow-[var(--hs-shadow-sm)]',
            )}
            id={`engagement-${model.id}`}
            key={model.id}
            staggerIndex={index}
          >
            {model.highlight ? (
              <span className="absolute -top-3 left-6 rounded-full bg-[var(--hs-accent)] px-3 py-1 text-xs font-extrabold text-white shadow-[var(--hs-shadow-sm)]">
                For ongoing work
              </span>
            ) : null}
            <h3 className="text-lg font-extrabold text-[var(--hs-text)]">{model.name}</h3>
            <p className="mt-3 flex flex-wrap items-baseline gap-x-2">
              <span className="text-3xl font-extrabold tracking-tight text-[var(--hs-text)]">
                {model.price}
              </span>
              <span className="text-sm font-semibold text-[var(--hs-muted)]">{model.priceUnit}</span>
            </p>
            <p className="hs-muted mt-3 text-sm leading-6">{model.summary}</p>
            <ul className="mt-5 grid gap-2.5 border-t border-[var(--hs-border)] pt-5">
              {model.includes.map((item) => (
                <li className="flex gap-2 text-sm leading-6 text-[var(--hs-muted)]" key={item}>
                  <Check className="mt-1 size-4 shrink-0 text-[var(--hs-accent)]" aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-auto pt-5 text-sm leading-6 text-[var(--hs-muted)]">
              <span className="font-extrabold text-[var(--hs-text)]">Best for: </span>
              {model.bestFor}
            </p>
          </Reveal>
        ))}
      </div>
      <div className="mt-5 grid gap-1.5 rounded-lg border border-dashed border-[var(--hs-border-strong)] bg-white/60 p-4 text-sm leading-6 text-[var(--hs-muted)]">
        <p>
          <span className="font-extrabold text-[var(--hs-text)]">No lock-in: </span>
          {partnershipTermsNote}
        </p>
        <p>
          <span className="font-extrabold text-[var(--hs-text)]">Third-party costs: </span>
          {partnershipThirdPartyCostNote}
        </p>
      </div>
    </>
  )
}

export function BuyerSidePrinciplesGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {buyerSidePrinciples.map((principle, index) => (
        <Reveal
          as="article"
          className="hs-card hs-card-hover flex gap-4 bg-white p-5"
          key={principle.title}
          staggerIndex={index}
        >
          <div className="flex size-10 shrink-0 items-center justify-center rounded-md bg-[#EEF2F6] text-[var(--hs-blue-gray)] shadow-[var(--hs-shadow-sm)]">
            <ShieldCheck className="size-5" aria-hidden />
          </div>
          <div>
            <h3 className="font-extrabold text-[var(--hs-text)]">{principle.title}</h3>
            <p className="hs-muted mt-1 text-sm leading-6">{principle.body}</p>
          </div>
        </Reveal>
      ))}
    </div>
  )
}

export function ExampleScenariosGrid() {
  return (
    <>
      <div className="grid gap-5 lg:grid-cols-3">
        {exampleScenarios.map((scenario, index) => (
          <Reveal
            as="article"
            className="hs-card flex flex-col bg-white p-6"
            key={scenario.label}
            staggerIndex={index}
          >
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-base font-extrabold leading-6 text-[var(--hs-text)]">{scenario.label}</h3>
              <span className="shrink-0 rounded-full border border-[#E5E7EB] bg-[#F9FAFB] px-2 py-0.5 text-[11px] font-bold text-[#6B7280]">
                Example
              </span>
            </div>
            <p className="hs-muted mt-3 text-sm leading-6">{scenario.situation}</p>
            <ol className="mt-4 grid gap-2">
              {scenario.steps.map((step, stepIndex) => (
                <li
                  className="flex gap-3 rounded-md border border-[var(--hs-border)] bg-[var(--hs-bg-soft)] px-3 py-2 text-sm font-semibold leading-5 text-[var(--hs-muted)]"
                  key={step}
                >
                  <span className="font-extrabold text-[var(--hs-blue-gray)]">{stepNumber(stepIndex)}</span>
                  {step}
                </li>
              ))}
            </ol>
            <p className="mt-auto pt-5 text-sm leading-6 text-[var(--hs-muted)]">
              <span className="font-extrabold text-[var(--hs-text)]">Typical setup: </span>
              {scenario.model}
            </p>
          </Reveal>
        ))}
      </div>
      <p className="mt-4 text-xs font-semibold leading-5 text-[var(--hs-muted-soft)]">
        Illustrative examples of how work can be set up. They are not client case studies or testimonials.
      </p>
    </>
  )
}

type UpdateRow = {
  status: 'done' | 'progress' | 'decision'
  label: string
  detail: string
}

const exampleUpdateRows: UpdateRow[] = [
  {
    status: 'progress',
    label: 'PO #14 · 1,200 tote bags',
    detail: 'About 60% complete; in-line check booked for Thursday',
  },
  {
    status: 'done',
    label: 'Stock check',
    detail: '840 units at the forwarder; at current sales, reorder by 2 April',
  },
  {
    status: 'done',
    label: 'Supplier review',
    detail: 'Strap supplier confirmed prices and a 25-day lead time',
  },
  {
    status: 'decision',
    label: 'Needs your decision',
    detail: 'Approve a reorder of 1,500 units by Friday',
  },
]

const statusStyles: Record<UpdateRow['status'], { Icon: typeof CircleCheck; className: string; label: string }> = {
  done: { Icon: CircleCheck, className: 'bg-emerald-50 text-emerald-700', label: 'Done' },
  progress: { Icon: Clock, className: 'bg-slate-100 text-slate-700', label: 'In progress' },
  decision: { Icon: CircleAlert, className: 'bg-[var(--hs-accent-soft)] text-[var(--hs-accent-strong)]', label: 'Decision' },
}

export function ExampleWeeklyUpdateCard() {
  return (
    <div className="hs-card relative overflow-hidden bg-white p-2 shadow-[var(--hs-shadow-md)] sm:p-2.5">
      <div className="rounded-md border border-[var(--hs-border)] bg-[linear-gradient(180deg,#fff_0%,#fffaf4_100%)] p-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs font-extrabold uppercase tracking-[0.06em] text-[var(--hs-muted-soft)]">
              Weekly update · Bags & accessories
            </p>
            <p className="mt-1.5 text-xl font-extrabold tracking-tight text-[var(--hs-text)]">
              Your China side, this week
            </p>
          </div>
          <span className="rounded-full border border-[#E5E7EB] bg-[#F3F4F6] px-3 py-1 text-xs font-extrabold text-[#4B5563]">
            Example
          </span>
        </div>
        <ul className="mt-3 grid gap-2">
          {exampleUpdateRows.map((row) => {
            const style = statusStyles[row.status]

            return (
              <li
                className="grid grid-cols-[auto_1fr] gap-3 rounded-md border border-[var(--hs-border)] bg-white/90 px-3 py-2.5 shadow-[var(--hs-shadow-sm)]"
                key={row.label}
              >
                <span
                  className={cn('flex size-8 items-center justify-center rounded-md', style.className)}
                  title={style.label}
                >
                  <style.Icon className="size-4" aria-hidden />
                  <span className="sr-only">{style.label}</span>
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-extrabold text-[var(--hs-text)]">{row.label}</span>
                  <span className="mt-0.5 block text-xs font-semibold leading-5 text-[var(--hs-muted)]">
                    {row.detail}
                  </span>
                </span>
              </li>
            )
          })}
        </ul>
        <div className="mt-3 flex flex-wrap gap-2 border-t border-[var(--hs-border)] pt-3">
          {['Photos attached', 'Tracker updated', 'Next check: Thursday'].map((tag) => (
            <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-extrabold text-slate-700" key={tag}>
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export function InquiryNextSteps() {
  return (
    <ol className="grid gap-3">
      {inquiryNextSteps.map((step, index) => (
        <li className="flex gap-3 text-sm font-semibold leading-6 text-[var(--hs-muted)]" key={step}>
          <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-[var(--hs-navy)] text-xs font-extrabold text-white">
            {stepNumber(index)}
          </span>
          <span>{step}</span>
        </li>
      ))}
    </ol>
  )
}
