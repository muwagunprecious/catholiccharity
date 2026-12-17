import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProgramItem } from "@/data/siteData";

interface ProgramCardProps {
  program: ProgramItem;
  variant?: "featured" | "standard" | "horizontal";
}

export default function ProgramCard({
  program,
  variant = "standard",
}: ProgramCardProps) {
  if (variant === "horizontal") {
    return (
      <article className="group grid grid-cols-1 lg:grid-cols-12 bg-white border border-[#E5E7EB] overflow-hidden hover:border-[#1E4E8C]/40 transition-colors">
        <div className="lg:col-span-7 relative min-h-[260px] sm:min-h-[340px] overflow-hidden bg-[#F8FAFC]">
          <Image
            src={program.image}
            alt={program.imageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 58vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        </div>
        <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7A5B2E] mb-3">
              {program.category}
            </p>
            <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-[#1F2937] leading-snug mb-4 group-hover:text-[#1E4E8C] transition-colors">
              <Link href={program.href}>{program.title}</Link>
            </h3>
            <p className="text-[#4B5563] text-base leading-relaxed mb-6">
              {program.description}
            </p>
          </div>
          <div>
            <Link
              href={program.href}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1E4E8C] hover:text-[#163B68] transition-colors"
            >
              <span>Learn More</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group bg-white border border-[#E5E7EB] flex flex-col h-full overflow-hidden hover:border-[#1E4E8C]/40 transition-colors">
      <div
        className={`relative w-full overflow-hidden bg-[#F8FAFC] ${
          variant === "featured" ? "aspect-[16/10]" : "aspect-[4/3]"
        }`}
      >
        <Image
          src={program.image}
          alt={program.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
      </div>
      <div className="p-7 flex flex-col flex-1 justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7A5B2E] mb-2.5">
            {program.category}
          </p>
          <h3 className="font-editorial text-xl sm:text-2xl font-bold text-[#1F2937] leading-snug mb-3 group-hover:text-[#1E4E8C] transition-colors">
            <Link href={program.href}>{program.title}</Link>
          </h3>
          <p className="text-sm sm:text-[15px] text-[#4B5563] leading-relaxed mb-6">
            {program.description}
          </p>
        </div>

        <Link
          href={program.href}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#1E4E8C] hover:text-[#163B68] transition-colors pt-4 border-t border-[#E5E7EB]"
        >
          <span>Learn More</span>
          <ArrowRight
            className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </div>
    </article>
  );
}
