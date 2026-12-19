"use client";

import { useState, type FormEvent } from "react";
import {
  AlertCircle,
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Loader2,
  LockKeyhole,
  ShieldCheck,
} from "lucide-react";
import { submitAppointment } from "@/lib/services/api";
import {
  CARE_PHONE_DISPLAY,
  CARE_PHONE_HREF,
  TIME_SLOTS,
  UNDECIDED_DEPARTMENT,
} from "@/lib/services/constants";
import type { ServiceOption } from "@/lib/services/types";

const FIELD_CLASS =
  "h-12 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 text-base text-[#082F3B] outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-teal-600 focus:bg-white focus:ring-4 focus:ring-teal-600/10 disabled:cursor-not-allowed disabled:opacity-60 sm:text-sm";
const LABEL_CLASS =
  "mb-2 block text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500";

type BookingResult = {
  name: string;
  phone: string;
  department: string;
  time: string;
};

type AppointmentFormProps = {
  services: ServiceOption[];
  initialDepartmentId?: string | null;
  servicesUnavailable?: boolean;
};

export function AppointmentForm({
  services,
  initialDepartmentId = null,
  servicesUnavailable = false,
}: AppointmentFormProps) {
  const [departmentId, setDepartmentId] = useState(initialDepartmentId ?? "");
  const [preferredTime, setPreferredTime] = useState(TIME_SLOTS[0]);
  const [bookingResult, setBookingResult] = useState<BookingResult | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [formKey, setFormKey] = useState(0);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const selected = services.find((service) => service.id === departmentId) ?? null;

    setIsSubmitting(true);
    setFormError(null);

    try {
      await submitAppointment({
        name,
        phone,
        departmentId: selected?.id ?? null,
        departmentName: selected?.name ?? null,
        preferredTime,
      });

      setBookingResult({
        name,
        phone,
        department: selected?.name ?? UNDECIDED_DEPARTMENT,
        time: preferredTime,
      });
    } catch (error) {
      setFormError(
        error instanceof Error
          ? error.message
          : "Something went wrong while sending your request. Please try again or call us.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetBooking = () => {
    setBookingResult(null);
    setDepartmentId(initialDepartmentId ?? "");
    setPreferredTime(TIME_SLOTS[0]);
    setFormError(null);
    setFormKey((key) => key + 1);
  };

  return (
    <div className="relative overflow-hidden rounded-[1.75rem] bg-white p-6 shadow-[0_30px_70px_-30px_rgba(0,0,0,0.5)] sm:p-8">
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-teal-400 via-cyan-300 to-emerald-300"
      />

      {bookingResult ? (
        <div
          role="status"
          aria-live="polite"
          className="flex flex-col justify-center py-2 text-center sm:min-h-[430px]"
        >
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-teal-50 text-teal-700 ring-8 ring-teal-50/60">
            <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
          </div>
          <h3 className="mt-6 text-2xl font-semibold tracking-[-0.025em] text-[#082F3B]">
            Request received
            {bookingResult.name ? `, ${bookingResult.name.split(/\s+/)[0]}` : ""}!
          </h3>
          <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-slate-600">
            A care navigator will call{" "}
            <span className="whitespace-nowrap font-semibold text-[#082F3B]">
              {bookingResult.phone}
            </span>{" "}
            shortly to confirm your visit
            {bookingResult.department !== UNDECIDED_DEPARTMENT ? (
              <>
                {" "}
                with{" "}
                <span className="font-semibold text-[#082F3B]">
                  {bookingResult.department}
                </span>
                .
              </>
            ) : (
              " and match you with the right specialist."
            )}
          </p>
          <div className="mx-auto mt-5 flex flex-wrap justify-center gap-2 text-xs font-medium text-slate-600">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1.5">
              <Clock3 className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
              {bookingResult.time}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
              No payment needed now
            </span>
          </div>
          <button
            type="button"
            onClick={resetBooking}
            className="mx-auto mt-7 inline-flex h-11 items-center justify-center gap-2 rounded-full border border-slate-200 px-5 text-sm font-semibold text-[#082F3B] transition hover:border-teal-600/40 hover:bg-teal-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
          >
            Book another appointment
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      ) : (
        <>
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold tracking-[-0.025em] text-[#082F3B]">
                Request an appointment
              </h2>
              <p className="mt-1.5 text-sm leading-6 text-slate-500">
                Tell us a little about you and we&apos;ll call to confirm.
              </p>
            </div>
            <span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-teal-50 text-teal-700 sm:flex">
              <CalendarCheck className="h-5 w-5" aria-hidden="true" />
            </span>
          </div>

          <form key={formKey} onSubmit={handleSubmit} className="mt-6 space-y-4">
            {formError && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm leading-5 text-rose-800"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="min-w-0">
                  <span className="block font-medium">{formError}</span>
                  <span className="mt-1 block text-xs text-rose-700">
                    You can also call{" "}
                    <a
                      href={CARE_PHONE_HREF}
                      className="font-semibold underline underline-offset-2"
                    >
                      {CARE_PHONE_DISPLAY}
                    </a>{" "}
                    for immediate help.
                  </span>
                </span>
              </div>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="booking-name" className={LABEL_CLASS}>
                  Full name
                </label>
                <input
                  id="booking-name"
                  name="name"
                  type="text"
                  required
                  disabled={isSubmitting}
                  autoComplete="name"
                  placeholder="Alex Morgan"
                  className={FIELD_CLASS}
                />
              </div>
              <div>
                <label htmlFor="booking-phone" className={LABEL_CLASS}>
                  Phone number
                </label>
                <input
                  id="booking-phone"
                  name="phone"
                  type="tel"
                  required
                  disabled={isSubmitting}
                  minLength={7}
                  autoComplete="tel"
                  inputMode="tel"
                  placeholder="(555) 000-0000"
                  className={FIELD_CLASS}
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="booking-department" className={LABEL_CLASS}>
                  Department
                </label>
                <div className="relative">
                  <select
                    id="booking-department"
                    name="department"
                    value={departmentId}
                    onChange={(event) => setDepartmentId(event.target.value)}
                    disabled={isSubmitting}
                    className={`${FIELD_CLASS} appearance-none pr-10`}
                  >
                    <option value="">{UNDECIDED_DEPARTMENT}</option>
                    {services.map((service) => (
                      <option key={service.id} value={service.id}>
                        {service.name}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                </div>
                {(servicesUnavailable || services.length === 0) && (
                  <p className="mt-2 text-xs leading-5 text-amber-700">
                    The department list is temporarily unavailable — we&apos;ll
                    still match you with the right team.
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="booking-time" className={LABEL_CLASS}>
                  Preferred time
                </label>
                <div className="relative">
                  <select
                    id="booking-time"
                    name="time"
                    value={preferredTime}
                    onChange={(event) => setPreferredTime(event.target.value)}
                    disabled={isSubmitting}
                    className={`${FIELD_CLASS} appearance-none pr-10`}
                  >
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              aria-busy={isSubmitting}
              className="group flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#0A8F8A] px-5 text-sm font-semibold text-white shadow-[0_18px_30px_-18px_rgba(10,143,138,0.9)] transition hover:bg-[#087A76] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A8F8A] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  Sending request…
                </>
              ) : (
                <>
                  Request appointment
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </>
              )}
            </button>

            <p className="flex items-start justify-center gap-1.5 text-center text-[11px] leading-4 text-slate-400">
              <LockKeyhole className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              Your details are kept private and never shared. No payment is
              needed to request a visit.
            </p>
          </form>
        </>
      )}
    </div>
  );
}
