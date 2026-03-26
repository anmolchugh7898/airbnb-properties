import SkeletonCard from "@/components/SkeletonCard";

export default function Loading() {
  return (
    <main className="min-h-screen bg-[#faf9f7]">
      {/* Header skeleton */}
      <div className="pt-32 pb-16 px-6 bg-[#111111]">
        <div className="max-w-6xl mx-auto space-y-4">
          <div className="h-4 w-24 bg-white/10 rounded-full animate-pulse" />
          <div className="h-10 w-56 bg-white/10 rounded-full animate-pulse" />
          <div className="h-px w-12 bg-[#c9a84c]/30" />
          <div className="h-5 w-80 bg-white/5 rounded-full animate-pulse" />
        </div>
      </div>

      {/* Cards skeleton */}
      <div className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 3 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
