"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { AlertCircle, ArrowRight, Loader2, Mail } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { AuthDivider } from "./AuthDivider";
import { AuthInput } from "./AuthInput";
import { AuthNotice } from "./AuthNotice";
import { GoogleButton } from "./GoogleButton";
import { PasswordInput } from "./PasswordInput";
import {
  AUTH_LABEL_CLASS,
  AUTH_LINK_CLASS,
  AUTH_SUBMIT_CLASS,
} from "./styles";
import { signIn } from "@/lib/auth-client";
import { useRouter } from "next/navigation";

export function SignInForm() {
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const router = useRouter();

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    const formData = new FormData(e.currentTarget);
    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "");

    setError(null);
    setIsSubmitting(true);

    try {
      const { error: signInError } = await signIn.email({
        email,
        password,
        rememberMe: formData.get("remember") === "on",
      });

      if (signInError) {
        setError(
          signInError.message || "We couldn't sign you in. Please try again.",
        );
        return;
      }

      router.push("/dashboard");
      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mt-6">
      {error ? (
        <AuthNotice tone="error" icon={AlertCircle}>
          {error}
        </AuthNotice>
      ) : null}

      <GoogleButton
        label="Continue with Google"
        callbackURL="/dashboard"
        errorCallbackURL="/sign-in"
        onError={setError}
      />
      <AuthDivider>or sign in with email</AuthDivider>

      <div className="space-y-5">
        <div className="space-y-2">
          <Label htmlFor="signin-email" className={AUTH_LABEL_CLASS}>
            Email address
          </Label>
          <AuthInput
            id="signin-email"
            name="email"
            type="email"
            icon={Mail}
            autoComplete="email"
            placeholder="you@example.com"
            required
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between gap-3">
            <Label htmlFor="signin-password" className={AUTH_LABEL_CLASS}>
              Password
            </Label>
            <a href="#" className={`text-xs ${AUTH_LINK_CLASS}`}>
              Forgot password?
            </a>
          </div>
          <PasswordInput
            id="signin-password"
            name="password"
            autoComplete="current-password"
            placeholder="Enter your password"
            required
          />
        </div>

        <div className="flex items-center gap-2.5">
          <Checkbox id="remember-me" name="remember" defaultChecked />
          <Label
            htmlFor="remember-me"
            className="text-[13px] font-normal text-slate-600"
          >
            Keep me signed in for 30 days
          </Label>
        </div>
      </div>

      <button type="submit" disabled={isSubmitting} className={AUTH_SUBMIT_CLASS}>
        {isSubmitting ? (
          <>
            Signing in
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          </>
        ) : (
          <>
            Sign in
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </>
        )}
      </button>

      <p className="mt-5 text-center text-sm text-slate-500">
        New to mediFACT?{" "}
        <Link href="/sign-up" className={AUTH_LINK_CLASS}>
          Create an account
        </Link>
      </p>
    </form>
  );
}
