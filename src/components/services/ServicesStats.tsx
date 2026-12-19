import { Building2, Star, Stethoscope, Users, type LucideIcon } from "lucide-react";
import type { Service } from "@/lib/services/types";

type Stat = {
  value: string;
  label: string;
  icon: LucideIcon;
};

type ServicesStatsProps = {
  services: Service[];
};

export function ServicesStats({ services }: ServicesStatsProps) {
  const totalSpecialists = services.reduce(
    (total, service) => total + service.specialists,
    0,
  );

  const stats: Stat[] = [
    {
      value: String(services.length),
      label: "Specialty departments",
      icon: Building2,
    },
    {
      value: totalSpecialists > 0 ? `${totalSpecialists}+` : "—",
      label: "Board-certified specialists",
      icon: Stethoscope,
    },
    { value: "25k+", label: "Patients cared for yearly", icon: Users },
    { value: "4.9/5", label: "Average patient rating", icon: Star },
  ];

  return (
    <div className="relative z-20 mx-auto -mt-12 max-w-7xl px-5 sm:px-8">
      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[1.75rem] border border-slate-200/70 bg-slate-200/70 shadow-[0_26px_60px_-32px_rgba(8,47,59,0.4)] lg:grid-cols-4">
        {stats.map((stat) => {
          const StatIcon = stat.icon;
          return (
            <div
              key={stat.label}
              className="flex flex-col items-start gap-3 bg-white px-5 py-5 sm:flex-row sm:items-center sm:gap-4 sm:px-7 sm:py-6"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#E8F5F1] text-teal-700">
                <StatIcon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="flex flex-col">
                <dt className="order-2 mt-1.5 text-xs leading-4 text-slate-500 sm:text-[13px] sm:leading-5">
                  {stat.label}
                </dt>
                <dd className="order-1 text-2xl font-semibold tracking-[-0.03em] text-[#082F3B] sm:text-[1.9rem] sm:leading-none">
                  {stat.value}
                </dd>
              </div>
            </div>
          );
        })}
      </dl>
    </div>
  );
}
