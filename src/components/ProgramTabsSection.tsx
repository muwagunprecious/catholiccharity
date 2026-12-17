"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

interface TabProgram {
  id: string;
  label: string;
  href: string;
  image: string;
  imageAlt: string;
}

const TAB_PROGRAMS: TabProgram[] = [
  {
    id: "affordable-housing",
    label: "Affordable Housing",
    href: "/programs/affordable-housing",
    image: "/images/program-housing.jpg",
    imageAlt: "Affordable housing residential apartment community surrounded by trees",
  },
  {
    id: "food-and-nutrition",
    label: "Food and Nutrition",
    href: "/programs/foundational-services",
    image: "/images/program-foundational.jpg",
    imageAlt: "Volunteer helping a mother select fresh produce at a neighborhood food pantry",
  },
  {
    id: "integrated-health",
    label: "Integrated Health",
    href: "/programs/foundational-services",
    image: "/images/mission-dignity.jpg",
    imageAlt: "Compassionate counselor speaking warmly with an older community member",
  },
  {
    id: "disaster-relief",
    label: "Disaster Relief",
    href: "/programs/foundational-services",
    image: "/images/story-disaster.jpg",
    imageAlt: "Disaster relief volunteers distributing water and supplies to residents",
  },
  {
    id: "workforce-development",
    label: "Social Enterprise and Workforce Development",
    href: "/programs/workforce-development",
    image: "/images/program-workforce.jpg",
    imageAlt: "Culinary and vocational workforce training workshop",
  },
  {
    id: "immigration-services",
    label: "Immigration Services",
    href: "/programs/immigration-services",
    image: "/images/program-immigration.jpg",
    imageAlt: "Bilingual caseworker assisting a young family with community orientation",
  },
];

export default function ProgramTabsSection() {
  const [activeId, setActiveId] = useState<string>(TAB_PROGRAMS[0].id);
  const activeProgram =
    TAB_PROGRAMS.find((p) => p.id === activeId) ?? TAB_PROGRAMS[0];

  return (
    <section
      aria-label="Core Programs"
      className="bg-[#FAF9F5] py-16 lg:py-24"
    >
      <div className="max-w-[1260px] mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-0">
          {/* Left Vertical Tab List (Exact Screenshot 2 Layout) */}
          <div
            role="tablist"
            aria-label="Program categories"
            className="lg:col-span-4 lg:pt-12"
          >
            {TAB_PROGRAMS.map((item) => {
              const isActive = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveId(item.id)}
                  className={`w-full text-left px-6 py-5 text-[15px] leading-snug border-b border-[#E5E7EB] transition-colors ${
                    isActive
                      ? "bg-white text-[#0E6B6B] font-medium border-l-[3px] border-l-[#0E9384]"
                      : "bg-transparent text-[#1F2937] hover:bg-white/60 border-l-[3px] border-l-transparent"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Right Large Documentary Photograph */}
          <div className="lg:col-span-8">
            <Link
              href={activeProgram.href}
              className="group block relative aspect-[16/10] w-full overflow-hidden bg-[#E5E7EB]"
              aria-label={`Explore ${activeProgram.label}`}
            >
              <Image
                key={activeProgram.id}
                src={activeProgram.image}
                alt={activeProgram.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
