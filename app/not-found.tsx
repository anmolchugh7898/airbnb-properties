import Link from "next/link";
import { BRAND } from "@/lib/constants";
import { Home, ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] flex flex-col items-center justify-center px-6 text-center relative overflow-hidden">
      {/* Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(201,168,76,0.08)_0%,transparent_65%)]" />

      <div className="relative">
        {/* Big 404 */}
        <p className="font-serif text-[160px] md:text-[220px] font-bold text-white/5 leading-none select-none mb-0">
          404
        </p>
        <div className="-mt-8 md:-mt-14">
          <div className="h-0.5 w-12 bg-[#c9a84c] mx-auto mb-6" />
          <p className="section-label mb-4">Page Not Found</p>
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-white mb-4">
            This page doesn&apos;t exist
          </h1>
          <p className="text-gray-500 text-base max-w-sm mx-auto leading-relaxed mb-10">
            The property or page you&apos;re looking for may have moved or the
            URL might be incorrect.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 bg-[#c9a84c] hover:bg-[#b8963e] text-white font-semibold px-8 py-3.5 rounded-full text-sm transition-all duration-200 hover:scale-105"
            >
              <Home className="w-4 h-4" />
              Back to Home
            </Link>
            <Link
              href="/properties"
              className="inline-flex items-center gap-2 text-gray-500 hover:text-white font-medium text-sm transition-colors"
            >
              Browse all properties
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <p className="text-gray-700 text-xs mt-12">{BRAND.name}</p>
        </div>
      </div>
    </main>
  );
}
