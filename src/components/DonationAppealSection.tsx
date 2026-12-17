import { ExternalLink } from "lucide-react";
import { OFFICIAL_LINKS } from "@/data/siteData";

export default function DonationAppealSection() {
  return (
    <section
      id="donate"
      aria-labelledby="donation-heading"
      className="bg-[#FAF9F5] border-y border-[#E5E7EB] py-16 lg:py-20"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-8 text-center">
        <h2
          id="donation-heading"
          className="font-editorial text-3xl sm:text-4xl font-normal text-[#163B68] mb-4"
        >
          Your Compassion Can Change Lives.
        </h2>
        <p className="text-sm sm:text-base text-[#4B5563] mb-8 max-w-xl mx-auto">
          Support verified humanitarian programs directly through the official
          Catholic Charities USA giving portal.
        </p>

        <a
          href={OFFICIAL_LINKS.donate}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 bg-[#1E4E8C] hover:bg-[#163B68] text-white text-xs font-semibold uppercase tracking-[0.14em] px-8 py-4 rounded-[3px] transition-colors"
        >
          <span>Support Catholic Charities</span>
          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
        </a>

        <p className="text-[11px] text-[#4B5563] mt-6 max-w-lg mx-auto">
          Independent website concept — no donations are collected on this site.
          Verify the official destination at{" "}
          <a
            href={OFFICIAL_LINKS.donate}
            target="_blank"
            rel="noopener noreferrer"
            className="underline text-[#1E4E8C]"
          >
            catholiccharitiesusa.org
          </a>
          .
        </p>
      </div>
    </section>
  );
}
