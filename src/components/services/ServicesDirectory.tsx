"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  PhoneCall,
  Search,
  SearchX,
  Users,
  X,
} from "lucide-react";
import { ServiceIcon } from "@/components/services/ServiceIcon";
import { CARE_PHONE_DISPLAY, CARE_PHONE_HREF } from "@/lib/services/constants";
import { getServiceTheme } from "@/lib/services/theme";
import type { Service } from "@/lib/services/types";

type ServicesDirectoryProps = {
  services: Service[];
  initialQuery?: string;
};

function tokenize(value: string): string[] {
  return value
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .map((term) => term.replace(/[^a-z0-9]+/g, ""))
    .filter(Boolean);
}

export function ServicesDirectory({
  services,
  initialQuery = "",
}: ServicesDirectoryProps) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = Array.from(new Set(services.map((service) => service.category)));
  const categoryFilters = ["All", ...categories];

  const normalizedQuery = query.trim().toLowerCase();
  const searchTerms = tokenize(normalizedQuery);

  const filteredServices = services.filter((service) => {
    const matchesCategory =
      activeCategory === "All" || service.category === activeCategory;

    if (!matchesCategory) return false;
    if (searchTerms.length === 0) return true;

    const haystack = [
      service.name,
      service.category,
      service.description,
      service.location,
      ...service.chips,
      ...service.treats,
      ...service.keywords,
    ]
      .join(" ")
      .toLowerCase();

    return searchTerms.every((term) => haystack.includes(term));
  });

  const hasActiveFilters = normalizedQuery.length > 0 || activeCategory !== "All";

  const syncUrlIfNeeded = () => {
    if (initialQuery) {
      router.replace("/services", { scroll: false });
    }
  };

  const handleQueryChange = (value: string) => {
    setQuery(value);
    if (activeCategory !== "All") {
      setActiveCategory("All");
    }
  };

  const clearSearch = () => {
    setQuery("");
    syncUrlIfNeeded();
  };

  const clearFilters = () => {
    setQuery("");
    setActiveCategory("All");
    syncUrlIfNeeded();
  };

  return (
    <section
      id="departments"
      aria-labelledby="departments-heading"
      className="scroll-mt-6 px-5 pb-20 pt-16 sm:px-8 lg:pb-24 lg:pt-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-teal-700">
              <span aria-hidden="true" className="h-px w-8 bg-teal-600/60" />
              Explore our departments
            </p>
            <h2
              id="departments-heading"
              className="mt-4 text-4xl font-semibold leading-[1.06] tracking-[-0.035em] text-[#082F3B] sm:text-5xl"
            >
              Find care that fits{" "}
              <span className="font-serif font-normal italic text-teal-700">
                your life.
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-7 text-slate-600 lg:pb-1.5">
            {services.length} connected{" "}
            {services.length === 1 ? "department" : "departments"}, one shared
            goal: helping you feel your best. Browse by specialty or search for
            what&apos;s bothering you.
          </p>
        </div>

        <div className="mt-9 flex flex-col gap-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="group"
              aria-label="Filter departments by specialty"
              className="msd-no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
            >
              {categoryFilters.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F8F6] ${
                      isActive
                        ? "border-transparent bg-[#073648] text-white shadow-[0_12px_24px_-14px_rgba(7,54,72,0.9)]"
                        : "border-slate-200 bg-white/80 text-slate-600 hover:border-teal-600/30 hover:bg-white hover:text-[#082F3B]"
                    }`}
                  >
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-[#9DE7DD]"
                      />
                    )}
                    {category === "All" ? "All departments" : category}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:max-w-xs">
              <label htmlFor="directory-search" className="sr-only">
                Search departments
              </label>
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="directory-search"
                type="search"
                value={query}
                onChange={(event) => handleQueryChange(event.target.value)}
                placeholder="Filter this list…"
                autoComplete="off"
                className="h-10 w-full rounded-full border border-slate-200 bg-white pl-10 pr-10 text-sm text-[#082F3B] outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-teal-600 focus:ring-4 focus:ring-teal-600/10"
              />
              {query.length > 0 && (
                <button
                  type="button"
                  onClick={clearSearch}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-slate-500" aria-live="polite">
              {hasActiveFilters ? (
                <>
                  Showing{" "}
                  <span className="font-semibold text-[#082F3B]">
                    {filteredServices.length}
                  </span>{" "}
                  of {services.length}{" "}
                  {services.length === 1 ? "department" : "departments"}
                  {normalizedQuery.length > 0 && (
                    <>
                      {" "}
                      for{" "}
                      <span className="font-semibold text-[#082F3B]">
                        “{query.trim()}”
                      </span>
                    </>
                  )}
                </>
              ) : (
                <>
                  Showing all{" "}
                  <span className="font-semibold text-[#082F3B]">
                    {services.length}
                  </span>{" "}
                  {services.length === 1 ? "department" : "departments"}
                </>
              )}
            </p>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-500 transition hover:border-slate-300 hover:text-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
              >
                <X className="h-3 w-3" aria-hidden="true" />
                Clear filters
              </button>
            )}
          </div>
        </div>

        {filteredServices.length > 0 ? (
          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:gap-6 xl:grid-cols-3">
            {filteredServices.map((service) => {
              const theme = getServiceTheme(service.theme);
              const deptNumber = String(
                services.findIndex((item) => item.id === service.id) + 1,
              ).padStart(2, "0");

              return (
                <Link
                  key={service.id}
                  href={`/services/${service.slug}`}
                  className="group relative flex h-full w-full flex-col overflow-hidden rounded-[1.75rem] border border-slate-200/80 bg-white p-6 text-left shadow-[0_1px_0_rgba(15,23,42,0.03)] transition-all duration-300 hover:-translate-y-1.5 hover:border-transparent hover:shadow-[0_28px_60px_-28px_rgba(8,47,59,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F8F6] sm:p-7"
                >
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100 ${theme.glow}`}
                  />
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-linear-to-r transition-transform duration-500 group-hover:scale-x-100 ${theme.bar}`}
                  />

                  <span className="relative flex items-start justify-between gap-4">
                    <span
                      className={`flex h-14 w-14 items-center justify-center rounded-2xl ring-1 transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-105 ${theme.iconWrap}`}
                    >
                      <ServiceIcon name={service.icon} className="h-7 w-7" />
                    </span>
                    <span className="pt-1 text-[11px] font-semibold tabular-nums tracking-[0.2em] text-slate-300">
                      {deptNumber}
                    </span>
                  </span>

                  <span className="relative mt-6 block text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                    {service.category}
                  </span>
                  <span className="relative mt-2 block text-[1.42rem] font-semibold leading-[1.18] tracking-[-0.025em] text-[#082F3B]">
                    {service.name}
                  </span>
                  <span className="relative mt-3 block text-[0.925rem] leading-6 text-slate-600">
                    {service.description}
                  </span>

                  {service.chips.length > 0 && (
                    <span className="relative mb-6 mt-5 flex flex-wrap gap-2">
                      {service.chips.map((chip) => (
                        <span
                          key={chip}
                          className={`rounded-full px-3 py-1 text-xs font-medium ${theme.chip}`}
                        >
                          {chip}
                        </span>
                      ))}
                    </span>
                  )}

                  <span className="relative mt-auto flex w-full items-center justify-between gap-3 border-t border-slate-100 pt-5">
                    <span className="flex items-center gap-2 text-xs font-medium text-slate-500">
                      <Users className="h-4 w-4 text-slate-400" aria-hidden="true" />
                      {service.specialists > 0
                        ? `${service.specialists} specialists`
                        : "Multi-specialty team"}
                    </span>
                    <span className="flex items-center gap-2 text-sm font-semibold text-[#082F3B]">
                      View department
                      <span
                        className={`flex h-8 w-8 items-center justify-center rounded-full transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${theme.chip}`}
                      >
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </span>
                  </span>
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="mt-6 rounded-[2rem] border border-dashed border-slate-300 bg-white/70 px-6 py-16 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
              <SearchX className="h-7 w-7" aria-hidden="true" />
            </div>
            <h3 className="mt-5 text-2xl font-semibold tracking-[-0.025em] text-[#082F3B]">
              No departments match that search
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-600">
              Try a different term or browse all departments. Our care navigators
              are also happy to help you find the right specialist.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#073648] px-5 text-sm font-semibold text-white transition hover:bg-[#0C4759] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
            >
              Show all departments
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}

        <div className="mt-10 flex flex-col items-center justify-center gap-3 text-center sm:flex-row">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-teal-700 shadow-sm ring-1 ring-slate-200">
            <PhoneCall className="h-4 w-4" aria-hidden="true" />
          </span>
          <p className="text-sm leading-6 text-slate-600">
            Not sure where to start? Our care navigators can help —{" "}
            <a
              href={CARE_PHONE_HREF}
              className="font-semibold text-teal-700 underline decoration-teal-300 underline-offset-4 transition hover:text-teal-900 hover:decoration-teal-700"
            >
              call {CARE_PHONE_DISPLAY}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
