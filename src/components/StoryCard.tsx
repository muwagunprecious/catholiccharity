import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StoryItem } from "@/data/siteData";

export default function StoryCard({
  story,
  featured = false,
}: {
  story: StoryItem;
  featured?: boolean;
}) {
  return (
    <article
      className={`group bg-white border border-[#E5E7EB] overflow-hidden flex flex-col ${
        featured ? "lg:grid lg:grid-cols-12" : "h-full"
      }`}
    >
      <div
        className={`relative overflow-hidden bg-[#F8FAFC] ${
          featured
            ? "lg:col-span-6 min-h-[280px] lg:min-h-[380px]"
            : "aspect-[4/3] w-full"
        }`}
      >
        <Image
          src={story.image}
          alt={story.imageAlt}
          fill
          sizes={
            featured
              ? "(max-width: 1024px) 100vw, 50vw"
              : "(max-width: 768px) 100vw, 33vw"
          }
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </div>

      <div
        className={`p-7 sm:p-8 flex flex-col justify-between ${
          featured ? "lg:col-span-6 lg:p-10" : "flex-1"
        }`}
      >
        <div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs mb-3">
            <span className="font-semibold uppercase tracking-[0.14em] text-[#2E7D6B]">
              {story.category}
            </span>
            <span className="text-[#E5E7EB]" aria-hidden="true">
              |
            </span>
            <span className="text-[#4B5563]">{story.location}</span>
          </div>

          <h3
            className={`font-editorial font-bold text-[#1F2937] leading-snug mb-3 group-hover:text-[#1E4E8C] transition-colors ${
              featured ? "text-2xl sm:text-3xl" : "text-xl"
            }`}
          >
            <Link href={`/human-stories#${story.id}`}>{story.title}</Link>
          </h3>

          <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed mb-6">
            {story.excerpt}
          </p>

          {featured && (
            <blockquote className="border-l-2 border-[#7A5B2E] pl-4 italic text-sm text-[#4B5563] mb-6">
              &ldquo;{story.quote}&rdquo;
            </blockquote>
          )}
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-[#E5E7EB]">
          <Link
            href={`/human-stories#${story.id}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#1E4E8C] hover:text-[#163B68] transition-colors"
          >
            <span>Read the Story</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
          {story.isIllustrative && (
            <span className="text-[11px] text-[#4B5563]">
              Illustrative story
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
