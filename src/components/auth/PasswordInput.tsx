"use client";

import { useState } from "react";
import { Eye, EyeOff, LockKeyhole } from "lucide-react";
import { Input } from "@/components/ui/input";
import { cn } from "cn";
import { AUTH_INPUT_CLASS } from "./AuthInput";

const STRENGTH_LEVELS = [
  { label: "Weak", bar: "bg-rose-400", text: "text-rose-600" },
  { label: "Weak", bar: "bg-rose-400", text: "text-rose-600" },
  { label: "Fair", bar: "bg-amber-400", text: "text-amber-600" },
  { label: "Good", bar: "bg-teal-500", text: "text-teal-700" },
  { label: "Strong", bar: "bg-emerald-500", text: "text-emerald-700" },
] as const;

function getStrength(password: string) {
  if (!password) return 0;

  let score = 0;
  if (password.length >= 8) score += 1;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score += 1;
  if (/\d/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;

  return score;
}

type PasswordInputProps = Omit<React.ComponentProps<"input">, "type"> & {
  showStrength?: boolean;
};

export function PasswordInput({
  className,
  showStrength = false,
  value,
  ...props
}: PasswordInputProps) {
  const [visible, setVisible] = useState(false);
  const password = typeof value === "string" ? value : "";
  const score = showStrength ? getStrength(password) : 0;
  const level = STRENGTH_LEVELS[score];

  return (
    <div>
      <div className="relative">
        <LockKeyhole
          className="pointer-events-none absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-slate-400"
          aria-hidden="true"
        />
        <Input
          {...props}
          value={value}
          type={visible ? "text" : "password"}
          className={cn(AUTH_INPUT_CLASS, "pl-10 pr-11", className)}
        />
        <button
          type="button"
          onClick={() => setVisible((current) => !current)}
          aria-label={visible ? "Hide password" : "Show password"}
          aria-pressed={visible}
          className="absolute right-1.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-[#082F3B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-1"
        >
          {visible ? (
            <EyeOff className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Eye className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>

      {showStrength && password ? (
        <div className="mt-2.5">
          <div className="flex gap-1" aria-hidden="true">
            {Array.from({ length: 4 }).map((_, index) => (
              <span
                key={index}
                className={cn(
                  "h-1 flex-1 rounded-full bg-slate-200 transition-colors duration-300",
                  index < score && level.bar,
                )}
              />
            ))}
          </div>
          <p className="mt-1.5 text-xs text-slate-500" aria-live="polite">
            Password strength:{" "}
            <span className={cn("font-semibold", level.text)}>{level.label}</span>
          </p>
        </div>
      ) : null}
    </div>
  );
}
