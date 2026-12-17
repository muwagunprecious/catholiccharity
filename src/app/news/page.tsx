import type { Metadata } from "next";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import PageHero from "@/components/PageHero";
import NewsletterSection from "@/components/NewsletterSection";
import { NEWS_ARTICLES, OFFICIAL_LINKS } from "@/data/siteData";

export const metadata: Metadata = {
  title: "News and Updates",
  description:
    "Editorial features and program perspectives on affordable housing, disaster preparedness, and dignified community nutrition.",
};

export default function NewsPage() {
  return (
    <>
      <PageHero
        eyebrow="News & Perspectives"
        title="Latest News and Updates"
        subtitle="In-depth features on housing policy, disaster resilience, and community-led innovations addressing poverty across America."
        breadcrumbs={[{ label: "News and Updates" }]}
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#F8FAFC] border border-[#DCE8F5] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-14">
            <p className="text-xs sm:text-sm text-[#4B5563]">
              <strong className="text-[#1F2937]">Sample Editorial Content:</strong>{" "}
              Articles on this concept website are illustrative editorial
              features. For official press releases and breaking disaster
              updates, visit the official Catholic Charities USA newsroom.
            </p>
            <a
              href={OFFICIAL_LINKS.website}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#1E4E8C] hover:text-[#163B68]"
            >
              <span>Official Website</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="space-y-20">
            {NEWS_ARTICLES.map((article) => (
              <article
                key={article.id}
                id={article.id}
                className="scroll-mt-28 pb-16 border-b border-[#E5E7EB] last:border-b-0 last:pb-0"
              >
                <div className="flex flex-wrap items-center gap-3 text-xs mb-3">
                  <span className="font-semibold uppercase tracking-[0.14em] text-[#1E4E8C]">
                    {article.category}
                  </span>
                  <span className="text-[#E5E7EB]">|</span>
                  <time className="text-[#4B5563]">{article.date}</time>
                  <span className="text-[#E5E7EB]">|</span>
                  <span className="text-[#7A5B2E] font-medium">
                    {article.sampleLabel}
                  </span>
                </div>

                <h2 className="font-editorial text-2xl sm:text-3xl lg:text-4xl font-bold text-[#163B68] leading-tight mb-6">
                  {article.title}
                </h2>

                <div className="relative aspect-[16/9] w-full overflow-hidden border border-[#E5E7EB] bg-[#F8FAFC] mb-8">
                  <Image
                    src={article.image}
                    alt={article.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 960px"
                    className="object-cover"
                  />
                </div>

                <div className="space-y-4 text-base text-[#4B5563] leading-relaxed">
                  {article.body.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <NewsletterSection />
    </>
  );
}
