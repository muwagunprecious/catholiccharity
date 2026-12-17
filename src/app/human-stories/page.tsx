import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import DonationAppealSection from "@/components/DonationAppealSection";
import { HUMAN_STORIES } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Human Stories",
  description:
    "Every number represents a human story. Read dignified editorial stories of families finding stable housing, recovering from disasters, and building careers.",
};

export default function HumanStoriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Human Stories"
        title="Every Number Represents a Human Story."
        subtitle="Behind every statistic is a family, a senior, a worker, or a volunteer building a brighter tomorrow through mutual respect and compassionate support."
        breadcrumbs={[{ label: "Human Stories" }]}
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#F8FAFC] border border-[#E5E7EB] p-5 text-xs sm:text-sm text-[#4B5563] mb-14">
            <strong className="text-[#1F2937]">Editorial Note:</strong> The
            stories below are illustrative composite narratives created for this
            independent website concept to respectfully represent the types of
            humanitarian outcomes supported across local agencies.
          </div>

          <div className="space-y-20">
            {HUMAN_STORIES.map((story) => (
              <article
                key={story.id}
                id={story.id}
                className="scroll-mt-28 pb-16 border-b border-[#E5E7EB] last:border-b-0 last:pb-0"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden border border-[#E5E7EB] bg-[#F8FAFC] mb-8">
                  <Image
                    src={story.image}
                    alt={story.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 960px"
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs mb-3">
                  <span className="font-semibold uppercase tracking-[0.15em] text-[#2E7D6B]">
                    {story.category}
                  </span>
                  <span className="text-[#E5E7EB]">|</span>
                  <span className="text-[#4B5563]">{story.location}</span>
                </div>

                <h2 className="font-editorial text-2xl sm:text-3xl lg:text-4xl font-bold text-[#163B68] leading-tight mb-6">
                  {story.title}
                </h2>

                <div className="space-y-4 text-base text-[#4B5563] leading-relaxed mb-8">
                  {story.fullStory.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>

                <blockquote className="bg-[#F8FAFC] border-l-4 border-[#7A5B2E] p-6 sm:p-8">
                  <p className="font-editorial italic text-lg sm:text-xl text-[#1F2937] leading-relaxed mb-3">
                    &ldquo;{story.quote}&rdquo;
                  </p>
                  <footer className="text-xs font-semibold uppercase tracking-wider text-[#7A5B2E]">
                    — {story.quoteAttribution}
                  </footer>
                </blockquote>
              </article>
            ))}
          </div>
        </div>
      </section>

      <DonationAppealSection />
    </>
  );
}
