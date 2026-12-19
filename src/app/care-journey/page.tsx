import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  Clock3,
  FileHeart,
  HeartHandshake,
  NotebookPen,
  PhoneCall,
  ShieldCheck,
  Stethoscope,
  Users,
  type LucideIcon,
} from "lucide-react";
import { CARE_PHONE_DISPLAY, CARE_PHONE_HREF } from "@/lib/services/constants";

export const metadata: Metadata = {
  title: "The mediFACT Care Journey | mediFACT",
  description:
    "See how care works at mediFACT — from telling us what's going on to meeting your matched specialist and staying supported between visits.",
};

type CareStep = {
  icon: LucideIcon;
  metaIcon: LucideIcon;
  title: string;
  description: string;
  meta: string;
};

const CARE_STEPS: CareStep[] = [
  {
    icon: NotebookPen,
    metaIcon: Clock3,
    title: "Tell us what's going on",
    description:
      "Share your symptoms and preferences online or by phone. We start by listening — no jargon, no rush.",
    meta: "About 3 minutes",
  },
  {
    icon: Stethoscope,
    metaIcon: CalendarCheck,
    title: "Meet your matched specialist",
    description:
      "We pair you with the right doctor for your needs and find a time that works — often within the same week.",
    meta: "Same-week visits",
  },
  {
    icon: FileHeart,
    metaIcon: Users,
    title: "Get a plan made for you",
    description:
      "Your care team explains every option in plain language and builds a plan around your goals, not just your diagnosis.",
    meta: "One coordinated team",
  },
  {
    icon: HeartHandshake,
    metaIcon: ShieldCheck,
    title: "Stay supported between visits",
    description:
      "From prescription refills to follow-up questions, message your care team whenever you need us.",
    meta: "24/7 patient portal",
  },
];

