import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink } from "lucide-react";
import PageHero from "@/components/PageHero";
import DonationAppealSection from "@/components/DonationAppealSection";
import { OFFICIAL_LINKS, PROGRAMS } from "@/data/siteData";

export function generateStaticParams() {
  return PROGRAMS.map((program) => ({ slug: program.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const program = PROGRAMS.find((p) => p.slug === slug);
  if (!program) return { title: "Program Not Found" };

  return {
    title: program.title,
    description: program.description,
  };
}

export default async function ProgramDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const program = PROGRAMS.find((p) => p.slug === slug);
  if (!program) notFound();

  const otherPrograms = PROGRAMS.filter((p) => p.slug !== slug);

  return (
    <>
      <PageHero
        eyebrow={program.category}
        title={program.title}
        subtitle={program.description}
        breadcrumbs={[
          { label: "What We Do", href: "/what-we-do" },
          { label: program.shortTitle },
        ]}
        image={program.image}
        imageAlt={program.imageAlt}
      />

      {/* Program Deep Dive */}
      <section className="bg-white py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-7 space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7A5B2E]">
                Program Overview
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#163B68] leading-tight">
                How This Work Strengthens Communities
              </h2>
              <p className="text-base sm:text-lg text-[#4B5563] leading-relaxed">
                {program.longDescription}
              </p>

              <div className="pt-4">
                <h3 className="font-editorial text-2xl font-bold text-[#163B68] mb-5">
                  Core Service Areas
                </h3>
                <ul className="space-y-4">
                  {program.keyFocusAreas.map((area) => (
                    <li
                      key={area}
                      className="flex items-start gap-3.5 text-[#1F2937] text-base leading-relaxed"
                    >
                      <CheckCircle2
                        className="w-5 h-5 text-[#2E7D6B] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Sidebar Highlight */}
            <aside className="lg:col-span-5 space-y-6">
              <div className="bg-[#163B68] text-white p-8 sm:p-10">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#DCE8F5] mb-3">
                  National Reach
                </p>
                <p className="font-editorial text-xl sm:text-2xl leading-snug mb-6">
                  {program.impactHighlight}
                </p>
                <Link
                  href="/our-impact"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#DCE8F5]"
                >
                  <span>View National Impact Data</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="bg-[#F8FAFC] border border-[#E5E7EB] p-8 space-y-4">
                <h3 className="font-editorial text-xl font-bold text-[#163B68]">
                  Looking for Local Services?
                </h3>
                <p className="text-sm text-[#4B5563] leading-relaxed">
                  Local diocesan agencies administer direct assistance in your
                  community. Connect through the verified official Catholic
                  Charities USA agency finder.
                </p>
                <div className="flex flex-col gap-3 pt-2">
                  <a
                    href={OFFICIAL_LINKS.findHelp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-[#1E4E8C] hover:bg-[#163B68] text-white text-xs font-semibold uppercase tracking-wider px-5 py-3 transition-colors"
                  >
                    <span>Find a Local Agency</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <Link
                    href="/volunteer"
                    className="inline-flex items-center justify-center border border-[#1E4E8C] text-[#1E4E8C] hover:bg-[#1E4E8C] hover:text-white text-xs font-semibold uppercase tracking-wider px-5 py-3 transition-colors"
                  >
                    <span>Volunteer Opportunities</span>
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Explore Other Programs */}
      <section className="bg-[#F8FAFC] border-t border-[#E5E7EB] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#163B68]">
              Explore Other Service Areas
            </h2>
            <Link
              href="/what-we-do"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E4E8C] hover:text-[#163B68]"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>All Programs</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {otherPrograms.map((item) => (
              <Link
                key={item.slug}
                href={item.href}
                className="bg-white border border-[#E5E7EB] p-6 hover:border-[#1E4E8C]/50 transition-colors flex flex-col justify-between group"
              >
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7A5B2E] mb-2">
                    {item.category}
                  </p>
                  <h3 className="font-editorial text-lg font-bold text-[#163B68] group-hover:text-[#1E4E8C] mb-2">
                    {item.shortTitle}
                  </h3>
                  <p className="text-xs text-[#4B5563] leading-relaxed mb-4">
                    {item.description}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E4E8C]">
                  <span>Learn More</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <DonationAppealSection />
    </>
  );
}
