import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const BannerPage = () => {
  return (
    <section className="relative isolate flex-1 overflow-hidden bg-blue-950">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -right-24 -top-24 h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(circle,rgba(20,184,166,0.36),transparent_65%)]" />
        <div className="absolute -bottom-40 -left-24 h-[24rem] w-[24rem] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.18),transparent_65%)]" />
        <div className="msd-dot-grid absolute inset-0 opacity-40" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center justify-between gap-10 px-5 py-12 sm:px-8 sm:py-16 md:flex-row lg:gap-14 lg:py-24">
        <div className="flex w-full max-w-2xl flex-col items-start gap-5 text-white">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A7ECE2] backdrop-blur">
            Welcome to mediFACT
          </span>

          <h1 className="text-[2.15rem] font-semibold leading-[1.05] tracking-[-0.035em] min-[400px]:text-[2.5rem] sm:text-5xl lg:text-6xl">
            Your health care is our{" "}
            <span className="font-serif font-normal italic text-[#A7ECE2]">
              priority.
            </span>
          </h1>

          <p className="max-w-xl text-base leading-7 text-blue-100/80 sm:text-lg sm:leading-8">
            Welcome to our health care services. We are dedicated to providing
            the best medical care for our patients.
          </p>

          <Link
            href="/services"
            className="group mt-2 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#9DE7DD] px-6 text-sm font-semibold text-[#062A36] transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9DE7DD] focus-visible:ring-offset-2 focus-visible:ring-offset-blue-950"
          >
            Browse Services
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        <div className="relative w-full max-w-md md:w-[45%] md:max-w-lg">
          <div
            aria-hidden="true"
            className="absolute -inset-3 rounded-[2rem] border border-white/10 bg-white/[0.03]"
          />
          <Image
            src="/medifact-home.png"
            alt="Healthcare"
            width={500}
            height={100}
            priority
            className="relative h-auto w-full rounded-2xl shadow-[0_36px_90px_-28px_rgba(1,16,32,0.85)]"
          />
        </div>
      </div>
    </section>
  );
};

export default BannerPage;