export default function CareJourneyPage() {
  return (
    <div
      className="msd-root font-[family-name:var(--font-geist-sans)] text-slate-900"
      style={{
        fontFamily: "var(--font-geist-sans), ui-sans-serif, system-ui, sans-serif",
      }}
    >
      {/* ───────────────────────── Header ───────────────────────── */}
      <section
        aria-labelledby="journey-hero-heading"
        className="relative isolate overflow-hidden bg-blue-950"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -right-24 -top-28 h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(circle,rgba(20,184,166,0.36),transparent_65%)]" />
          <div className="absolute -bottom-40 -left-24 h-[24rem] w-[24rem] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.18),transparent_65%)]" />
          <div className="msd-dot-grid absolute inset-0 opacity-40" />
          <svg
            viewBox="0 0 220 220"
            fill="none"
            className="msd-float absolute -right-8 bottom-[-3rem] hidden h-72 w-72 text-white/[0.06] lg:block"
          >
            <path
              d="M85 22h50v63h63v50h-63v63H85v-63H22V85h63V22Z"
              stroke="currentColor"
              strokeWidth="2"
            />
            <circle cx="110" cy="110" r="90" stroke="currentColor" strokeWidth="1" strokeDasharray="3 9" />
          </svg>
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-5 pb-16 pt-8 sm:px-8 sm:pt-10 lg:pb-20">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs font-medium text-blue-100/65"
          >
            <Link
              href="/services"
              className="transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9DE7DD] focus-visible:ring-offset-4 focus-visible:ring-offset-blue-950"
            >
              Services
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-white/90">Care journey</span>
          </nav>

          <div className="mt-10 max-w-3xl">
            <p className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A7ECE2]">
              <span aria-hidden="true" className="h-px w-8 bg-[#9DE7DD]/60" />
              The mediFACT care journey
            </p>
            <h1
              id="journey-hero-heading"
              className="mt-5 text-[2.3rem] font-semibold leading-[1.04] tracking-[-0.035em] text-white sm:text-5xl lg:text-[3.6rem]"
            >
              A clearer path to{" "}
              <span className="font-serif font-normal italic text-[#A7ECE2]">
                feeling better.
              </span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-blue-100/80 sm:text-lg sm:leading-8">
              No confusing hand-offs or repeating your story. One coordinated
              team walks beside you at every step, from your first question to
              your last follow-up.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/appointment"
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#9DE7DD] px-6 text-sm font-semibold text-[#062A36] transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9DE7DD] focus-visible:ring-offset-2 focus-visible:ring-offset-blue-950"
              >
                Request an appointment
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/services"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-5 text-sm font-semibold text-white backdrop-blur transition hover:border-white/30 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-blue-950"
              >
                Browse departments
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────────── Steps ───────────────────────── */}
      <section className="relative overflow-hidden bg-[#E8F4EF] py-16 lg:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="msd-dot-grid-light absolute inset-0 opacity-60" />
          <div className="absolute -left-24 top-1/2 h-[28rem] w-[28rem] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(20,184,166,0.12),transparent_65%)]" />
          <svg
            viewBox="0 0 220 220"
            fill="none"
            className="absolute -right-16 bottom-[-4rem] hidden h-80 w-80 text-teal-900/[0.055] lg:block"
          >
            <path
              d="M85 22h50v63h63v50h-63v63H85v-63H22V85h63V22Z"
              stroke="currentColor"
              strokeWidth="2"
            />
          </svg>
        </div>

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <p className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-teal-700">
                <span aria-hidden="true" className="h-px w-8 bg-teal-600/60" />
                Four simple steps
              </p>
              <h2 className="mt-4 text-4xl font-semibold leading-[1.06] tracking-[-0.035em] text-[#082F3B] sm:text-[2.6rem]">
                From first question to{" "}
                <span className="font-serif font-normal italic text-teal-700">
                  ongoing support.
                </span>
              </h2>
              <p className="mt-5 max-w-md text-[15px] leading-7 text-slate-600">
                We keep every step simple, coordinated and centered on you.
                Questions along the way? A care navigator is one call away.
              </p>

              <a
                href={CARE_PHONE_HREF}
                className="group mt-8 flex items-center gap-4 rounded-2xl border border-white/80 bg-white/80 p-4 shadow-[0_18px_40px_-28px_rgba(8,47,59,0.35)] backdrop-blur transition duration-300 hover:-translate-y-0.5 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 focus-visible:ring-offset-[#E8F4EF] sm:max-w-sm"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#073648] text-[#9DE7DD]">
                  <PhoneCall className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-teal-700">
                    Talk to a care navigator
                  </span>
                  <span className="mt-0.5 block text-[17px] font-semibold tracking-[-0.01em] text-[#082F3B]">
                    {CARE_PHONE_DISPLAY}
                  </span>
                  <span className="mt-0.5 block text-xs text-slate-500">
                    Mon–Sat · 7:00 am – 8:00 pm
                  </span>
                </span>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-teal-50 text-teal-700 transition duration-300 group-hover:bg-[#073648] group-hover:text-white">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </a>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/appointment"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#073648] px-5 text-sm font-semibold text-white transition hover:bg-[#0C4759] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
                >
                  Request an appointment
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-5 text-sm font-semibold text-[#082F3B] transition hover:border-teal-600/40 hover:bg-teal-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
                >
                  Explore departments
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ol className="grid gap-4 sm:grid-cols-2">
                {CARE_STEPS.map((step, index) => {
                  const StepIcon = step.icon;
                  const MetaIcon = step.metaIcon;
                  return (
                    <li
                      key={step.title}
                      className="group relative rounded-[1.5rem] border border-white/80 bg-white/80 p-6 shadow-[0_18px_45px_-34px_rgba(8,47,59,0.45)] backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-teal-200/80 hover:bg-white hover:shadow-[0_28px_55px_-32px_rgba(8,47,59,0.35)]"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#073648] text-[#9DE7DD] transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-105">
                          <StepIcon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">
                          Step {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>
                      <h3 className="mt-5 text-lg font-semibold tracking-[-0.015em] text-[#082F3B]">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-slate-600">
                        {step.description}
                      </p>
                      <span className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-[#E8F4EF] px-3 py-1.5 text-[11px] font-semibold text-[#0A6E6B]">
                        <MetaIcon className="h-3.5 w-3.5" aria-hidden="true" />
                        {step.meta}
                      </span>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
