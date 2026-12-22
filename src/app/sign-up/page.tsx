import type { Metadata } from "next";
import { CalendarCheck, Clock3 } from "lucide-react";
import { AuthShell } from "@/components/auth/AuthShell";
import { SignUpForm } from "@/components/auth/SignUpForm";
import { CARE_PHONE_DISPLAY, CARE_PHONE_HREF } from "@/lib/services/constants";

export const metadata: Metadata = {
  title: "Create your account | mediFACT",
  description:
    "Create your mediFACT account to book appointments, keep track of results and stay connected with your care team.",
};

export default function SignUpPage() {

  return (
    <AuthShell variant="sign-up">
      <div className="relative overflow-hidden rounded-[1.75rem] border border-white/70 bg-white p-5 shadow-[0_30px_80px_-40px_rgba(8,47,59,0.45)] sm:p-8">
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-teal-400 via-cyan-300 to-emerald-300"
        />

        <div className="flex items-center justify-between gap-3">
          <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-teal-700">
            <span aria-hidden="true" className="h-px w-6 bg-teal-600/60" />
            Get started
          </p>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F4EF] px-2.5 py-1 text-[11px] font-semibold text-[#0A6E6B]">
            <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
            About 2 minutes
          </span>
        </div>

        <h1 className="mt-3 text-[1.7rem] font-semibold leading-[1.1] tracking-[-0.03em] text-[#082F3B] sm:text-[2rem]">
          Create your{" "}
          <span className="font-serif font-normal italic text-teal-700">
            account.
          </span>
        </h1>
        <p className="mt-2.5 text-sm leading-6 text-slate-600">
          One account for appointments, results and messages from your care
          team.
        </p>

        <SignUpForm />
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-center text-xs text-slate-500 sm:mt-6">
        <span className="inline-flex items-center gap-1.5">
          <CalendarCheck className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
          Same-week appointments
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
