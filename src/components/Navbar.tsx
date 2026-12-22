"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  ChevronDown,
  Loader2,
  LogOut,
  Menu,
  PhoneCall,
  X,
} from "lucide-react";
import { cn } from "cn";
import { CARE_PHONE_DISPLAY, CARE_PHONE_HREF } from "@/lib/services/constants";
import { signOut, useSession } from "@/lib/auth-client";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/doctors", label: "Doctors" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

function isActivePath(pathname: string | null, href: string) {
  if (!pathname) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function getInitials(name?: string | null) {
  if (!name) return "U";
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "U";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function UserAvatar({
  name,
  image,
  size = "md",
}: {
  name?: string | null;
  image?: string | null;
  size?: "sm" | "md";
}) {
  const sizeClass = size === "sm" ? "h-8 w-8 text-[11px]" : "h-10 w-10 text-xs";

  if (image) {
    return (
      <Image
        src={image}
        alt={name ? `${name}'s profile photo` : "Profile photo"}
        width={40}
        height={40}
        sizes="40px"
        className={cn(
          "shrink-0 rounded-full object-cover ring-2 ring-[#9DE7DD]/40",
          sizeClass,
        )}
      />
    );
  }

  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full bg-[#9DE7DD] font-bold text-[#062A36]",
        sizeClass,
      )}
    >
      {getInitials(name)}
    </span>
  );
}

