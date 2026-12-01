export default function Loading() {
  return (
    <div className="w-full space-y-12 animate-pulse">
      {/* Hero skeleton */}
      <div className="bg-[#eeece6] rounded-3xl p-8 md:p-10 border border-[#dedad0] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center min-h-[460px]">
        <div className="lg:col-span-4 space-y-4">
          <div className="h-10 bg-neutral-300 rounded-md w-3/4"></div>
          <div className="h-10 bg-neutral-300 rounded-md w-1/2"></div>
          <div className="h-4 bg-neutral-300 rounded w-full mt-4"></div>
          <div className="h-4 bg-neutral-300 rounded w-5/6"></div>
          <div className="h-10 bg-neutral-400 rounded-full w-36 mt-6"></div>
        </div>
        <div className="lg:col-span-4 aspect-[4/5] bg-neutral-300 rounded-2xl"></div>
        <div className="lg:col-span-4 space-y-6">
          <div className="h-4 bg-neutral-300 rounded w-1/3"></div>
          <div className="space-y-4">
            <div className="h-14 bg-neutral-300 rounded-xl"></div>
            <div className="h-14 bg-neutral-300 rounded-xl"></div>
            <div className="h-14 bg-neutral-300 rounded-xl"></div>
          </div>
        </div>
      </div>

      {/* Featured Grid skeleton */}
      <div className="space-y-6">
        <div className="h-6 bg-neutral-300 rounded w-48"></div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="h-80 bg-neutral-200 rounded-2xl"></div>
          <div className="h-80 bg-neutral-200 rounded-2xl"></div>
          <div className="h-80 bg-neutral-200 rounded-2xl"></div>
        </div>
      </div>
    </div>
  );
}
