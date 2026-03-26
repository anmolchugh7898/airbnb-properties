import SkeletonCard from "@/components/SkeletonCard";

export default function Loading() {
  return (
    <main className="min-h-screen bg-[#faf9f7]">
      {/* Hero skeleton */}
      <div className="h-screen bg-gray-100 animate-pulse" />

      {/* Cards skeleton */}
      <div className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="h-6 w-32 bg-gray-200 rounded-full animate-pulse mb-4" />
          <div className="h-10 w-64 bg-gray-200 rounded-full animate-pulse mb-14" />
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
