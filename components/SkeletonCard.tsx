export default function SkeletonCard() {
  return (
    <div className="bg-white rounded-3xl overflow-hidden border border-gray-100 animate-pulse">
      <div className="h-56 md:h-64 bg-gray-100" />
      <div className="p-6 space-y-3">
        <div className="flex justify-between items-start">
          <div className="h-5 bg-gray-100 rounded-full w-2/3" />
          <div className="w-8 h-8 rounded-full bg-gray-100" />
        </div>
        <div className="h-4 bg-gray-100 rounded-full w-1/3" />
        <div className="h-4 bg-gray-100 rounded-full w-full" />
        <div className="h-4 bg-gray-100 rounded-full w-4/5" />
        <div className="flex gap-4 pt-4 border-t border-gray-50">
          <div className="h-3 bg-gray-100 rounded-full w-20" />
          <div className="h-3 bg-gray-100 rounded-full w-24" />
        </div>
      </div>
    </div>
  );
}
