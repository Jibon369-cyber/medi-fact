"use client";

import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  CircleCheckBig,
  Loader2,
  Mail,
  Trash2,
  Upload,
  User,
} from "lucide-react";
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
import { signUp } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";

const ROLE_OPTIONS = [
  { value: "patient", label: "Patient" },
  { value: "doctor", label: "Doctor" },
] as const;

type Role = (typeof ROLE_OPTIONS)[number]["value"];

const MAX_IMAGE_SIZE = 5 * 1024 * 1024; // 5 MB
const IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
];

export function SignUpForm() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState<Role>("patient");
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [imageError, setImageError] = useState<string | null>(null);
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const router = useRouter();

  const passwordsDiffer =
    confirmPassword.length > 0 && password !== confirmPassword;

  useEffect(() => {
    return () => {
      if (imagePreview) URL.revokeObjectURL(imagePreview);
    };
  }, [imagePreview]);

  const resetImageInput = () => {
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleImageChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setImageError(null);

    if (!IMAGE_TYPES.includes(file.type)) {
      setImageError("Unsupported image type. Please use JPG, PNG, WEBP or GIF.");
      resetImageInput();
      return;
    }

    if (file.size > MAX_IMAGE_SIZE) {
      setImageError("Image is too large. Maximum size is 5 MB.");
      resetImageInput();
      return;
    }

    setImagePreview(URL.createObjectURL(file));
    setImageUrl(null);
    setIsUploadingImage(true);

    try {
      const body = new FormData();
      body.append("image", file);

      const response = await fetch("/api/upload", { method: "POST", body });
      const payload = await response.json().catch(() => null);

      if (!response.ok || !payload?.url) {
        throw new Error(
          payload?.error ?? "Image upload failed. Please try again.",
        );
      }

      setImageUrl(payload.url as string);
    } catch (err) {
      setImagePreview(null);
      setImageError(
        err instanceof Error
          ? err.message
          : "Image upload failed. Please try again.",
      );
    } finally {
      setIsUploadingImage(false);
      resetImageInput();
    }
  };

  const handleRemoveImage = () => {
    setImagePreview(null);
    setImageUrl(null);
    setImageError(null);
    resetImageInput();
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (passwordsDiffer || isSubmitting || isUploadingImage) return;

    const formData = new FormData(e.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();

    setError(null);
    setIsSubmitting(true);

    try {
      const { error: signUpError } = await signUp.email({
        name,
        email,
        password,
        requestedRole: role,
        image: imageUrl ?? undefined,
      });

      if (signUpError) {
        setError(
          signUpError.message || "We couldn't create your account. Please try again.",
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
    <form onSubmit={handleSubmit} className='mt-6'>
      {error ? (
        <AuthNotice tone='error' icon={AlertCircle}>
          {error}
        </AuthNotice>
      ) : null}

      <GoogleButton
        label='Sign up with Google'
        callbackURL="/dashboard"
        errorCallbackURL="/sign-up"
        requestSignUp
        additionalData={{ requestedRole: role }}
        onError={setError}
      />
      <AuthDivider>or sign up with email</AuthDivider>

      <div className='space-y-4'>
        <div className='space-y-2'>
          <Label htmlFor='signup-name' className={AUTH_LABEL_CLASS}>
            Full name
          </Label>
          <AuthInput
            id='signup-name'
            name='name'
            type='text'
            icon={User}
            autoComplete='name'
            placeholder='John Doe'
            required
          />
        </div>

        <div className='space-y-2'>
          <Label htmlFor='signup-email' className={AUTH_LABEL_CLASS}>
            Email address
          </Label>
          <AuthInput
            id='signup-email'
            name='email'
            type='email'
            icon={Mail}
            autoComplete='email'
            placeholder='you@example.com'
            required
          />
          <p className='text-xs leading-5 text-slate-500'>
            We&apos;ll only use this to contact you about your care. Never
            shared.
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor='signup-role' className={AUTH_LABEL_CLASS}>
            Account type
          </Label>
          <Select
            items={ROLE_OPTIONS}
            value={role}
            onValueChange={(value) => {
              if (value === "patient" || value === "doctor") setRole(value);
            }}>
            <SelectTrigger
              id='signup-role'
              className='h-11 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 text-base text-[#082F3B] shadow-none outline-none transition hover:border-slate-300 focus-visible:border-teal-600 focus-visible:bg-white focus-visible:ring-4 focus-visible:ring-teal-600/10 data-[size=default]:h-11 md:text-[15px]'>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {ROLE_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className='space-y-2'>
          <Label htmlFor='signup-image' className={AUTH_LABEL_CLASS}>
            Profile photo{" "}
            <span className='font-normal text-slate-400'>(optional)</span>
          </Label>
          <div className='flex items-center gap-4 rounded-xl border border-slate-200 bg-slate-50/70 p-3'>
            <div className='relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-white text-slate-400'>
              {imagePreview ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={imagePreview}
                  alt='Profile photo preview'
                  className='h-full w-full object-cover'
                />
              ) : (
                <User className='h-6 w-6' aria-hidden='true' />
              )}
              {isUploadingImage ? (
                <span className='absolute inset-0 flex items-center justify-center bg-white/75 text-teal-700'>
                  <Loader2
                    className='h-5 w-5 animate-spin'
                    aria-hidden='true'
                  />
                </span>
              ) : imageUrl ? (
                <span className='absolute bottom-1 right-1 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-white ring-2 ring-white'>
                  <CircleCheckBig className='h-3 w-3' aria-hidden='true' />
                </span>
              ) : null}
            </div>

            <div className='min-w-0 flex-1'>
              <div className='flex flex-wrap items-center gap-2'>
                <input
                  ref={fileInputRef}
                  id='signup-image'
                  type='file'
                  accept={IMAGE_TYPES.join(",")}
                  className='sr-only'
                  onChange={handleImageChange}
                  disabled={isUploadingImage}
                />
                <button
                  type='button'
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isUploadingImage}
                  className='inline-flex h-9 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-[#082F3B] transition hover:border-slate-300 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60'>
                  {isUploadingImage ? (
                    <Loader2
                      className='h-3.5 w-3.5 animate-spin'
                      aria-hidden='true'
                    />
                  ) : (
                    <Upload className='h-3.5 w-3.5' aria-hidden='true' />
                  )}
                  {isUploadingImage
                    ? "Uploading..."
                    : imageUrl
                      ? "Change photo"
                      : "Upload photo"}
                </button>
                {imageUrl && !isUploadingImage ? (
                  <button
                    type='button'
                    onClick={handleRemoveImage}
                    className='inline-flex h-9 items-center gap-1.5 rounded-lg px-2.5 text-xs font-semibold text-slate-500 transition hover:bg-rose-50 hover:text-rose-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500'>
                    <Trash2 className='h-3.5 w-3.5' aria-hidden='true' />
                    Remove
                  </button>
                ) : null}
              </div>
              <p className='mt-1.5 text-xs leading-5 text-slate-500'>
                {imageUrl
                  ? "Photo uploaded — it will appear on your profile."
                  : "JPG, PNG, WEBP or GIF · up to 5 MB."}
              </p>
            </div>
          </div>
          {imageError ? (
            <p role='alert' className='text-xs font-medium text-rose-600'>
              {imageError}
            </p>
          ) : null}
        </div>

        <div className='space-y-2'>
          <Label htmlFor='signup-password' className={AUTH_LABEL_CLASS}>
            Password
          </Label>
          <PasswordInput
            id='signup-password'
            name='password'
            autoComplete='new-password'
            placeholder='At least 8 characters'
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            showStrength
            minLength={8}
            required
          />
        </div>

        <div className='space-y-2'>
          <Label htmlFor='signup-confirm-password' className={AUTH_LABEL_CLASS}>
            Confirm password
          </Label>
          <PasswordInput
            id='signup-confirm-password'
            name='confirmPassword'
            autoComplete='new-password'
            placeholder='Re-enter your password'
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
            aria-invalid={passwordsDiffer || undefined}
            aria-describedby={
              passwordsDiffer ? "signup-confirm-password-error" : undefined
            }
            required
          />
          {passwordsDiffer ? (
            <p
              id='signup-confirm-password-error'
              role='alert'
              className='text-xs font-medium text-rose-600'>
              Passwords don&apos;t match yet.
            </p>
          ) : confirmPassword && password === confirmPassword ? (
            <p className='flex items-center gap-1.5 text-xs font-medium text-emerald-700'>
              <CircleCheckBig className='h-3.5 w-3.5' aria-hidden='true' />
              Passwords match
            </p>
          ) : null}
        </div>

        <div className='flex items-start gap-2.5'>
          <Checkbox id='terms' name='terms' className='mt-0.5' />
          <Label
            htmlFor='terms'
            className='block text-[13px] font-normal leading-5 text-slate-600'>
            I agree to the{" "}
            <a href='#' className={AUTH_LINK_CLASS}>
              Terms of Service
            </a>{" "}
            and{" "}
            <a href='#' className={AUTH_LINK_CLASS}>
              Privacy Policy
            </a>
            .
          </Label>
        </div>
      </div>

      <button
        type='submit'
        disabled={isSubmitting || isUploadingImage}
        className={AUTH_SUBMIT_CLASS}>
        {isSubmitting ? (
          <>
            Creating account
            <Loader2 className='h-4 w-4 animate-spin' aria-hidden='true' />
          </>
        ) : (
          <>
            Create account
            <ArrowRight
              className='h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5'
              aria-hidden='true'
            />
          </>
        )}
      </button>

      <p className='mt-5 text-center text-sm text-slate-500'>
        Already have an account?{" "}
        <Link href='/sign-in' className={AUTH_LINK_CLASS}>
          Sign in
        </Link>
      </p>
    </form>
  );
}
