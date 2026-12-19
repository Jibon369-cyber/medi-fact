import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Clock3,
  PhoneCall,
  Sparkles,
  Siren,
} from "lucide-react";
import { AppointmentForm } from "@/components/services/AppointmentForm";
import { CARE_PHONE_DISPLAY, CARE_PHONE_HREF } from "@/lib/services/constants";
import { getServices } from "@/lib/services/server";
import type { Service, ServiceOption } from "@/lib/services/types";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Request an Appointment | mediFACT",
  description:
    "Request a visit with a mediFACT specialist. Tell us what's going on and a care navigator will call you back to match you with the right department and time.",
};

type AppointmentPageProps = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export default async function AppointmentPage({ searchParams }: AppointmentPageProps) {
  const params = await searchParams;
  const rawDepartment = params.department;
  const departmentParam =
    (Array.isArray(rawDepartment) ? rawDepartment[0] : rawDepartment) ?? "";

  let services: Service[] = [];
  let servicesUnavailable = false;

  try {
    services = await getServices();
  } catch (error) {
    servicesUnavailable = true;
    console.error("Failed to load services for appointment form:", error);
  }

  const matchedDepartment = departmentParam
    ? services.find(
        (service) =>
          service.slug === departmentParam || service.id === departmentParam,
      )
    : undefined;

  const options: ServiceOption[] = services.map(({ id, slug, name }) => ({
    id,
    slug,
    name,
  }));

  return (
    <div
      className="msd-root font-[family-name:var(--font-geist-sans)] text-slate-900"
      style={{
        fontFamily: "var(--font-geist-sans), ui-sans-serif, system-ui, sans-serif",
      }}
    >
      {/* ───────────────────────── Header ───────────────────────── */}
      <section
        aria-labelledby="appointment-heading"
        className="relative isolate overflow-hidden bg-blue-950"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -right-24 -top-28 h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(circle,rgba(20,184,166,0.38),transparent_65%)]" />
          <div className="absolute -bottom-40 -left-24 h-[24rem] w-[24rem] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.18),transparent_65%)]" />
          <div className="msd-dot-grid absolute inset-0 opacity-30" />
          <svg
            viewBox="0 0 220 220"
            fill="none"
            className="msd-float absolute -bottom-20 right-[8%] hidden h-64 w-64 text-white/[0.05] lg:block"
          >
            <path
              d="M85 22h50v63h63v50h-63v63H85v-63H22V85h63V22Z"
              stroke="currentColor"
              strokeWidth="2"
            />
          </svg>
        </div>

        <div className="relative z-10 mx-auto max-w-4xl px-5 pb-16 pt-8 text-center sm:px-8 sm:pt-10 lg:pb-20">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center justify-center gap-2 text-xs font-medium text-blue-100/65"
          >
            <Link
              href="/services"
              className="transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9DE7DD] focus-visible:ring-offset-4 focus-visible:ring-offset-blue-950"
            >
              Services
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-white/90">Appointment</span>
          </nav>

          <p className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A7ECE2] backdrop-blur">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            We&apos;re here to help
          </p>

          <h1
            id="appointment-heading"
            className="mt-5 text-[2.15rem] font-semibold leading-[1.06] tracking-[-0.035em] text-white sm:text-[2.8rem] lg:text-[3.25rem]"
          >
            Not sure which department you need?
            <span className="mt-1.5 block font-serif text-[1.06em] font-normal italic leading-[1.08] tracking-[-0.02em] text-[#A7ECE2]">
              We&apos;ll point you the right way.
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-7 text-blue-100/80 sm:text-base sm:leading-8">
            Tell us a little about what&apos;s going on and a care navigator
            will call you back — usually within 15 minutes — to match you with
            the right specialist and time.
          </p>

          <div className="mx-auto mt-8 grid max-w-2xl gap-3 text-left sm:grid-cols-2">
            <a
              href={CARE_PHONE_HREF}
              className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.06] p-4 backdrop-blur transition duration-300 hover:border-teal-300/40 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9DE7DD] focus-visible:ring-offset-2 focus-visible:ring-offset-blue-950"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#9DE7DD] text-[#06323E]">
                <PhoneCall className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-blue-100/60">
                  Call a care navigator
                </span>
                <span className="mt-0.5 block text-base font-semibold text-white">
                  {CARE_PHONE_DISPLAY}
                </span>
              </span>
            </a>

            <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.06] p-4 backdrop-blur">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#9DE7DD]">
                <Clock3 className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-blue-100/60">
                  We&apos;re available
                </span>
                <span className="mt-0.5 block text-sm font-semibold leading-5 text-white">
                  Mon–Sat · 7 am – 8 pm
                </span>
              </span>
            </div>
          </div>

          <p className="mx-auto mt-5 flex max-w-xl items-start gap-2.5 text-left text-xs leading-5 text-blue-100/65">
            <Siren className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" aria-hidden="true" />
            <span>
              For a life-threatening emergency, call{" "}
              <a
                href="tel:911"
                className="font-semibold text-white underline decoration-rose-300/60 underline-offset-4 transition hover:decoration-white"
              >
                911
              </a>{" "}
              or go to your nearest emergency room.
            </span>
          </p>
        </div>
      </section>

      {/* ───────────────────────── Appointment form ───────────────────────── */}
      <section className="bg-[#F4F8F6] px-5 py-12 sm:px-8 lg:py-16">
        <div className="mx-auto max-w-3xl">
          <AppointmentForm
            services={options}
            initialDepartmentId={matchedDepartment?.id ?? null}
            servicesUnavailable={servicesUnavailable}
          />

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-slate-500">
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 font-semibold text-teal-700 underline decoration-teal-300 underline-offset-4 transition hover:text-teal-900 hover:decoration-teal-700"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Browse all departments
            </Link>
            <Link
              href="/care-journey"
              className="inline-flex items-center gap-1.5 font-semibold text-teal-700 underline decoration-teal-300 underline-offset-4 transition hover:text-teal-900 hover:decoration-teal-700"
            >
              See how care works
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
