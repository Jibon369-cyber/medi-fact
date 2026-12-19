import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  CalendarCheck,
  PhoneCall,
  Search,
  ShieldCheck,
  Star,
} from "lucide-react";
import {
  CARE_PHONE_DISPLAY,
  CARE_PHONE_HREF,
  QUICK_SEARCHES,
} from "@/lib/services/constants";

const PATIENT_AVATARS = [
  { initials: "AM", className: "from-amber-200 to-orange-300 text-amber-950" },
  { initials: "JR", className: "from-teal-200 to-cyan-300 text-teal-950" },
  { initials: "SK", className: "from-rose-200 to-pink-300 text-rose-950" },
  { initials: "LT", className: "from-violet-200 to-indigo-300 text-violet-950" },
];

type ServicesHeroProps = {
  initialQuery?: string;
};

export function ServicesHero({ initialQuery = "" }: ServicesHeroProps) {
  return (
    <section
      aria-labelledby="services-hero-heading"
      className="relative isolate overflow-hidden bg-blue-950"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 right-[-8%] h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle,rgba(20,184,166,0.38),transparent_65%)] blur-2xl" />
        <div className="absolute bottom-[-12rem] left-[-8rem] h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.22),transparent_65%)]" />
        <div className="msd-dot-grid absolute inset-0 opacity-50" />

        <svg
          viewBox="0 0 220 220"
          fill="none"
          className="msd-float absolute -right-14 top-8 hidden h-[22rem] w-[22rem] text-white/[0.07] lg:block"
        >
          <path
            d="M85 22h50v63h63v50h-63v63H85v-63H22V85h63V22Z"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path
            d="M98 40h24v64h64v24h-64v64H98v-64H34V104h64V40Z"
            stroke="currentColor"
            strokeWidth="1"
          />
          <circle cx="110" cy="110" r="90" stroke="currentColor" strokeWidth="1" strokeDasharray="3 9" />
        </svg>

        <svg
          viewBox="0 0 1440 120"
          fill="none"
          preserveAspectRatio="none"
          className="absolute inset-x-0 bottom-0 h-28 w-full opacity-70"
        >
          <path
            d="M0 94H500L522 94L536 68L552 110L572 28L594 98L610 94H1440"
            stroke="url(#msd-pulse-gradient)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="msd-heartbeat"
          />
          <defs>
            <linearGradient
              id="msd-pulse-gradient"
              x1="0"
              x2="1440"
              y1="0"
              y2="0"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#5EEAD4" stopOpacity="0" />
              <stop offset="0.32" stopColor="#5EEAD4" stopOpacity="0.8" />
              <stop offset="0.58" stopColor="#7DD3FC" stopOpacity="0.8" />
              <stop offset="1" stopColor="#7DD3FC" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 pb-24 pt-14 sm:px-8 sm:pt-16 lg:pb-28 lg:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-teal-100 backdrop-blur sm:px-4 sm:text-[11px] sm:tracking-[0.2em]">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#9DE7DD] opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#9DE7DD]" />
              </span>
              Medical Services &amp; Departments
            </p>

            <h1
              id="services-hero-heading"
              className="mt-6 text-[2.2rem] font-semibold leading-[1.02] tracking-[-0.04em] text-white min-[360px]:text-[2.45rem] min-[400px]:text-5xl sm:text-6xl lg:text-7xl xl:text-[5.1rem]"
            >
              Expert care for
              <span className="mt-1 block font-serif text-[1.08em] font-normal italic leading-[1.05] tracking-[-0.02em] text-[#A7ECE2]">
                every part of you.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-7 text-blue-100/80 sm:text-lg sm:leading-8">
              From a routine check-up to complex care, our departments work as
              one team — pairing leading specialists and thoughtful technology
              with genuinely human kindness.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#departments"
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#9DE7DD] px-6 text-sm font-semibold text-[#062A36] transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9DE7DD] focus-visible:ring-offset-2 focus-visible:ring-offset-blue-950"
              >
                Explore departments
                <ArrowDown
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
              <Link
                href="/care-journey"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-5 text-sm font-semibold text-white backdrop-blur transition hover:border-white/30 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-blue-950"
              >
                How care works
                <ArrowRight className="h-4 w-4 text-[#9DE7DD]" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-4">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2.5" aria-hidden="true">
                  {PATIENT_AVATARS.map((avatar) => (
                    <span
                      key={avatar.initials}
                      className={`flex h-9 w-9 items-center justify-center rounded-full bg-linear-to-br text-[10px] font-bold ring-2 ring-blue-950 ${avatar.className}`}
                    >
                      {avatar.initials}
                    </span>
                  ))}
                </div>
                <div>
                  <div
                    className="flex items-center gap-1"
                    aria-label="Rated 4.9 out of 5 by patients"
                  >
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star
                        key={index}
                        className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                        aria-hidden="true"
                      />
                    ))}
                    <span className="ml-1.5 text-sm font-semibold text-white">4.9</span>
                  </div>
                  <p className="mt-0.5 text-xs text-blue-100/65">
                    From 2,400+ patient reviews
                  </p>
                </div>
              </div>

              <span aria-hidden="true" className="hidden h-9 w-px bg-white/15 sm:block" />

              <div className="flex items-center gap-2 text-xs font-medium text-blue-100/80">
                <ShieldCheck className="h-4 w-4 text-[#9DE7DD]" aria-hidden="true" />
                Most major insurance accepted
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 lg:pl-4">
            <div className="relative mx-auto w-full max-w-[29rem]">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-[2.4rem] border border-white/10 bg-white/[0.03]"
              />

              <div className="relative overflow-hidden rounded-[2rem] bg-white p-6 shadow-[0_36px_90px_-28px_rgba(1,16,32,0.85)] sm:p-8">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-teal-100/70 blur-2xl"
                />

                <div className="relative">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#073648] text-[#9DE7DD]">
                        <Search className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-teal-700">
                          Care finder
                        </p>
                        <h2 className="text-xl font-semibold tracking-[-0.025em] text-[#082F3B]">
                          Find the right care
                        </h2>
                      </div>
                    </div>

                    <span className="hidden items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-[11px] font-semibold text-emerald-700 sm:inline-flex">
                      <span className="relative flex h-2 w-2" aria-hidden="true">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                      </span>
                      Open today
                    </span>
                  </div>

                  <form
                    action="/services#departments"
                    method="get"
                    className="relative mt-6"
                    role="search"
                  >
                    <label htmlFor="care-search" className="sr-only">
                      Search departments, conditions or treatments
                    </label>
                    <Search
                      className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
                      aria-hidden="true"
                    />
                    <input
                      id="care-search"
                      name="q"
                      type="search"
                      defaultValue={initialQuery}
                      placeholder="Search services"
                      autoComplete="off"
                      className="h-14 w-full rounded-2xl border border-slate-200 bg-slate-50/80 pl-12 pr-14 text-base text-[#082F3B] outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-teal-600 focus:bg-white focus:ring-4 focus:ring-teal-600/10 sm:text-[0.95rem]"
                    />
                    <button
                      type="submit"
                      aria-label="Search departments"
                      className="absolute right-2.5 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-xl bg-[#073648] text-white transition hover:bg-[#0C4759] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
                    >
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </form>

                  <p className="mt-3 text-xs leading-5 text-slate-500">
                    Search by specialty, symptom or treatment — we&apos;ll show
                    matching departments below.
                  </p>

                  <div className="mt-5">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                      Popular searches
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {QUICK_SEARCHES.map((item) => (
                        <Link
                          key={item}
                          href={`/services?q=${encodeURIComponent(item)}#departments`}
                          className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-600 transition hover:border-teal-600/40 hover:bg-teal-50 hover:text-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
                        >
                          {item}
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 grid grid-cols-2 gap-3 border-t border-slate-100 pt-5">
                    <div className="flex items-start gap-2.5">
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                        <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold text-[#082F3B]">Same-week visits</p>
                        <p className="mt-0.5 text-[11px] leading-4 text-slate-500">
                          Often within 48 hours
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                        <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold text-[#082F3B]">Insurance friendly</p>
                        <p className="mt-0.5 text-[11px] leading-4 text-slate-500">
                          40+ plans in network
                        </p>
                      </div>
                    </div>
                  </div>

                  <a
                    href={CARE_PHONE_HREF}
                    className="mt-5 flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm transition hover:border-teal-600/30 hover:bg-teal-50/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
                  >
                    <span className="flex items-center gap-2.5 font-semibold text-[#082F3B]">
                      <PhoneCall className="h-4 w-4 text-teal-700" aria-hidden="true" />
                      Talk to a care navigator
                    </span>
                    <span className="whitespace-nowrap text-xs font-semibold text-teal-700">
                      {CARE_PHONE_DISPLAY}
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
