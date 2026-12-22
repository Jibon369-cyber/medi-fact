import { Info, type LucideIcon } from "lucide-react";

export type AuthNoticeTone = "info" | "error";

const TONES: Record<AuthNoticeTone, { wrapper: string; icon: string }> = {
  info: {
    wrapper: "border-teal-600/20 bg-teal-50 text-teal-900",
    icon: "text-teal-700",
  },
  error: {
    wrapper: "border-rose-200 bg-rose-50 text-rose-900",
    icon: "text-rose-600",
  },
};

type AuthNoticeProps = {
  tone?: AuthNoticeTone;
  icon?: LucideIcon;
  children: React.ReactNode;
};

export function AuthNotice({
  tone = "info",
  icon: Icon = Info,
  children,
}: AuthNoticeProps) {
  const styles = TONES[tone];

  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      aria-live="polite"
      className={`mb-5 flex items-start gap-2.5 rounded-xl border px-3.5 py-3 text-xs leading-5 ${styles.wrapper}`}
    >
      <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${styles.icon}`} aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
}
