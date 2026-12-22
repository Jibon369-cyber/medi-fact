import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  CalendarCheck,
  FileHeart,
  HeartHandshake,
  ShieldCheck,
  Star,
} from "lucide-react";
import { cn } from "cn";

export type AuthVariant = "sign-in" | "sign-up";

const PANEL_COPY: Record<
  AuthVariant,
  { eyebrow: string; title: string; accent: string; description: string }
> = {
  "sign-in": {
    eyebrow: "Patient portal",
    title: "Good to see you",
    accent: "again.",
    description:
      "Pick up right where you left off — appointments, results and messages from your care team are all waiting in one calm place.",
  },
  "sign-up": {
    eyebrow: "Join mediFACT",
    title: "Your care starts",
    accent: "here.",
    description:
      "Create your account once and keep every visit, result and conversation with your care team together — no paperwork, no repeating yourself.",
  },
};

const TRUST_POINTS = [
  {
    icon: CalendarCheck,
    title: "Book in seconds",
    description: "Same-week visits with the right specialist.",
  },
  {
    icon: FileHeart,
    title: "Everything in one place",
    description: "Results, notes and prescriptions, together.",
  },
  {
    icon: HeartHandshake,
    title: "A team that knows you",
    description: "Message your care team whenever you need us.",
  },
];

function BrandMark({ className }: { className?: string }) {
  return (
    <span className="flex items-center gap-2.5">
      <Image
        src="/medifact-logo.png"
        alt=""
        width={40}
        height={40}
        priority
        className={cn("h-9 w-9 rounded-xl object-contain", className)}
      />
      <span className="text-xl font-semibold tracking-[-0.02em] text-white">
        medi<span className="text-[#9DE7DD]">F</span>ACT
      </span>
    </span>
  );
}

type AuthShellProps = {
  variant: AuthVariant;
  children: ReactNode;
};

