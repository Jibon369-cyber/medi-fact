import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarClock,
  CheckCircle2,
  MapPin,
  PhoneCall,
  ShieldCheck,
  Users,
} from "lucide-react";
import { ServiceIcon } from "@/components/services/ServiceIcon";
import { ServiceDetailUnavailable } from "@/components/services/ServicesStates";
import { CARE_PHONE_DISPLAY, CARE_PHONE_HREF } from "@/lib/services/constants";
import { getServiceBySlug, getServices } from "@/lib/services/server";
import { getServiceTheme } from "@/lib/services/theme";
import type { Service } from "@/lib/services/types";

export const dynamic = "force-dynamic";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;

  try {
    const service = await getServiceBySlug(slug);
    if (!service) {
      return { title: "Department not found | mediFACT" };
    }
    return {
      title: `${service.name} | mediFACT`,
      description: service.description,
    };
  } catch {
    return { title: "Medical Services | mediFACT" };
  }
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;

  let service: Service | null = null;
  let allServices: Service[] = [];

  try {
    [service, allServices] = await Promise.all([
      getServiceBySlug(slug),
      getServices().catch(() => [] as Service[]),
    ]);
  } catch (error) {
    console.error("Failed to load service:", error);
    return (
      <div
        className="msd-root font-[family-name:var(--font-geist-sans)] text-slate-900"
        style={{
          fontFamily: "var(--font-geist-sans), ui-sans-serif, system-ui, sans-serif",
        }}
      >
        <ServiceDetailUnavailable slug={slug} />
      </div>
    );
  }

  if (!service) {
    notFound();
  }

  const theme = getServiceTheme(service.theme);
  const appointmentHref = `/appointment?department=${encodeURIComponent(service.slug)}`;

  const related = [
    ...allServices.filter(
      (item) => item.id !== service.id && item.category === service.category,
    ),
    ...allServices.filter(
      (item) => item.id !== service.id && item.category !== service.category,
    ),
  ].slice(0, 3);

  return (
    <div
      className="msd-root font-[family-name:var(--font-geist-sans)] text-slate-900"
      style={{
        fontFamily: "var(--font-geist-sans), ui-sans-serif, system-ui, sans-serif",
      }}
    >
      {/* ───────────────────────── Department hero ───────────────────────── */}
      <section
        aria-labelledby="service-detail-heading"
        className="relative isolate overflow-hidden bg-blue-950"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div
            className={`absolute -right-24 -top-32 h-[34rem] w-[34rem] rounded-full blur-3xl ${theme.modalGlow}`}
          />
          <div className="absolute bottom-[-14rem] left-[-8rem] h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.2),transparent_65%)]" />
          <div className="msd-dot-grid absolute inset-0 opacity-40" />
          <svg
            viewBox="0 0 220 220"
            fill="none"
            className="msd-float absolute -right-10 bottom-[-4rem] hidden h-[20rem] w-[20rem] text-white/[0.06] lg:block"
          >
            <path
              d="M85 22h50v63h63v50h-63v63H85v-63H22V85h63V22Z"
              stroke="currentColor"
              strokeWidth="2"
            />
          </svg>
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-5 pb-14 pt-8 sm:px-8 sm:pt-10 lg:pb-20">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs font-medium text-blue-100/65"
          >
            <Link
              href="/services"
              className="transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9DE7DD] focus-visible:ring-offset-4 focus-visible:ring-offset-blue-950"
            >
              All departments
            </Link>
            <span aria-hidden="true">/</span>
            <span>{service.category}</span>
            <span aria-hidden="true">/</span>
            <span className="text-white/90">{service.name}</span>
          </nav>

          <div className="mt-10 grid items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl shadow-lg ring-1 ${theme.iconWrap}`}
                >
                  <ServiceIcon name={service.icon} className="h-8 w-8" />
                </span>
                <span className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#A7ECE2] backdrop-blur">
                  {service.category}
                </span>
              </div>

              <h1
                id="service-detail-heading"
                className="mt-6 text-[2.2rem] font-semibold leading-[1.04] tracking-[-0.035em] text-white sm:text-5xl lg:text-[3.6rem]"
              >
                {service.name}
              </h1>

              <p className="mt-4 max-w-2xl text-base leading-7 text-blue-100/80 sm:text-lg sm:leading-8">
                {service.description}
              </p>

              {service.chips.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-2">
                  {service.chips.map((chip) => (
                    <span
                      key={chip}
                      className="rounded-full border border-white/15 bg-white/[0.07] px-3.5 py-1.5 text-xs font-medium text-blue-50 backdrop-blur"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.06] p-5 backdrop-blur sm:p-6">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A7ECE2]">
                  At a glance
                </p>
                <dl className="mt-4 space-y-4">
                  <div className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#9DE7DD]">
                      <Users className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-blue-100/55">
                        Care team
                      </dt>
                      <dd className="mt-0.5 text-sm font-semibold leading-5 text-white">
                        {service.specialists > 0
                          ? `${service.specialists} specialists`
                          : "Multi-specialty care team"}
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#9DE7DD]">
                      <CalendarClock className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-blue-100/55">
                        Next available
                      </dt>
                      <dd className="mt-0.5 text-sm font-semibold leading-5 text-white">
                        {service.nextAvailable}
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#9DE7DD]">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-blue-100/55">
                        Where
                      </dt>
                      <dd className="mt-0.5 text-sm font-semibold leading-5 text-white">
                        {service.location}
                      </dd>
                    </div>
                  </div>
                </dl>

                <div className="mt-5 flex flex-col gap-2.5 border-t border-white/10 pt-5">
                  <Link
                    href={appointmentHref}
                    className="group inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#9DE7DD] px-5 text-sm font-semibold text-[#062A36] transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9DE7DD] focus-visible:ring-offset-2 focus-visible:ring-offset-blue-950"
                  >
                    Request an appointment
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                  <a
                    href={CARE_PHONE_HREF}
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-5 text-sm font-semibold text-white backdrop-blur transition hover:border-white/30 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-blue-950"
                  >
                    <PhoneCall className="h-4 w-4 text-[#9DE7DD]" aria-hidden="true" />
                    {CARE_PHONE_DISPLAY}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────────── Treatments & details ───────────────────────── */}
      <section className="bg-[#F4F8F6] px-5 py-14 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="h-full rounded-[1.75rem] border border-slate-200/80 bg-white p-6 sm:p-9">
                <p className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-teal-700">
                  <span aria-hidden="true" className="h-px w-8 bg-teal-600/60" />
                  What we treat
                </p>
                <h2 className="mt-4 text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-[#082F3B] sm:text-[2.2rem]">
                  Conditions &amp; care we{" "}
                  <span className="font-serif font-normal italic text-teal-700">
                    help with.
                  </span>
                </h2>

                {service.treats.length > 0 ? (
                  <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                    {service.treats.map((treatment) => (
                      <li
                        key={treatment}
                        className="flex items-start gap-2.5 rounded-xl border border-slate-100 bg-slate-50/70 px-4 py-3 text-sm leading-5 text-slate-700"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-teal-600"
                          aria-hidden="true"
                        />
                        {treatment}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-5 text-sm leading-6 text-slate-600">
                    Contact our care navigators to learn more about the
                    conditions and treatments this department supports.
                  </p>
                )}

                <p className="mt-7 flex items-start gap-2.5 rounded-2xl border border-teal-100 bg-teal-50/70 px-4 py-3.5 text-xs leading-5 text-teal-900">
                  <ShieldCheck
                    className="mt-0.5 h-4 w-4 shrink-0 text-teal-700"
                    aria-hidden="true"
                  />
                  Most major insurance plans accepted · New patients welcome.
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-5 lg:col-span-5">
              <div className="rounded-[1.75rem] border border-slate-200/80 bg-white p-6 sm:p-7">
                <h2 className="text-lg font-semibold tracking-[-0.015em] text-[#082F3B]">
                  Planning your visit
                </h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  A care navigator confirms your appointment and walks you
                  through what to bring and what to expect.
                </p>
                <Link
                  href={appointmentHref}
                  className="group mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#073648] px-5 text-sm font-semibold text-white transition hover:bg-[#0C4759] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
                >
                  Request an appointment
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>

              <div className="relative overflow-hidden rounded-[1.75rem] bg-blue-950 p-6 text-white sm:p-7">
                <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                  <div className="msd-dot-grid absolute inset-0 opacity-40" />
                  <div className="absolute -right-16 -top-20 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(20,184,166,0.4),transparent_65%)]" />
                </div>
                <div className="relative">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#9DE7DD] text-[#06323E]">
                    <PhoneCall className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h2 className="mt-4 text-xl font-semibold tracking-[-0.02em] text-white">
                    Talk to a care navigator
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-blue-100/75">
                    Not sure if this is the right department for you? We&apos;ll
                    help you find the right specialist.
                  </p>
                  <a
                    href={CARE_PHONE_HREF}
                    className="group mt-5 flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3.5 backdrop-blur transition hover:border-white/25 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9DE7DD] focus-visible:ring-offset-2 focus-visible:ring-offset-blue-950"
                  >
                    <span>
                      <span className="block text-lg font-semibold tracking-[-0.01em] text-white">
                        {CARE_PHONE_DISPLAY}
                      </span>
                      <span className="mt-0.5 block text-xs text-blue-100/65">
                        Mon–Sat · 7:00 am – 8:00 pm
                      </span>
                    </span>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#9DE7DD] text-[#06323E] transition duration-300 group-hover:bg-white">
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </a>
                </div>
              </div>

              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-5 py-3.5 text-sm font-semibold text-[#082F3B] transition hover:border-teal-600/40 hover:bg-teal-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
              >
                <ArrowLeft className="h-4 w-4 text-teal-700" aria-hidden="true" />
                Back to all departments
              </Link>
            </div>
          </div>

          {related.length > 0 && (
            <div className="mt-14">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-teal-700">
                    <span aria-hidden="true" className="h-px w-8 bg-teal-600/60" />
                    Keep exploring
                  </p>
                  <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-[#082F3B]">
                    Related departments
                  </h2>
                </div>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 underline decoration-teal-300 underline-offset-4 transition hover:text-teal-900 hover:decoration-teal-700"
                >
                  View all departments
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {related.map((item) => {
                  const itemTheme = getServiceTheme(item.theme);
                  return (
                    <Link
                      key={item.id}
                      href={`/services/${item.slug}`}
                      className="group relative flex flex-col overflow-hidden rounded-[1.75rem] border border-slate-200/80 bg-white p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-transparent hover:shadow-[0_28px_60px_-28px_rgba(8,47,59,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F8F6]"
                    >
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100 ${itemTheme.glow}`}
                      />
                      <div className="relative flex items-start justify-between gap-4">
                        <span
                          className={`flex h-12 w-12 items-center justify-center rounded-2xl ring-1 transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-105 ${itemTheme.iconWrap}`}
                        >
                          <ServiceIcon name={item.icon} className="h-6 w-6" />
                        </span>
                        <span
                          className={`flex h-8 w-8 items-center justify-center rounded-full transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${itemTheme.chip}`}
                        >
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </span>
                      </div>
                      <span className="relative mt-5 block text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                        {item.category}
                      </span>
                      <span className="relative mt-2 block text-xl font-semibold leading-[1.2] tracking-[-0.02em] text-[#082F3B]">
                        {item.name}
                      </span>
                      <span className="relative mt-2.5 block text-sm leading-6 text-slate-600">
                        {item.description}
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
