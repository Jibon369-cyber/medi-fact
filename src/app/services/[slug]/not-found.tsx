import Link from "next/link";
import { ArrowRight, PhoneCall, SearchX } from "lucide-react";
import { CARE_PHONE_DISPLAY, CARE_PHONE_HREF } from "@/lib/services/constants";

export default function ServiceNotFound() {
  return (
    <div
      className="msd-root font-[family-name:var(--font-geist-sans)] text-slate-900"
      style={{
        fontFamily: "var(--font-geist-sans), ui-sans-serif, system-ui, sans-serif",
      }}
    >
      <section className="bg-[#F4F8F6] px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-2xl rounded-[2rem] border border-slate-200 bg-white px-6 py-16 text-center shadow-[0_26px_60px_-40px_rgba(8,47,59,0.4)] sm:px-10">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
            <SearchX className="h-7 w-7" aria-hidden="true" />
          </div>
          <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.22em] text-teal-700">
            404 · Department not found
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-[#082F3B] sm:text-4xl">
            We couldn&apos;t find that{" "}
            <span className="font-serif font-normal italic text-teal-700">
              department.
            </span>
          </h1>
          <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-slate-600">
            The department you&apos;re looking for may have moved or is no
            longer listed. Browse all departments, or let our care navigators
            point you the right way.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/services"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#073648] px-6 text-sm font-semibold text-white transition hover:bg-[#0C4759] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
            >
              Browse all departments
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={CARE_PHONE_HREF}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-6 text-sm font-semibold text-[#082F3B] transition hover:border-teal-600/40 hover:bg-teal-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
            >
              <PhoneCall className="h-4 w-4 text-teal-700" aria-hidden="true" />
              Call {CARE_PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
