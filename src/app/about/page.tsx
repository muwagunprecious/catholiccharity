import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink, ShieldCheck } from "lucide-react";
import PageHero from "@/components/PageHero";
import DonationAppealSection from "@/components/DonationAppealSection";
import { OFFICIAL_LINKS } from "@/data/siteData";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about the national network of Catholic Charities member agencies serving more than 16 million people annually across the United States.",
};

const PILLARS = [
  {
    title: "A Century of Service",
    body: "Founded in 1910, the national Catholic Charities movement unites local diocesan agencies across the United States and its territories in a shared commitment to reducing poverty and strengthening families.",
  },
  {
    title: "Local Presence, National Reach",
    body: "More than 168 member agencies operate thousands of service sites—from rural food pantries to urban permanent housing residences—tailoring programs to each neighborhood's unique needs.",
  },
  {
    title: "Open to Everyone",
    body: "Guided by universal human dignity, services are offered to every neighbor in need without discrimination and regardless of religious, cultural, or socioeconomic background.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Who We Are"
        title="Standing With Vulnerable Communities Nationwide"
        subtitle="For more than a century, Catholic Charities agencies have united compassionate local action with national leadership to reduce poverty, support families, and empower communities."
        breadcrumbs={[{ label: "About Us" }]}
        image="/images/mission-dignity.jpg"
        imageAlt="Compassionate caseworker speaking warmly with an older community member"
      />

      {/* Core Network Overview */}
      <section className="bg-white py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7A5B2E] mb-3">
                National Humanitarian Network
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#163B68] leading-tight">
                Rooted in Compassion. Built for Lasting Impact.
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-5 text-base text-[#4B5563] leading-relaxed">
              <p>
                Catholic Charities USA serves as the national membership
                organization supporting local Catholic Charities agencies across
                the country. Together, the network represents one of the
                largest charitable social-service movements in the United
                States, reaching more than 16 million people every year.
              </p>
              <p>
                From responding to more than 50 natural and manmade disasters
                annually to managing over 38,000 permanent affordable housing
                units, local agencies pair immediate crisis care with long-term
                economic, educational, and housing stability.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 pt-12 border-t border-[#E5E7EB]">
            {PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="bg-[#F8FAFC] border border-[#E5E7EB] p-8"
              >
                <h3 className="font-editorial text-xl font-bold text-[#163B68] mb-3">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[#4B5563] leading-relaxed">
                  {pillar.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership & Stewardship */}
      <section
        id="leadership"
        className="bg-[#F8FAFC] border-y border-[#E5E7EB] py-20 lg:py-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7A5B2E]">
                Leadership &amp; Stewardship
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#163B68] leading-tight">
                Accountability and Transparent Governance
              </h2>
              <p className="text-base text-[#4B5563] leading-relaxed">
                Public trust is the foundation of effective humanitarian work.
                National governance, board oversight, independent financial
                audits, and annual impact reporting ensure that resources are
                stewarded responsibly for the people and communities served.
              </p>
              <div className="bg-white border border-[#E5E7EB] p-5 flex items-start gap-3.5 text-sm text-[#4B5563]">
                <ShieldCheck className="w-5 h-5 text-[#2E7D6B] shrink-0 mt-0.5" />
                <p>
                  To view current executive leadership, board of trustees,
                  IRS Form 990 filings, and audited financial statements, please
                  visit the official Catholic Charities USA website.
                </p>
              </div>
              <div className="flex flex-wrap gap-4 pt-2">
                <a
                  href={OFFICIAL_LINKS.annualReport}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#1E4E8C] hover:bg-[#163B68] text-white text-sm font-semibold uppercase tracking-wider px-6 py-3.5 transition-colors"
                >
                  <span>Official Annual Reports</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
                <Link
                  href="/our-mission"
                  className="inline-flex items-center gap-2 border border-[#1E4E8C] text-[#1E4E8C] hover:bg-[#1E4E8C] hover:text-white text-sm font-semibold uppercase tracking-wider px-6 py-3.5 transition-colors"
                >
                  <span>Read Our Mission</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#E5E7EB] bg-white">
                <Image
                  src="/images/program-parish.jpg"
                  alt="Community volunteers collaborating together to prepare food and care packages"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <DonationAppealSection />
    </>
  );
}