export function AuthShell({ variant, children }: AuthShellProps) {
  const copy = PANEL_COPY[variant];

  return (
    <div className="msd-root flex flex-1 flex-col bg-[#F4F8F6] font-[family-name:var(--font-geist-sans)] text-slate-900 lg:grid lg:grid-cols-[minmax(0,1.02fr)_minmax(0,1fr)]">
      {/* ───────────────────────── Brand panel ───────────────────────── */}
      <aside className="relative isolate hidden overflow-hidden bg-blue-950 lg:flex lg:flex-col lg:justify-between lg:gap-10 lg:p-8 xl:p-12 2xl:p-14">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -top-40 right-[-10%] h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(20,184,166,0.4),transparent_65%)] blur-2xl" />
          <div className="absolute bottom-[-14rem] left-[-8rem] h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.22),transparent_65%)]" />
          <div className="msd-dot-grid absolute inset-0 opacity-50" />

          <svg
            viewBox="0 0 220 220"
            fill="none"
            className="msd-float absolute -right-16 top-1/3 h-[20rem] w-[20rem] text-white/[0.06] xl:h-[23rem] xl:w-[23rem]"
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
            <circle
              cx="110"
              cy="110"
              r="90"
              stroke="currentColor"
              strokeWidth="1"
              strokeDasharray="3 9"
            />
          </svg>

          <svg
            viewBox="0 0 1440 120"
            fill="none"
            preserveAspectRatio="none"
            className="absolute inset-x-0 bottom-0 h-24 w-full opacity-60"
          >
            <path
              d="M0 94H500L522 94L536 68L552 110L572 28L594 98L610 94H1440"
              stroke="url(#auth-pulse-gradient)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="msd-heartbeat"
            />
            <defs>
              <linearGradient
                id="auth-pulse-gradient"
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

        <div className="relative z-10 flex items-center justify-between gap-4">
          <Link
            href="/"
            aria-label="mediFACT home"
            className="rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9DE7DD] focus-visible:ring-offset-4 focus-visible:ring-offset-blue-950"
          >
            <BrandMark />
          </Link>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#A7ECE2] backdrop-blur">
            <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#9DE7DD] opacity-70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#9DE7DD]" />
            </span>
            Secure portal
          </span>
        </div>

        <div className="relative z-10 max-w-md">
          <p className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A7ECE2]">
            <span aria-hidden="true" className="h-px w-8 bg-[#9DE7DD]/60" />
            {copy.eyebrow}
          </p>

          <h2 className="mt-4 text-[2rem] font-semibold leading-[1.05] tracking-[-0.035em] text-white xl:text-[2.55rem]">
            {copy.title}{" "}
            <span className="font-serif font-normal italic text-[#A7ECE2]">
              {copy.accent}
            </span>
          </h2>

          <p className="mt-4 max-w-sm text-sm leading-6 text-blue-100/75 xl:text-[15px] xl:leading-7">
            {copy.description}
          </p>

          <ul className="mt-7 space-y-3.5">
            {TRUST_POINTS.map(({ icon: Icon, title, description }) => (
              <li key={title} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.07] text-[#9DE7DD]">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-white">
                    {title}
                  </span>
                  <span className="mt-0.5 block text-xs leading-5 text-blue-100/65">
                    {description}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative z-10 space-y-4">
          <figure className="rounded-2xl border border-white/10 bg-white/[0.06] p-4 backdrop-blur">
            <div
              className="flex items-center gap-0.5"
              aria-label="Rated 5 out of 5 by patients"
            >
              {Array.from({ length: 5 }).map((_, index) => (
                <Star
                  key={index}
                  className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                  aria-hidden="true"
                />
              ))}
            </div>
            <blockquote className="mt-2.5 text-sm leading-6 text-blue-50/90">
              &ldquo;Signing up took two minutes, and I had an appointment the
              same week.&rdquo;
            </blockquote>
            <figcaption className="mt-3 flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-linear-to-br from-amber-200 to-orange-300 text-[10px] font-bold text-amber-950"
              >
                MR
              </span>
              <span className="text-xs text-blue-100/65">
                <span className="font-semibold text-white">Maya R.</span> ·
                patient since 2023
              </span>
            </figcaption>
          </figure>

          <p className="flex items-center gap-2 text-[11px] text-blue-100/55">
            <ShieldCheck className="h-3.5 w-3.5 text-[#9DE7DD]" aria-hidden="true" />
            Protected by 256-bit encryption. Your details are never shared.
          </p>
        </div>
      </aside>

      {/* ───────────────────────── Form column ───────────────────────── */}
      <div className="relative flex flex-1 flex-col">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="msd-dot-grid-light absolute inset-0 opacity-40" />
          <div className="absolute -right-20 top-16 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(20,184,166,0.12),transparent_70%)]" />
          <div className="absolute -bottom-24 left-[-4rem] h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.1),transparent_70%)]" />
        </div>

        <div className="relative z-10 flex items-center justify-between gap-4 border-b border-slate-200/80 bg-white/70 px-4 py-3 backdrop-blur sm:px-6 lg:hidden">
          <Link
            href="/"
            aria-label="mediFACT home"
            className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
          >
            <span className="flex items-center gap-2.5">
              <Image
                src="/medifact-logo.png"
                alt=""
                width={32}
                height={32}
                priority
                className="h-8 w-8 rounded-lg object-contain"
              />
              <span className="text-lg font-semibold tracking-[-0.02em] text-[#082F3B]">
                medi<span className="text-teal-600">F</span>ACT
              </span>
            </span>
          </Link>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-600/20 bg-teal-50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-teal-800">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Secure
          </span>
        </div>

        <main className="relative z-10 flex flex-1 items-center justify-center px-4 py-8 sm:px-6 sm:py-10 lg:px-10 lg:py-10">
          <div className="w-full max-w-[27rem]">{children}</div>
        </main>
      </div>
    </div>
  );
}
