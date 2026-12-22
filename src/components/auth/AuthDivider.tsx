import type { ReactNode } from "react";

export function AuthDivider({ children }: { children: ReactNode }) {
  return (
    <div className="relative my-5">
      <div className="absolute inset-0 flex items-center" aria-hidden="true">
        <span className="w-full border-t border-slate-200" />
      </div>
      <div className="relative flex justify-center">
        <span className="bg-white px-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
          {children}
        </span>
      </div>
    </div>
  );
}
