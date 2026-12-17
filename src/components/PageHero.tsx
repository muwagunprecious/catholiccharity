import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  breadcrumbs: BreadcrumbItem[];
  image?: string;
  imageAlt?: string;
}

export default function PageHero({
  eyebrow,
  title,
  subtitle,
  breadcrumbs,
  image,
  imageAlt,
}: PageHeroProps) {
  return (
    <section className="bg-[#F8FAFC] border-b border-[#E5E7EB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs text-[#4B5563]">
            <li>
              <Link href="/" className="hover:text-[#1E4E8C] transition-colors">
                Home
              </Link>
            </li>
            {breadcrumbs.map((crumb) => (
              <li key={crumb.label} className="inline-flex items-center gap-1.5">
                <ChevronRight className="w-3.5 h-3.5 text-[#4B5563]/60" aria-hidden="true" />
                {crumb.href ? (
                  <Link
                    href={crumb.href}
                    className="hover:text-[#1E4E8C] transition-colors"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="font-medium text-[#1F2937]">{crumb.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <div
          className={`grid grid-cols-1 gap-10 items-center ${
            image ? "lg:grid-cols-12" : ""
          }`}
        >
          <div className={image ? "lg:col-span-6" : "max-w-3xl"}>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7A5B2E] mb-3">
              {eyebrow}
            </p>
            <h1 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-[#163B68] leading-[1.14] tracking-tight mb-5">
              {title}
            </h1>
            <p className="text-base sm:text-lg text-[#4B5563] leading-relaxed">
              {subtitle}
            </p>
          </div>

          {image && imageAlt && (
            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#E5E7EB] bg-white">
                <Image
                  src={image}
                  alt={imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
