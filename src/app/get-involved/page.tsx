import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import PageHero from "@/components/PageHero";
import DonationAppealSection from "@/components/DonationAppealSection";
import { OFFICIAL_LINKS } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Get Involved",
  description:
    "Discover verified ways to give, volunteer locally, advocate for human dignity, and partner with Catholic Charities communities.",
};

export default function GetInvolvedPage() {
  return (
    <>
      <PageHero
        eyebrow="Get Involved"
        title="Standing Together for a More Compassionate Future"
        subtitle="Whether you give through official channels, volunteer your time locally, advocate for fair policies, or partner through your organization, your participation builds stronger communities."
        breadcrumbs={[{ label: "Get Involved" }]}
        image="/images/program-parish.jpg"
        imageAlt="Community volunteers working together to organize food and essential supplies"
      />

      <section className="bg-white py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Volunteer */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border border-[#E5E7EB] p-8 sm:p-10 bg-[#F8FAFC]">
            <div className="lg:col-span-8 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#2E7D6B]">
                Hands-On Service
              </p>
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#163B68]">
                Volunteer in Your Community
              </h2>
              <p className="text-base text-[#4B5563] leading-relaxed">
                Local Catholic Charities agencies depend on hundreds of
                thousands of volunteers each year to staff food pantries, tutor
                children, mentor job seekers, welcome newcomers, and assist
                after disasters.
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <Link
                href="/volunteer"
                className="inline-flex items-center gap-2 bg-[#1E4E8C] hover:bg-[#163B68] text-white text-sm font-semibold uppercase tracking-wider px-6 py-3.5 transition-colors"
              >
                <span>Explore Volunteering</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Advocate */}
          <div
            id="advocate"
            className="scroll-mt-28 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border border-[#E5E7EB] p-8 sm:p-10 bg-white"
          >
            <div className="lg:col-span-8 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7A5B2E]">
                Public Policy &amp; Justice
              </p>
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#163B68]">
                Advocate for Human Dignity
              </h2>
              <p className="text-base text-[#4B5563] leading-relaxed">
                Direct service and public policy work hand in hand. Advocacy
                efforts champion affordable housing investments, nutrition
                programs, disaster recovery funding, and humane protections for
                vulnerable families and children.
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <a
                href={OFFICIAL_LINKS.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#1E4E8C] text-[#1E4E8C] hover:bg-[#1E4E8C] hover:text-white text-sm font-semibold uppercase tracking-wider px-6 py-3.5 transition-colors"
              >
                <span>Official Advocacy Center</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Partner */}
          <div
            id="partner"
            className="scroll-mt-28 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border border-[#E5E7EB] p-8 sm:p-10 bg-[#F8FAFC]"
          >
            <div className="lg:col-span-8 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1E4E8C]">
                Institutional Collaboration
              </p>
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#163B68]">
                Partner With Local &amp; National Initiatives
              </h2>
              <p className="text-base text-[#4B5563] leading-relaxed">
                Healthcare systems, foundations, corporations, universities, and
                parishes collaborate with Catholic Charities agencies to expand
                affordable housing, workforce pipelines, and rapid disaster
                supply logistics.
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 border border-[#1E4E8C] text-[#1E4E8C] hover:bg-[#1E4E8C] hover:text-white text-sm font-semibold uppercase tracking-wider px-6 py-3.5 transition-colors"
              >
                <span>Contact Information</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Careers */}
          <div
            id="careers"
            className="scroll-mt-28 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border border-[#E5E7EB] p-8 sm:p-10 bg-white"
          >
            <div className="lg:col-span-8 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7A5B2E]">
                Mission-Driven Careers
              </p>
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#163B68]">
                Careers in Humanitarian Service
              </h2>
              <p className="text-base text-[#4B5563] leading-relaxed">
                Social workers, housing developers, accredited legal
                representatives, disaster coordinators, and nonprofit leaders
                bring mission-driven excellence to agencies across the nation.
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <a
                href={OFFICIAL_LINKS.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#1E4E8C] text-[#1E4E8C] hover:bg-[#1E4E8C] hover:text-white text-sm font-semibold uppercase tracking-wider px-6 py-3.5 transition-colors"
              >
                <span>Official Career Portal</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <DonationAppealSection />
    </>
  );
}
