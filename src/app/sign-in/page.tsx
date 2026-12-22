import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import { AuthShell } from "@/components/auth/AuthShell";
import { SignInForm } from "@/components/auth/SignInForm";
import { CARE_PHONE_DISPLAY, CARE_PHONE_HREF } from "@/lib/services/constants";

export const metadata: Metadata = {
  title: "Sign in | mediFACT",
  description:
    "Sign in to your mediFACT patient portal to manage appointments, view results and message your care team.",
};

export default function SignInPage() {
  return (
    <AuthShell variant="sign-in">
      <div className="relative overflow-hidden rounded-[1.75rem] border border-white/70 bg-white p-5 shadow-[0_30px_80px_-40px_rgba(8,47,59,0.45)] sm:p-8">
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-teal-400 via-cyan-300 to-emerald-300"
        />

        <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-teal-700">
          <span aria-hidden="true" className="h-px w-6 bg-teal-600/60" />
          Welcome back
        </p>
        <h1 className="mt-3 text-[1.7rem] font-semibold leading-[1.1] tracking-[-0.03em] text-[#082F3B] sm:text-[2rem]">
          Sign in to your{" "}
          <span className="font-serif font-normal italic text-teal-700">
            account.
          </span>
        </h1>
        <p className="mt-2.5 text-sm leading-6 text-slate-600">
          Manage appointments, view results and message your care team — all
          in one place.
        </p>

        <SignInForm />
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-center text-xs text-slate-500 sm:mt-6">
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
          Encrypted &amp; private
        </span>
        <a
          href={CARE_PHONE_HREF}
          className="inline-flex items-center gap-1.5 font-medium text-slate-600 underline-offset-4 transition hover:text-teal-800 hover:underline"
        >
          Need help? {CARE_PHONE_DISPLAY}
        </a>
      </div>
    </AuthShell>
  );
}
