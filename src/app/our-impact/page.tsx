import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import PageHero from "@/components/PageHero";
import ImpactStatsSection from "@/components/ImpactStatsSection";
import DonationAppealSection from "@/components/DonationAppealSection";
import { OFFICIAL_LINKS } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Our Impact",
  description:
    "Verified national impact statistics across Catholic Charities USA member agencies: over 16 million people served, 38,000+ permanent housing units, and 28M+ meals annually.",
};

const DETAILED_METRICS = [
  {
    category: "Housing & Shelter Stability",
    headline: "38,000+ Permanent Units & 2.8M+ Nights of Shelter",
    details:
      "Member agencies manage, authorize, or construct more than 38,000 permanent affordable housing units—including roughly 13,000 units dedicated to seniors, veterans, and people with disabilities, and 7,000 units for families—while also providing over 2.8 million nights of emergency shelter annually.",
  },
  {
    category: "Food & Nutrition Security",
    headline: "28 Million+ Meals & Food Distributions Annually",
    details:
      "Through neighborhood choice pantries, mobile produce markets, soup kitchens, and home-delivered senior meals, local agencies help ensure children, working parents, and older adults have consistent access to nutritious food.",
  },
  {
    category: "Disaster Preparedness & Relief",
    headline: "50–60 Disasters Met With Care Every Year",
    details:
      "Averaging nearly one disaster response each week, agencies deliver emergency water, food, and shelter immediately after hurricanes, floods, wildfires, and tornadoes—and remain present for months of long-term home recovery.",
  },
  {
    category: "Nationwide Network Reach",
    headline: "168+ Diocesan Agencies Serving 16M+ Neighbors",
    details:
      "Operating across the United States and its territories, Catholic Charities agencies serve more than 16 million people annually regardless of faith, race, or background.",
  },
];

export default function OurImpactPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Impact"
        title="Measurable Compassion Across Every Community"
        subtitle="Behind every figure is a neighbor who found safe shelter, a parent who brought home fresh groceries, or a community that rebuilt together after disaster."
        breadcrumbs={[{ label: "Our Impact" }]}
      />

      <ImpactStatsSection showCta={false} />

      <section className="bg-white py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7A5B2E] mb-3">
              Verified Reporting Breakdown
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#163B68]">
              How National Stewardship Translates to Local Outcomes
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {DETAILED_METRICS.map((item) => (
              <div
                key={item.category}
                className="bg-[#F8FAFC] border border-[#E5E7EB] p-8 sm:p-10"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#2E7D6B] mb-2">
                  {item.category}
                </p>
                <h3 className="font-editorial text-2xl font-bold text-[#163B68] mb-4">
                  {item.headline}
                </h3>
                <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
                  {item.details}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14 bg-[#DCE8F5]/45 border border-[#DCE8F5] p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h3 className="font-editorial text-xl font-bold text-[#163B68] mb-1">
                Verify Data in Official Annual Reports
              </h3>
              <p className="text-sm text-[#4B5563]">
                All national figures cited on this concept website are drawn
                from publicly published Catholic Charities USA annual reports
                and network surveys.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={OFFICIAL_LINKS.annualReport}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#1E4E8C] hover:bg-[#163B68] text-white text-xs font-semibold uppercase tracking-wider px-5 py-3 transition-colors"
              >
                <span>Official Reports</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <Link
                href="/human-stories"
                className="inline-flex items-center gap-2 bg-white border border-[#1E4E8C] text-[#1E4E8C] hover:bg-[#1E4E8C] hover:text-white text-xs font-semibold uppercase tracking-wider px-5 py-3 transition-colors"
              >
                <span>Read Human Stories</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <DonationAppealSection />
    </>
  );
}
