"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import { signIn } from "@/lib/auth-client";

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47a5.57 5.57 0 0 1-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09A11.99 11.99 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29a7.2 7.2 0 0 1 0-4.58V6.62H1.29a12 12 0 0 0 0 10.76l3.98-3.09Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.25 2.69 1.29 6.62l3.98 3.09C6.22 6.86 8.87 4.75 12 4.75Z"
      />
    </svg>
  );
}

type GoogleButtonProps = {
  label: string;
  callbackURL?: string;
  errorCallbackURL?: string;
  requestSignUp?: boolean;
  additionalData?: Record<string, unknown>;
  onError?: (message: string) => void;
};

export function GoogleButton({
  label,
  callbackURL = "/dashboard",
  errorCallbackURL = "/sign-in",
  requestSignUp,
  additionalData,
  onError,
}: GoogleButtonProps) {
  const [isRedirecting, setIsRedirecting] = useState(false);

  const handleGoogleSignIn = async () => {
    if (isRedirecting) return;

    setIsRedirecting(true);

    try {
      const { error } = await signIn.social({
        provider: "google",
        callbackURL,
        errorCallbackURL,
        requestSignUp,
        additionalData,
      });

      if (error) {
        onError?.(
          error.message || "We couldn't start Google sign-in. Please try again.",
        );
        setIsRedirecting(false);
      }
    } catch (err) {
      onError?.(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.",
      );
      setIsRedirecting(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleGoogleSignIn}
      disabled={isRedirecting}
      aria-busy={isRedirecting}
      className="inline-flex h-11 w-full items-center justify-center gap-2.5 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-[#082F3B] transition hover:border-slate-300 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70"
    >
      {isRedirecting ? (
        <>
          <Loader2 className="h-[18px] w-[18px] animate-spin" aria-hidden="true" />
          Redirecting to Google
        </>
      ) : (
        <>
          <GoogleIcon />
          {label}
        </>
      )}
    </button>
  );
}
