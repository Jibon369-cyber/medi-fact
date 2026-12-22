import type { LucideIcon } from "lucide-react";
import { Input } from "@/components/ui/input";
import { cn } from "cn";

/** Shared styling for text inputs on the auth screens. */
export const AUTH_INPUT_CLASS =
  "h-11 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 text-base text-[#082F3B] shadow-none outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus-visible:border-teal-600 focus-visible:bg-white focus-visible:ring-4 focus-visible:ring-teal-600/10 md:text-[15px]";

type AuthInputProps = React.ComponentProps<"input"> & {
  icon: LucideIcon;
};

export function AuthInput({ icon: Icon, className, ...props }: AuthInputProps) {
  return (
    <div className="relative">
      <Icon
        className="pointer-events-none absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-slate-400"
        aria-hidden="true"
      />
      <Input className={cn(AUTH_INPUT_CLASS, "pl-10", className)} {...props} />
    </div>
  );
}
