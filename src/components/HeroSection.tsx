import Image from "next/image";

export default function HeroSection() {
  return (
    <section
      aria-label="Hero"
      className="relative w-full min-h-[78vh] lg:min-h-[84vh] flex items-center justify-center overflow-hidden bg-[#163B68]"
    >
      {/* Full-bleed Documentary Photograph */}
      <Image
        src="/images/hero-community.jpg"
        alt="Community volunteers and neighbors working together during humanitarian outreach"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Deep teal-navy documentary overlay matching screenshot mood */}
      <div
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(18,32,48,0.52)_0%,rgba(16,52,66,0.62)_55%,rgba(14,76,82,0.82)_100%)]"
        aria-hidden="true"
      />

      {/* Centered Minimalist Typography (Exact Layout & Concise Copy) */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center pt-24 pb-16">
        <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[4rem] font-normal text-white leading-[1.12] tracking-tight mb-6">
          Working to Reduce Poverty
          <br className="hidden sm:inline" /> in America
        </h1>

        <p className="text-base sm:text-lg text-white/95 leading-relaxed max-w-2xl mx-auto font-normal">
          Catholic Charities USA supports a national network of agencies
          committed to encountering those along the margins, regardless of their
          faith. Join us in providing help and creating hope for those in need.
        </p>
      </div>
    </section>
  );
}
