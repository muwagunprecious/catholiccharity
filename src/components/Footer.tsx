import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { OFFICIAL_CONTACT, OFFICIAL_LINKS } from "@/data/siteData";

export default function Footer() {
  return (
    <footer className="bg-[#23083A] text-white">
      <div className="max-w-[1260px] mx-auto px-4 sm:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-14 border-b border-white/15">
          {/* Brand & Verified Official Contact */}
          <div className="lg:col-span-4 space-y-6">
            <Link
              href="/"
              className="inline-flex items-center gap-3.5 text-white"
              aria-label="Catholic Charities USA Independent Concept Home"
            >
              <svg
                viewBox="0 0 40 58"
                className="w-8 h-11 text-white shrink-0"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M20 3V53M11 11H29"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <path
                  d="M9 53V34C9 25 14 19 20 15C26 19 31 25 31 34V53H9Z"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                />
              </svg>
              <div className="font-editorial text-xl leading-[1.06] tracking-tight text-white">
                <span className="block">Catholic</span>
                <span className="block">Charities</span>
                <span className="block">USA</span>
              </div>
            </Link>

            <div className="space-y-1 text-sm text-white/75 leading-relaxed">
              <p>{OFFICIAL_CONTACT.addressLine1}</p>
              <p>{OFFICIAL_CONTACT.addressLine2}</p>
              <p className="pt-2">
                <a
                  href={OFFICIAL_CONTACT.phoneHref}
                  className="hover:text-white transition-colors"
                >
                  {OFFICIAL_CONTACT.phone}
                </a>
                <span className="mx-2 text-white/30">|</span>
                <a
                  href={OFFICIAL_CONTACT.emailHref}
                  className="hover:text-white transition-colors"
                >
                  {OFFICIAL_CONTACT.email}
                </a>
              </p>
            </div>
          </div>

          {/* Minimal 4-Column Navigation */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
            <div>
              <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-white/55 mb-4">
                About
              </h3>
              <ul className="space-y-2.5 text-sm text-white/85">
                <li>
                  <Link href="/about" className="hover:text-white transition-colors">
                    Who We Are
                  </Link>
                </li>
                <li>
                  <Link href="/our-mission" className="hover:text-white transition-colors">
                    Our Mission
                  </Link>
                </li>
                <li>
                  <Link href="/our-impact" className="hover:text-white transition-colors">
                    Our Impact
                  </Link>
                </li>
                <li>
                  <Link href="/about#leadership" className="hover:text-white transition-colors">
                    Leadership
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-white/55 mb-4">
                Programs
              </h3>
              <ul className="space-y-2.5 text-sm text-white/85">
                <li>
                  <Link
                    href="/programs/affordable-housing"
                    className="hover:text-white transition-colors"
                  >
                    Affordable Housing
                  </Link>
                </li>
                <li>
                  <Link
                    href="/programs/immigration-services"
                    className="hover:text-white transition-colors"
                  >
                    Immigration Services
                  </Link>
                </li>
                <li>
                  <Link
                    href="/programs/workforce-development"
                    className="hover:text-white transition-colors"
                  >
                    Workforce Development
                  </Link>
                </li>
                <li>
                  <Link
                    href="/programs/foundational-services"
                    className="hover:text-white transition-colors"
                  >
                    Foundational Services
                  </Link>
                </li>
                <li>
                  <Link
                    href="/programs/parish-engagement"
                    className="hover:text-white transition-colors"
                  >
                    Parish Engagement
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-white/55 mb-4">
                Get Involved
              </h3>
              <ul className="space-y-2.5 text-sm text-white/85">
                <li>
                  <a
                    href={OFFICIAL_LINKS.donate}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-white transition-colors"
                  >
                    <span>Give</span>
                    <ExternalLink className="w-3 h-3 opacity-70" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <Link href="/volunteer" className="hover:text-white transition-colors">
                    Volunteer
                  </Link>
                </li>
                <li>
                  <Link
                    href="/get-involved#advocate"
                    className="hover:text-white transition-colors"
                  >
                    Advocate
                  </Link>
                </li>
                <li>
                  <Link
                    href="/get-involved#partner"
                    className="hover:text-white transition-colors"
                  >
                    Partner
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-white/55 mb-4">
                Resources
              </h3>
              <ul className="space-y-2.5 text-sm text-white/85">
                <li>
                  <Link href="/news" className="hover:text-white transition-colors">
                    News
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-white transition-colors">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link href="/privacy-policy" className="hover:text-white transition-colors">
                    Privacy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/privacy-policy#accessibility"
                    className="hover:text-white transition-colors"
                  >
                    Accessibility
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Clean Bottom Bar: Independent Concept Notice + Official Channels */}
        <div
          id="independent-disclaimer"
          className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-xs text-white/65"
        >
          <p className="max-w-2xl leading-relaxed">
            Independent website concept — not officially affiliated with or
            endorsed by Catholic Charities USA. No donations are collected here.
            Official site:{" "}
            <a
              href={OFFICIAL_LINKS.website}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/90 underline hover:text-white"
            >
              catholiccharitiesusa.org
            </a>
          </p>

          <div className="flex flex-wrap items-center gap-5 text-white/75 shrink-0">
            <a
              href={OFFICIAL_LINKS.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Facebook
            </a>
            <a
              href={OFFICIAL_LINKS.social.x}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              X
            </a>
            <a
              href={OFFICIAL_LINKS.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Instagram
            </a>
            <a
              href={OFFICIAL_LINKS.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={OFFICIAL_LINKS.social.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              YouTube
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
