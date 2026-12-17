import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink, MapPin } from "lucide-react";
import PageHero from "@/components/PageHero";
import ProgramCard from "@/components/ProgramCard";
import DonationAppealSection from "@/components/DonationAppealSection";
import { OFFICIAL_LINKS, PROGRAMS } from "@/data/siteData";

export const metadata: Metadata = {
  title: "What We Do",
  description:
    "Explore five core areas of humanitarian service: Affordable Housing, Workforce Development, Immigration Services, Foundational Services, and Parish Engagement.",
};

export default function WhatWeDoPage() {
  return (
    <>
      <PageHero
        eyebrow="What We Do"
        title="Programs That Restore Dignity and Opportunity"
        subtitle="Across five core areas of service, local agencies deliver compassionate care tailored to the urgent and long-term needs of their communities."
        breadcrumbs={[{ label: "What We Do" }]}
      />

      {/* Programs List */}
      <section className="bg-white py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {PROGRAMS.map((program) => (
            <ProgramCard
              key={program.slug}
              program={program}
              variant="horizontal"
            />
          ))}
        </div>
      </section>

      {/* Find Local Help Callout */}
      <section
        id="find-help"
        className="bg-[#163B68] text-white py-16 lg:py-20"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#DCE8F5] mb-3">
              <MapPin className="w-4 h-4" />
              <span>Need Assistance?</span>
            </div>
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-white mb-3">
              Find a Local Catholic Charities Agency Near You
            </h2>
            <p className="text-sm sm:text-base text-[#DCE8F5] leading-relaxed">
              Direct food, housing, legal, and emergency services are provided
              by local diocesan agencies across the country. Use the official
              Catholic Charities USA agency finder to locate verified support in
              your ZIP code.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <a
              href={OFFICIAL_LINKS.findHelp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-white text-[#163B68] hover:bg-[#DCE8F5] text-sm font-semibold uppercase tracking-wider px-6 py-3.5 transition-colors"
            >
              <span>Official Agency Finder</span>
              <ExternalLink className="w-4 h-4" />
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center border border-white/40 hover:bg-white/10 text-white text-sm font-semibold uppercase tracking-wider px-6 py-3.5 transition-colors"
            >
              <span>Contact Info</span>
            </Link>
          </div>
        </div>
      </section>

      <DonationAppealSection />
    </>
  );
}
