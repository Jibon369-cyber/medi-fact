import type { Metadata } from "next";
import { requireRole } from "@/lib/require-role";

export const metadata: Metadata = {
  title: "Dashboard | mediFACT",
  description: "Manage your appointments, results and care team.",
};

export default async function DashboardPage() {
  const user = await requireRole();
  const roleLabel = user.role === "doctor" ? "Doctor" : "Patient";

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-teal-700">
        Dashboard
      </p>
      <h1 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-[#082F3B]">
        Welcome, {user.name}
      </h1>
      <p className="mt-2 text-sm text-slate-600">{user.email}</p>
      <span className="mt-4 inline-flex items-center rounded-full bg-[#E8F4EF] px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#0A6E6B]">
        {roleLabel}
      </span>
    </main>
  );
}
