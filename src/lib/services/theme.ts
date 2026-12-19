import type { ServiceThemeKey } from "./types";

export type ServiceTheme = {
  iconWrap: string;
  chip: string;
  glow: string;
  bar: string;
  modalGlow: string;
};

export const SERVICE_THEMES: Record<ServiceThemeKey, ServiceTheme> = {
  rose: {
    iconWrap: "bg-rose-50 text-rose-600 ring-rose-100",
    chip: "bg-rose-50 text-rose-700",
    glow: "bg-rose-300/60",
    bar: "from-rose-400 via-rose-300 to-orange-200",
    modalGlow: "bg-rose-400/25",
  },
  violet: {
    iconWrap: "bg-violet-50 text-violet-600 ring-violet-100",
    chip: "bg-violet-50 text-violet-700",
    glow: "bg-violet-300/60",
    bar: "from-violet-400 via-violet-300 to-indigo-200",
    modalGlow: "bg-violet-400/25",
  },
  sky: {
    iconWrap: "bg-sky-50 text-sky-600 ring-sky-100",
    chip: "bg-sky-50 text-sky-700",
    glow: "bg-sky-300/60",
    bar: "from-sky-400 via-sky-300 to-cyan-200",
    modalGlow: "bg-sky-400/25",
  },
  amber: {
    iconWrap: "bg-amber-50 text-amber-600 ring-amber-100",
    chip: "bg-amber-50 text-amber-700",
    glow: "bg-amber-300/60",
    bar: "from-amber-400 via-amber-300 to-yellow-200",
    modalGlow: "bg-amber-400/25",
  },
  orange: {
    iconWrap: "bg-orange-50 text-orange-600 ring-orange-100",
    chip: "bg-orange-50 text-orange-700",
    glow: "bg-orange-300/60",
    bar: "from-orange-400 via-orange-300 to-amber-200",
    modalGlow: "bg-orange-400/25",
  },
  pink: {
    iconWrap: "bg-pink-50 text-pink-600 ring-pink-100",
    chip: "bg-pink-50 text-pink-700",
    glow: "bg-pink-300/60",
    bar: "from-pink-400 via-pink-300 to-rose-200",
    modalGlow: "bg-pink-400/25",
  },
  emerald: {
    iconWrap: "bg-emerald-50 text-emerald-600 ring-emerald-100",
    chip: "bg-emerald-50 text-emerald-700",
    glow: "bg-emerald-300/60",
    bar: "from-emerald-400 via-emerald-300 to-teal-200",
    modalGlow: "bg-emerald-400/25",
  },
  teal: {
    iconWrap: "bg-teal-50 text-teal-600 ring-teal-100",
    chip: "bg-teal-50 text-teal-700",
    glow: "bg-teal-300/60",
    bar: "from-teal-400 via-teal-300 to-cyan-200",
    modalGlow: "bg-teal-400/25",
  },
  blue: {
    iconWrap: "bg-blue-50 text-blue-600 ring-blue-100",
    chip: "bg-blue-50 text-blue-700",
    glow: "bg-blue-300/60",
    bar: "from-blue-400 via-blue-300 to-sky-200",
    modalGlow: "bg-blue-400/25",
  },
  slate: {
    iconWrap: "bg-slate-100 text-slate-600 ring-slate-200",
    chip: "bg-slate-100 text-slate-700",
    glow: "bg-slate-300/60",
    bar: "from-slate-400 via-slate-300 to-slate-200",
    modalGlow: "bg-slate-400/25",
  },
};

export function getServiceTheme(theme: ServiceThemeKey | string | undefined): ServiceTheme {
  if (theme && theme in SERVICE_THEMES) {
    return SERVICE_THEMES[theme as ServiceThemeKey];
  }
  return SERVICE_THEMES.teal;
}
