import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck,
  CloudOff,
  HeartHandshake,
  PhoneCall,
  RefreshCw,
  SearchX,
} from "lucide-react";
import {
  CARE_PHONE_DISPLAY,
  CARE_PHONE_HREF,
} from "@/lib/services/constants";

export function ServicesUnavailable() {
  return (
    <section
      aria-labelledby="services-unavailable-heading"
      className="px-5 pb-20 pt-16 sm:px-8 lg:pb-24 lg:pt-20"
    >
      <div className="mx-auto max-w-2xl rounded-[2rem] border border-slate-200 bg-white px-6 py-14 text-center shadow-[0_26px_60px_-40px_rgba(8,47,59,0.4)] sm:px-10">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-rose-50 text-rose-600">
          <CloudOff className="h-7 w-7" aria-hidden="true" />
        </div>
        <h2
          id="services-unavailable-heading"
          className="mt-5 text-2xl font-semibold tracking-[-0.025em] text-[#082F3B] sm:text-3xl"
        >
          We couldn&apos;t load our departments right now
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-600">
          Our services list is temporarily unavailable. Please try again in a
          moment, or call our care navigators and we&apos;ll help you find the
          right specialist.
        </p>
        <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/services"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#073648] px-5 text-sm font-semibold text-white transition hover:bg-[#0C4759] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
          >
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            Try again
          </Link>
          <a
            href={CARE_PHONE_HREF}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-5 text-sm font-semibold text-[#082F3B] transition hover:border-teal-600/40 hover:bg-teal-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
          >
            <PhoneCall className="h-4 w-4 text-teal-700" aria-hidden="true" />
            Call {CARE_PHONE_DISPLAY}
          </a>
        </div>
      </div>
    </section>
  );
}

export function ServicesEmpty() {
  return (
    <section
      aria-labelledby="services-empty-heading"
      className="px-5 pb-20 pt-16 sm:px-8 lg:pb-24 lg:pt-20"
    >
      <div className="mx-auto max-w-2xl rounded-[2rem] border border-dashed border-slate-300 bg-white/70 px-6 py-14 text-center sm:px-10">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
          <SearchX className="h-7 w-7" aria-hidden="true" />
        </div>
        <h2
          id="services-empty-heading"
          className="mt-5 text-2xl font-semibold tracking-[-0.025em] text-[#082F3B] sm:text-3xl"
        >
          No departments published yet
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-600">
          Our care directory is being updated. In the meantime, our care
          navigators are happy to point you to the right specialist.
        </p>
        <a
          href={CARE_PHONE_HREF}
          className="mt-7 inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#073648] px-5 text-sm font-semibold text-white transition hover:bg-[#0C4759] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
        >
          <PhoneCall className="h-4 w-4" aria-hidden="true" />
          Call {CARE_PHONE_DISPLAY}
        </a>
      </div>
    </section>
  );
}

export function ServiceDetailUnavailable({ slug }: { slug: string }) {
  return (
    <section className="bg-[#F4F8F6] px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-2xl rounded-[2rem] border border-slate-200 bg-white px-6 py-14 text-center shadow-[0_26px_60px_-40px_rgba(8,47,59,0.4)] sm:px-10">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-rose-50 text-rose-600">
          <CloudOff className="h-7 w-7" aria-hidden="true" />
        </div>
        <h1 className="mt-5 text-2xl font-semibold tracking-[-0.025em] text-[#082F3B] sm:text-3xl">
          We couldn&apos;t load this department
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-600">
          This page is temporarily unavailable. Please try again in a moment,
          or call our care navigators for help.
        </p>
        <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href={`/services/${slug}`}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#073648] px-5 text-sm font-semibold text-white transition hover:bg-[#0C4759] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
          >
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            Try again
          </Link>
          <Link
            href="/services"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-5 text-sm font-semibold text-[#082F3B] transition hover:border-teal-600/40 hover:bg-teal-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
          >
            All departments
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function ServicesNextSteps() {
  return (
    <section
      aria-labelledby="next-steps-heading"
      className="bg-[#F4F8F6] px-5 pb-20 sm:px-8 lg:pb-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-5 lg:grid-cols-2">
          <Link
            href="/care-journey"
            className="group relative overflow-hidden rounded-[1.75rem] border border-slate-200/80 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:shadow-[0_28px_60px_-30px_rgba(8,47,59,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F8F6] sm:p-8"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#073648] text-[#9DE7DD] transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-105">
              <HeartHandshake className="h-5 w-5" aria-hidden="true" />
            </span>
            <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-teal-700">
              The mediFACT care journey
            </p>
            <h2
              id="next-steps-heading"
              className="mt-2 text-2xl font-semibold tracking-[-0.025em] text-[#082F3B] sm:text-[1.75rem]"
            >
              See how care works, step by step
            </h2>
            <p className="mt-2.5 max-w-md text-sm leading-6 text-slate-600">
              From your first question to your last follow-up, one coordinated
              team walks beside you the whole way.
            </p>
            <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#082F3B]">
              Explore the care journey
              <ArrowRight
                className="h-4 w-4 text-teal-700 transition-transform duration-300 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </span>
          </Link>

          <Link
            href="/appointment"
            className="group relative overflow-hidden rounded-[1.75rem] bg-blue-950 p-7 text-white transition duration-300 hover:-translate-y-1 hover:shadow-[0_28px_60px_-30px_rgba(8,47,59,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F8F6] sm:p-8"
          >
            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
              <div className="msd-dot-grid absolute inset-0 opacity-40" />
              <div className="absolute -right-16 -top-20 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(20,184,166,0.4),transparent_65%)]" />
            </div>
            <div className="relative">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#9DE7DD] text-[#06323E] transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-105">
                <CalendarCheck className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A7ECE2]">
                Not sure which department you need?
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-[-0.025em] text-white sm:text-[1.75rem]">
                Request an appointment and we&apos;ll point you the right way
              </h2>
              <p className="mt-2.5 max-w-md text-sm leading-6 text-blue-100/80">
                Tell us a little about what&apos;s going on and a care
                navigator will call you back to match you with the right
                specialist and time.
              </p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white">
                Request an appointment
                <ArrowRight
                  className="h-4 w-4 text-[#9DE7DD] transition-transform duration-300 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
