import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { OFFICIAL_LINKS } from "@/data/siteData";

export default function DonationAppealSection() {
  return (
    <section
      id="donate"
      aria-labelledby="donation-heading"
      className="bg-[#FAF9F5] py-16 lg:py-24"
    >
      <div className="max-w-[1260px] mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center bg-white border border-[#E5E7EB]/80 overflow-hidden">
          {/* Left Documentary Photo */}
          <div className="lg:col-span-6 relative min-h-[260px] sm:min-h-[340px] lg:min-h-[380px]">
            <Image
              src="/images/mission-dignity.jpg"
              alt="Compassionate community support at a local Catholic Charities center"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          {/* Right Minimal Editorial Appeal */}
          <div className="lg:col-span-6 p-8 sm:p-12 lg:p-16">
            <h2
              id="donation-heading"
              className="font-editorial text-3xl sm:text-[2.4rem] font-normal text-[#1F2937] leading-[1.16] mb-4"
            >
              Your Compassion Can Change Lives
            </h2>
            <p className="text-[15px] text-[#4B5563] leading-relaxed mb-8 max-w-md">
              Help create opportunity, restore dignity, and bring hope to
              communities in need through the official giving portal.
            </p>

            <a
              href={OFFICIAL_LINKS.donate}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 bg-[#0E5A5A] hover:bg-[#0B4749] text-white text-xs font-semibold uppercase tracking-[0.14em] px-8 py-4 rounded-[3px] transition-colors"
            >
              <span>Support Catholic Charities</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

            <p className="text-[11px] text-[#4B5563]/85 mt-6 leading-relaxed">
              Independent concept site — donations are processed only at{" "}
              <a
                href={OFFICIAL_LINKS.donate}
                target="_blank"
                rel="noopener noreferrer"
                className="underline text-[#0E5A5A] hover:text-[#23083A]"
              >
                catholiccharitiesusa.org
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
