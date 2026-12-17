"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";

interface ProgramStoryCard {
  id: string;
  title: string;
  type: "FEATURE" | "ARTICLE" | "VIDEO" | "PODCAST";
  href: string;
  image: string;
  imageAlt: string;
  hasPlayButton?: boolean;
}

const PROGRAM_STORIES: ProgramStoryCard[] = [
  {
    id: "disaster-response",
    title: "Palm Beach plane crash triggers disaster response",
    type: "FEATURE",
    href: "/human-stories#rebuilding-after-the-storm",
    image: "/images/story-disaster.jpg",
    imageAlt: "Disaster response volunteers supporting local community members",
  },
  {
    id: "couple-family",
    title: "After nearly two decades, couple finally has baby they longed for",
    type: "ARTICLE",
    href: "/human-stories#home-for-the-garcia-family",
    image: "/images/program-immigration.jpg",
    imageAlt: "Young family smiling warmly together in a welcoming community space",
  },
  {
    id: "foster-to-family",
    title: "From foster to family: Zeke’s story",
    type: "VIDEO",
    href: "/human-stories#neighbors-serving-neighbors",
    image: "/images/program-foundational.jpg",
    imageAlt: "Parent and child together during a community family program",
    hasPlayButton: true,
  },
  {
    id: "responding-to-call",
    title: "Sister Mary Haddad: Responding to the call",
    type: "PODCAST",
    href: "/human-stories#new-beginnings-in-culinary-arts",
    image: "/images/mission-dignity.jpg",
    imageAlt: "Community leader in warm conversation at a sunlit table",
  },
  {
    id: "workforce-pathway",
    title: "Building pathways to employment through culinary training",
    type: "FEATURE",
    href: "/programs/workforce-development",
    image: "/images/program-workforce.jpg",
    imageAlt: "Hands-on vocational culinary training workshop",
  },
];

export default function ProgramStoriesCarousel() {
  const [startIndex, setStartIndex] = useState(0);
  const maxStart = Math.max(0, PROGRAM_STORIES.length - 4);

  const handlePrev = () => setStartIndex((i) => Math.max(0, i - 1));
  const handleNext = () => setStartIndex((i) => Math.min(maxStart, i + 1));

  const visibleStories = PROGRAM_STORIES.slice(startIndex, startIndex + 4);

  return (
    <section
      aria-labelledby="program-stories-heading"
      className="bg-white py-16 lg:py-24"
    >
      <div className="max-w-[1260px] mx-auto px-4 sm:px-8">
        {/* Header Row: Serif Title Left + Circular Arrows Right */}
        <div className="flex items-center justify-between gap-4 mb-10">
          <h2
            id="program-stories-heading"
            className="font-editorial text-3xl sm:text-[2.2rem] font-normal text-[#1F2937] tracking-tight"
          >
            Program Stories
          </h2>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              disabled={startIndex === 0}
              aria-label="Previous stories"
              className={`w-11 h-11 rounded-full border flex items-center justify-center transition-colors ${
                startIndex === 0
                  ? "border-[#CBD5E1] text-[#94A3B8] cursor-not-allowed"
                  : "border-[#0E5A5A] text-[#0E5A5A] hover:bg-[#0E5A5A] hover:text-white"
              }`}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              disabled={startIndex >= maxStart}
              aria-label="Next stories"
              className={`w-11 h-11 rounded-full border flex items-center justify-center transition-colors ${
                startIndex >= maxStart
                  ? "border-[#CBD5E1] text-[#94A3B8] cursor-not-allowed"
                  : "border-[#0E5A5A] text-[#0E5A5A] hover:bg-[#0E5A5A] hover:text-white"
              }`}
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* 4-Column Ultra-Minimal Story Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
          {visibleStories.map((story) => (
            <article key={story.id} className="group">
              <Link href={story.href} className="block">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#F8FAFC] mb-4">
                  <Image
                    src={story.image}
                    alt={story.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  {story.hasPlayButton && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      <span className="w-12 h-12 rounded-full border-2 border-white bg-black/25 backdrop-blur-[1px] flex items-center justify-center text-white transition-transform group-hover:scale-105">
                        <Play className="w-5 h-5 fill-white ml-0.5" />
                      </span>
                    </span>
                  )}
                </div>

                <h3 className="font-editorial text-[19px] leading-[1.32] font-normal text-[#0E5A5A] group-hover:text-[#1E4E8C] transition-colors mb-2.5">
                  {story.title}
                </h3>

                <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#4B5563]">
                  {story.type}
                </p>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
