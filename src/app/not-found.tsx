import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="bg-[#F8FAFC] py-28 lg:py-36">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7A5B2E] mb-3">
          404 &bull; Page Not Found
        </p>
        <h1 className="font-editorial text-4xl sm:text-5xl font-bold text-[#163B68] mb-5">
          We Could Not Find That Page
        </h1>
        <p className="text-base text-[#4B5563] leading-relaxed mb-8">
          The page you are looking for may have moved or is no longer available.
          Return to the homepage to explore our mission, programs, and community
          stories.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-[#1E4E8C] hover:bg-[#163B68] text-white text-sm font-semibold uppercase tracking-wider px-7 py-3.5 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Return to Homepage</span>
        </Link>
      </div>
    </section>
  );
}
