import type { Metadata } from "next";
import { ServicesDirectory } from "@/components/services/ServicesDirectory";
import { ServicesHero } from "@/components/services/ServicesHero";
import { ServicesStats } from "@/components/services/ServicesStats";
import {
  ServicesEmpty,
  ServicesNextSteps,
  ServicesUnavailable,
} from "@/components/services/ServicesStates";
import { getServices } from "@/lib/services/server";
import type { Service } from "@/lib/services/types";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Medical Services & Departments | mediFACT",
  description:
    "Explore mediFACT medical departments — from cardiology and neurology to maternity, pediatrics, diagnostics and more. Find the right specialist and request an appointment.",
};

type ServicesPageProps = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export default async function ServicesPage({ searchParams }: ServicesPageProps) {
  const params = await searchParams;
  const rawQuery = params.q;
  const initialQuery = (Array.isArray(rawQuery) ? rawQuery[0] : rawQuery) ?? "";

  let services: Service[] = [];
  let failed = false;

  try {
    services = await getServices();
  } catch (error) {
    failed = true;
    console.error("Failed to load services:", error);
  }

  return (
    <div
      className="msd-root font-[family-name:var(--font-geist-sans)] text-slate-900"
      style={{
        fontFamily: "var(--font-geist-sans), ui-sans-serif, system-ui, sans-serif",
      }}
    >
      <ServicesHero initialQuery={initialQuery} />

      <div className="relative z-10 bg-[#F4F8F6]">
        {failed ? (
          <ServicesUnavailable />
        ) : services.length === 0 ? (
          <ServicesEmpty />
        ) : (
          <>
            <ServicesStats services={services} />
            <ServicesDirectory
              key={initialQuery}
              services={services}
              initialQuery={initialQuery}
            />
          </>
        )}
      </div>

      <ServicesNextSteps />
    </div>
  );
}
