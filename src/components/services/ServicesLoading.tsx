export function ServicesPageSkeleton() {
  return (
    <div
      className="msd-root font-[family-name:var(--font-geist-sans)] text-slate-900"
      style={{
        fontFamily: "var(--font-geist-sans), ui-sans-serif, system-ui, sans-serif",
      }}
      aria-busy="true"
      aria-label="Loading medical services"
    >
      <div className="bg-blue-950 px-5 pb-24 pt-14 sm:px-8 sm:pt-16 lg:pb-28 lg:pt-20">
        <div className="mx-auto grid max-w-7xl animate-pulse gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <div className="h-8 w-64 rounded-full bg-white/10" />
            <div className="mt-6 h-14 w-full max-w-xl rounded-2xl bg-white/10 sm:h-16" />
            <div className="mt-3 h-14 w-2/3 max-w-md rounded-2xl bg-white/10 sm:h-16" />
            <div className="mt-6 h-5 w-full max-w-lg rounded-full bg-white/[0.07]" />
            <div className="mt-3 h-5 w-4/5 max-w-md rounded-full bg-white/[0.07]" />
            <div className="mt-8 flex gap-3">
              <div className="h-12 w-48 rounded-full bg-white/10" />
              <div className="h-12 w-40 rounded-full bg-white/10" />
            </div>
          </div>
          <div className="lg:col-span-5 lg:pl-4">
            <div className="mx-auto h-[26rem] w-full max-w-[29rem] rounded-[2rem] bg-white/10" />
          </div>
        </div>
      </div>

      <div className="bg-[#F4F8F6] px-5 pb-20 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="-mt-12 grid animate-pulse grid-cols-2 gap-px overflow-hidden rounded-[1.75rem] bg-slate-200/70 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="h-24 bg-white sm:h-28" />
            ))}
          </div>

          <div className="mt-16 animate-pulse">
            <div className="h-4 w-48 rounded-full bg-slate-200" />
            <div className="mt-4 h-10 w-full max-w-md rounded-2xl bg-slate-200" />
            <div className="mt-8 flex flex-wrap gap-2">
              {Array.from({ length: 5 }).map((_, index) => (
                <div key={index} className="h-10 w-32 rounded-full bg-slate-200" />
              ))}
            </div>
            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:gap-6 xl:grid-cols-3">
              {Array.from({ length: 6 }).map((_, index) => (
                <div
                  key={index}
                  className="h-80 rounded-[1.75rem] border border-slate-200/80 bg-white"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ServiceDetailSkeleton() {
  return (
    <div
      className="msd-root font-[family-name:var(--font-geist-sans)] text-slate-900"
      style={{
        fontFamily: "var(--font-geist-sans), ui-sans-serif, system-ui, sans-serif",
      }}
      aria-busy="true"
      aria-label="Loading department"
    >
      <div className="bg-blue-950 px-5 pb-16 pt-8 sm:px-8 sm:pt-10 lg:pb-20">
        <div className="mx-auto max-w-7xl animate-pulse">
          <div className="h-4 w-56 rounded-full bg-white/10" />
          <div className="mt-10 grid items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="h-16 w-16 rounded-2xl bg-white/10" />
              <div className="mt-6 h-12 w-full max-w-xl rounded-2xl bg-white/10 sm:h-14" />
              <div className="mt-4 h-5 w-full max-w-lg rounded-full bg-white/[0.07]" />
              <div className="mt-3 h-5 w-4/5 max-w-md rounded-full bg-white/[0.07]" />
              <div className="mt-6 flex gap-2">
                <div className="h-8 w-28 rounded-full bg-white/10" />
                <div className="h-8 w-32 rounded-full bg-white/10" />
              </div>
            </div>
            <div className="lg:col-span-4">
              <div className="h-80 rounded-[1.75rem] bg-white/10" />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#F4F8F6] px-5 py-14 sm:px-8 lg:py-20">
        <div className="mx-auto grid max-w-7xl animate-pulse gap-6 lg:grid-cols-12">
          <div className="h-96 rounded-[1.75rem] border border-slate-200/80 bg-white lg:col-span-7" />
          <div className="flex flex-col gap-5 lg:col-span-5">
            <div className="h-48 rounded-[1.75rem] border border-slate-200/80 bg-white" />
            <div className="h-56 rounded-[1.75rem] bg-blue-950/80" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function AppointmentPageSkeleton() {
  return (
    <div
      className="msd-root font-[family-name:var(--font-geist-sans)] text-slate-900"
      style={{
        fontFamily: "var(--font-geist-sans), ui-sans-serif, system-ui, sans-serif",
      }}
      aria-busy="true"
      aria-label="Loading appointment form"
    >
      <div className="bg-blue-950 px-5 pb-16 pt-8 sm:px-8 sm:pt-10 lg:pb-20">
        <div className="mx-auto max-w-4xl animate-pulse text-center">
          <div className="mx-auto h-4 w-40 rounded-full bg-white/10" />
          <div className="mx-auto mt-8 h-8 w-44 rounded-full bg-white/10" />
          <div className="mx-auto mt-5 h-12 w-full max-w-2xl rounded-2xl bg-white/10 sm:h-14" />
          <div className="mx-auto mt-3 h-12 w-2/3 max-w-xl rounded-2xl bg-white/10 sm:h-14" />
          <div className="mx-auto mt-5 h-5 w-full max-w-xl rounded-full bg-white/[0.07]" />
          <div className="mx-auto mt-8 grid max-w-2xl gap-3 sm:grid-cols-2">
            <div className="h-20 rounded-2xl bg-white/10" />
            <div className="h-20 rounded-2xl bg-white/10" />
          </div>
        </div>
      </div>
      <div className="bg-[#F4F8F6] px-5 py-12 sm:px-8 lg:py-16">
        <div className="mx-auto h-[30rem] max-w-3xl animate-pulse rounded-[1.75rem] bg-white shadow-[0_30px_70px_-30px_rgba(0,0,0,0.5)]" />
      </div>
    </div>
  );
}
