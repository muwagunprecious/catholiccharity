import Link from "next/link";
import { ExternalLink, Mail, MapPin, Phone, ShieldAlert } from "lucide-react";
import {
  INDEPENDENT_DISCLAIMER,
  OFFICIAL_CONTACT,
  OFFICIAL_LINKS,
} from "@/data/siteData";

export default function Footer() {
  return (
    <footer className="bg-[#163B68] text-white border-t border-[#1E4E8C]">
      {/* Prominent Independent Project Disclaimer Banner */}
      <div
        id="independent-disclaimer"
        className="bg-[#112E52] border-b border-white/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col md:flex-row items-start md:items-center gap-4">
          <div className="flex items-start gap-3">
            <ShieldAlert
              className="w-5 h-5 text-[#DCE8F5] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <p className="text-xs sm:text-sm text-[#DCE8F5] leading-relaxed">
              {INDEPENDENT_DISCLAIMER}
            </p>
          </div>
          <a
            href={OFFICIAL_LINKS.website}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-white border border-white/30 hover:bg-white hover:text-[#163B68] px-4 py-2 transition-colors"
          >
            <span>Official Website</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Brand & Verified Official Contact */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/10 border border-white/20 flex items-center justify-center shrink-0">
                <svg
                  viewBox="0 0 32 32"
                  className="w-6 h-6 text-white"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M16 5V27M9 12.5H23"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="square"
                  />
                </svg>
              </div>
              <div>
                <p className="font-editorial text-xl font-bold tracking-tight text-white">
                  Catholic Charities USA
                </p>
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#DCE8F5]">
                  Independent Website Concept
                </p>
              </div>
            </div>

            <p className="text-sm text-[#DCE8F5] leading-relaxed max-w-sm">
              Inspired by a national network of compassionate service rooted in
              human dignity, working together across local communities to reduce
              poverty and cultivate hope for every neighbor.
            </p>

            <div className="space-y-2.5 text-sm text-[#DCE8F5] pt-2 border-t border-white/15">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/75">
                Verified Official Organization Contact
              </p>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-[#DCE8F5]" aria-hidden="true" />
                <span>
                  {OFFICIAL_CONTACT.addressLine1}
                  <br />
                  {OFFICIAL_CONTACT.addressLine2}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 shrink-0 text-[#DCE8F5]" aria-hidden="true" />
                <a
                  href={OFFICIAL_CONTACT.phoneHref}
                  className="hover:text-white underline-offset-4 hover:underline"
                >
                  {OFFICIAL_CONTACT.phone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 shrink-0 text-[#DCE8F5]" aria-hidden="true" />
                <a
                  href={OFFICIAL_CONTACT.emailHref}
                  className="hover:text-white underline-offset-4 hover:underline"
                >
                  {OFFICIAL_CONTACT.email}
                </a>
              </div>
            </div>
          </div>

          {/* 4 Navigation Columns */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
            <div>
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-white mb-4">
                About
              </h3>
              <ul className="space-y-3 text-sm text-[#DCE8F5]">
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
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-white mb-4">
                Programs
              </h3>
              <ul className="space-y-3 text-sm text-[#DCE8F5]">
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
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-white mb-4">
                Get Involved
              </h3>
              <ul className="space-y-3 text-sm text-[#DCE8F5]">
                <li>
                  <a
                    href={OFFICIAL_LINKS.donate}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-white transition-colors"
                  >
                    <span>Give</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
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
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-white mb-4">
                Resources
              </h3>
              <ul className="space-y-3 text-sm text-[#DCE8F5]">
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
                  <Link
                    href="/privacy-policy"
                    className="hover:text-white transition-colors"
                  >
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

        {/* Bottom Official Links & Social Row */}
        <div className="mt-14 pt-8 border-t border-white/15 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-xs text-[#DCE8F5]">
          <div className="space-y-1">
            <p>
              Independent Concept Project &bull; Not affiliated with or endorsed
              by Catholic Charities USA.
            </p>
            <p className="text-white/70">
              Official organization:{" "}
              <a
                href={OFFICIAL_LINKS.website}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-white"
              >
                www.catholiccharitiesusa.org
              </a>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <span className="text-white/70 uppercase tracking-wider text-[11px]">
              Official Channels:
            </span>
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
