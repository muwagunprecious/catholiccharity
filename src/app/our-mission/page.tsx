import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import NewsletterSection from "@/components/NewsletterSection";

export const metadata: Metadata = {
  title: "Our Mission",
  description:
    "Faith in Action. Hope for Everyone. Discover the humanitarian mission, core values, and commitment to human dignity guiding charitable service.",
};

const CORE_VALUES = [
  {
    number: "01",
    title: "Inherent Human Dignity",
    description:
      "Every person is worthy of respect, safety, and opportunity. Programs are designed to uphold dignity—treating every neighbor as an active partner in their own future.",
  },
  {
    number: "02",
    title: "Compassion Without Condition",
    description:
      "Assistance is extended freely to individuals and families regardless of religious belief, nationality, age, or background.",
  },
  {
    number: "03",
    title: "Solidarity & Community",
    description:
      "Poverty is never solved in isolation. Lasting change grows when parishes, nonprofits, public institutions, and neighbors work side by side.",
  },
  {
    number: "04",
    title: "Pathways to Self-Sufficiency",
    description:
      "While emergency relief addresses urgent hunger and shelter needs, long-term housing, education, and workforce programs empower families to thrive.",
  },
];

export default function OurMissionPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Mission"
        title="Faith in Action. Hope for Everyone."
        subtitle="To provide service to people in need, to advocate for justice in social structures, and to call the entire church and other people of good will to do the same."
        breadcrumbs={[
          { label: "About Us", href: "/about" },
          { label: "Our Mission" },
        ]}
        image="/images/hero-community.jpg"
        imageAlt="Volunteers and community members sharing fresh produce boxes in warm daylight"
      />

      {/* Editorial Mission Essay */}
      <section className="bg-white py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7A5B2E]">
                Rooted in Service
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#163B68] leading-tight">
                Addressing Both Immediate Needs and Systemic Poverty
              </h2>
              <p className="text-base text-[#4B5563] leading-relaxed">
                True charity is both tender and courageous. It meets a family
                with warm food, safe shelter, and compassionate listening in a
                moment of crisis—and it works steadily to build affordable
                homes, expand job training, and strengthen policies that lift
                entire communities out of poverty.
              </p>
              <p className="text-base text-[#4B5563] leading-relaxed">
                Inspired by centuries of Catholic social teaching, local
                agencies serve as trusted anchors in neighborhoods across every
                state and U.S. territory, bridging faith-based compassion with
                evidence-informed social work.
              </p>
              <div className="pt-2">
                <Link
                  href="/what-we-do"
                  className="inline-flex items-center gap-2 bg-[#1E4E8C] hover:bg-[#163B68] text-white text-sm font-semibold uppercase tracking-wider px-7 py-3.5 transition-colors"
                >
                  <span>Explore Our Programs</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#E5E7EB]">
                <Image
                  src="/images/program-foundational.jpg"
                  alt="Volunteer helping a mother select fresh vegetables at a market-style community food pantry"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Four Guiding Values */}
      <section className="bg-[#F8FAFC] border-y border-[#E5E7EB] py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7A5B2E] mb-3">
              Guiding Principles
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#163B68]">
              Values That Shape Every Program
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {CORE_VALUES.map((val) => (
              <div
                key={val.number}
                className="bg-white border border-[#E5E7EB] p-8 sm:p-10"
              >
                <span className="font-editorial text-3xl font-bold text-[#DCE8F5] block mb-3">
                  {val.number}
                </span>
                <h3 className="font-editorial text-2xl font-bold text-[#163B68] mb-3">
                  {val.title}
                </h3>
                <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <NewsletterSection />
    </>
  );
}
