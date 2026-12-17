import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink, MapPin } from "lucide-react";
import PageHero from "@/components/PageHero";
import NewsletterSection from "@/components/NewsletterSection";
import { OFFICIAL_LINKS } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Volunteer",
  description:
    "Explore meaningful local volunteer opportunities in food pantries, disaster relief, career mentoring, and parish social ministry.",
};

const VOLUNTEER_ROLES = [
  {
    title: "Food Pantry & Nutrition Support",
    commitment: "Flexible weekly or monthly shifts",
    description:
      "Stock fresh produce, welcome shoppers in choice-based neighborhood markets, or deliver nutritious meals to homebound older adults.",
  },
  {
    title: "Disaster Preparedness & Recovery",
    commitment: "On-call response & rebuilding weekends",
    description:
      "Join trained local response teams assembling emergency kits, staffing relief distribution points, or helping neighbors repair storm-damaged homes.",
  },
  {
    title: "Career & Youth Mentoring",
    commitment: "2–4 hours per week",
    description:
      "Share professional expertise through resume workshops, mock interviews, English conversation groups, or after-school tutoring.",
  },
  {
    title: "Parish Social Ministry",
    commitment: "Seasonal & year-round drives",
    description:
      "Coordinate coat distributions, school supply drives, and family welcome teams connecting your parish directly with diocesan social services.",
  },
];

export default function VolunteerPage() {
  return (
    <>
      <PageHero
        eyebrow="Volunteer"
        title="Share Your Time, Skills, and Compassion"
        subtitle="Volunteers are the heartbeat of local charitable service—turning neighborly goodwill into dignified, practical care every day."
        breadcrumbs={[
          { label: "Get Involved", href: "/get-involved" },
          { label: "Volunteer" },
        ]}
        image="/images/program-foundational.jpg"
        imageAlt="Friendly volunteer assisting a parent selecting fresh vegetables at a community food market"
      />

      <section className="bg-white py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7A5B2E] mb-3">
              Ways to Serve Locally
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#163B68]">
              Where Your Skills Make an Immediate Difference
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-14">
            {VOLUNTEER_ROLES.map((role) => (
              <div
                key={role.title}
                className="bg-[#F8FAFC] border border-[#E5E7EB] p-8"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#2E7D6B] mb-2">
                  {role.commitment}
                </p>
                <h3 className="font-editorial text-2xl font-bold text-[#163B68] mb-3">
                  {role.title}
                </h3>
                <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
                  {role.description}
                </p>
              </div>
            ))}
          </div>

          <div className="bg-[#163B68] text-white p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#DCE8F5] mb-3">
                <MapPin className="w-4 h-4" />
                <span>Connect With Your Local Agency</span>
              </div>
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-white mb-3">
                Ready to Volunteer Near You?
              </h2>
              <p className="text-sm sm:text-base text-[#DCE8F5] leading-relaxed">
                Volunteer onboarding and local schedules are managed directly by
                your diocesan Catholic Charities agency. Use the verified
                official agency finder to reach your nearest office.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={OFFICIAL_LINKS.findHelp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white text-[#163B68] hover:bg-[#DCE8F5] text-sm font-semibold uppercase tracking-wider px-6 py-3.5 transition-colors"
              >
                <span>Find Local Agency</span>
                <ExternalLink className="w-4 h-4" />
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center border border-white/40 hover:bg-white/10 text-white text-sm font-semibold uppercase tracking-wider px-6 py-3.5 transition-colors"
              >
                <span>Contact Details</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <NewsletterSection />
    </>
  );
}