const NavbarPage = () => {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);

  const user = session?.user;
  const roleLabel = user?.role === "doctor" ? "Doctor" : "Patient";

  const handleSignOut = async () => {
    if (isSigningOut) return;
    setIsSigningOut(true);

    try {
      await signOut();
      setMenuOpen(false);
      router.push("/");
      router.refresh();
    } finally {
      setIsSigningOut(false);
    }
  };

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-blue-950/95 text-white backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          href="/"
          aria-label="mediFACT home"
          onClick={() => setMenuOpen(false)}
          className="flex shrink-0 items-center gap-2.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9DE7DD] focus-visible:ring-offset-4 focus-visible:ring-offset-blue-950"
        >
          <Image
            src="/medifact-logo.png"
            alt=""
            width={36}
            height={36}
            priority
            className="h-8 w-8 rounded-lg object-contain sm:h-9 sm:w-9"
          />
          <span className="text-lg font-semibold tracking-[-0.02em] sm:text-xl">
            medi<span className="text-[#9DE7DD]">F</span>ACT
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Main navigation" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const active = isActivePath(pathname, link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative inline-flex h-9 items-center rounded-full px-3.5 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9DE7DD] focus-visible:ring-offset-2 focus-visible:ring-offset-blue-950",
                      active
                        ? "bg-white/10 text-white"
                        : "text-blue-100/75 hover:bg-white/5 hover:text-white",
                    )}
                  >
                    {link.label}
                    {active ? (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-3.5 -bottom-[1px] h-0.5 rounded-full bg-[#9DE7DD]"
                      />
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <a
            href={CARE_PHONE_HREF}
            className="hidden items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-blue-100/80 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9DE7DD] focus-visible:ring-offset-2 focus-visible:ring-offset-blue-950 xl:inline-flex"
          >
            <PhoneCall className="h-4 w-4 text-[#9DE7DD]" aria-hidden="true" />
            {CARE_PHONE_DISPLAY}
          </a>

          <span
            aria-hidden="true"
            className="hidden h-5 w-px bg-white/15 xl:block"
          />

          {isPending ? (
            <span
              aria-hidden="true"
              className="h-9 w-16 animate-pulse rounded-full bg-white/10 sm:w-24"
            />
          ) : user ? (
            <DropdownMenu>
              <DropdownMenuTrigger
                aria-label="Open account menu"
                className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] py-1 pl-1 pr-2 text-left transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9DE7DD] focus-visible:ring-offset-2 focus-visible:ring-offset-blue-950 sm:inline-flex"
              >
                <UserAvatar name={user.name} image={user.image} size="sm" />
                <span className="hidden max-w-28 truncate text-sm font-semibold text-white lg:block">
                  {user.name}
                </span>
                <ChevronDown
                  className="h-4 w-4 text-blue-100/60"
                  aria-hidden="true"
                />
              </DropdownMenuTrigger>

              <DropdownMenuContent
                align="end"
                sideOffset={8}
                className="w-64 rounded-2xl border border-slate-200 bg-white p-1.5 text-[#082F3B] shadow-[0_24px_60px_-24px_rgba(1,16,32,0.55)]"
              >
                <div className="flex items-center gap-3 px-2.5 py-2">
                  <UserAvatar name={user.name} image={user.image} />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[#082F3B]">
                      {user.name}
                    </p>
                    <p className="truncate text-xs text-slate-500">
                      {user.email}
                    </p>
                  </div>
                </div>

                <div className="px-2.5 pb-2">
                  <span className="inline-flex items-center rounded-full bg-[#E8F4EF] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0A6E6B]">
                    {roleLabel}
                  </span>
                </div>

                <DropdownMenuSeparator className="my-1 bg-slate-100" />

                <DropdownMenuItem
                  onClick={handleSignOut}
                  disabled={isSigningOut}
                  className="flex cursor-pointer items-center gap-2 rounded-xl px-2.5 py-2 text-sm font-medium text-slate-600 outline-none transition focus:bg-rose-50 focus:text-rose-600 data-disabled:opacity-60"
                >
                  {isSigningOut ? (
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <LogOut className="h-4 w-4" aria-hidden="true" />
                  )}
                  Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <>
              <Link
                href="/sign-in"
                onClick={() => setMenuOpen(false)}
                className="hidden h-9 items-center rounded-full px-3.5 text-sm font-semibold text-white transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9DE7DD] focus-visible:ring-offset-2 focus-visible:ring-offset-blue-950 sm:inline-flex"
              >
                Sign in
              </Link>

              <Link
                href="/sign-up"
                onClick={() => setMenuOpen(false)}
                className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#9DE7DD] px-3.5 text-sm font-semibold text-[#062A36] transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-blue-950 sm:px-4"
              >
                Sign up
                <ArrowRight className="hidden h-4 w-4 sm:block" aria-hidden="true" />
              </Link>
            </>
          )}

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9DE7DD] focus-visible:ring-offset-2 focus-visible:ring-offset-blue-950 lg:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation */}
      {menuOpen ? (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-white/10 bg-blue-950 shadow-[0_24px_48px_-12px_rgba(0,0,0,0.55)] lg:hidden"
        >
          <div className="px-4 pb-5 pt-3 sm:px-6">
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const active = isActivePath(pathname, link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setMenuOpen(false)}
                      className={cn(
                        "flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9DE7DD]",
                        active
                          ? "bg-white/10 text-white"
                          : "text-blue-100/80 hover:bg-white/5 hover:text-white",
                      )}
                    >
                      {link.label}
                      {active ? (
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-[#9DE7DD]"
                        />
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ul>

            {isPending ? (
              <div className="mt-4 h-24 animate-pulse rounded-xl bg-white/[0.06]" />
            ) : user ? (
              <>
                <div className="mt-4 flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-3">
                  <UserAvatar name={user.name} image={user.image} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-white">
                      {user.name}
                    </p>
                    <p className="truncate text-xs text-blue-100/65">
                      {user.email}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full bg-[#9DE7DD]/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#9DE7DD]">
                    {roleLabel}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleSignOut}
                  disabled={isSigningOut}
                  className="mt-2 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] text-sm font-semibold text-white transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9DE7DD] disabled:opacity-60"
                >
                  {isSigningOut ? (
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <LogOut className="h-4 w-4" aria-hidden="true" />
                  )}
                  Sign out
                </button>
              </>
            ) : (
              <div className="mt-4 grid grid-cols-2 gap-2">
                <Link
                  href="/sign-in"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex h-11 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-sm font-semibold text-white transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9DE7DD]"
                >
                  Sign in
                </Link>
                <Link
                  href="/sign-up"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex h-11 items-center justify-center rounded-xl bg-[#9DE7DD] text-sm font-semibold text-[#062A36] transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  Sign up
                </Link>
              </div>
            )}

            <a
              href={CARE_PHONE_HREF}
              className="mt-3 flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5 text-sm font-medium text-blue-100/80 transition hover:bg-white/[0.08] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9DE7DD]"
            >
              <PhoneCall className="h-4 w-4 text-[#9DE7DD]" aria-hidden="true" />
              Talk to a care navigator · {CARE_PHONE_DISPLAY}
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  );
};

export default NavbarPage;
