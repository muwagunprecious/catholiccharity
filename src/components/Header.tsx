"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, Search, X } from "lucide-react";
import { OFFICIAL_LINKS } from "@/data/siteData";

interface NavDropdownItem {
  label: string;
  href: string;
}

interface NavGroup {
  label: string;
  href?: string;
  items?: NavDropdownItem[];
}

const TOP_NAV: NavGroup[] = [
  {
    label: "WHAT WE DO",
    items: [
      { label: "Programs Overview", href: "/what-we-do" },
      { label: "Affordable Housing", href: "/programs/affordable-housing" },
      { label: "Food and Nutrition", href: "/programs/foundational-services" },
      { label: "Social Enterprise & Workforce", href: "/programs/workforce-development" },
      { label: "Immigration Services", href: "/programs/immigration-services" },
      { label: "Parish Engagement", href: "/programs/parish-engagement" },
    ],
  },
  {
    label: "WAYS TO GIVE",
    items: [
      { label: "Donate (Official Site)", href: OFFICIAL_LINKS.donate },
      { label: "Get Involved", href: "/get-involved" },
      { label: "Volunteer", href: "/volunteer" },
    ],
  },
  {
    label: "ADVOCACY",
    items: [
      { label: "Advocate for Human Dignity", href: "/get-involved#advocate" },
      { label: "Our Impact", href: "/our-impact" },
    ],
  },
  {
    label: "STORIES",
    href: "/human-stories",
  },
  {
    label: "ABOUT US",
    items: [
      { label: "Who We Are", href: "/about" },
      { label: "Our Mission", href: "/our-mission" },
      { label: "Our Impact", href: "/our-impact" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export default function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [lang, setLang] = useState<"EN" | "ES">("EN");
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setOpenDropdown(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", onOutside);
    document.addEventListener("keydown", onEsc);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      document.removeEventListener("keydown", onEsc);
    };
  }, []);

  return (
    <header ref={navRef} className="w-full z-50 relative">
      {/* Slim Deep-Plum Top Navigation Bar (Matches Screenshot 3) */}
      <div className="bg-[#23083A] text-white">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-8 h-12 flex items-center justify-between gap-4">
          {/* Left Primary Nav */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {TOP_NAV.map((group) => {
              const isOpen = openDropdown === group.label;
              if (group.href) {
                return (
                  <Link
                    key={group.label}
                    href={group.href}
                    className="text-[11px] font-semibold tracking-[0.09em] text-white/90 hover:text-white transition-colors"
                  >
                    {group.label}
                  </Link>
                );
              }

              return (
                <div
                  key={group.label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(group.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenDropdown(isOpen ? null : group.label)}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold tracking-[0.09em] text-white/90 hover:text-white py-3 transition-colors"
                  >
                    <span>{group.label}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 opacity-80 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isOpen && group.items && (
                    <div className="absolute left-0 top-full pt-0.5 w-60 z-50">
                      <div className="bg-white text-[#1F2937] border border-[#E5E7EB] shadow-xl py-2">
                        {group.items.map((item) => {
                          const isExternal = item.href.startsWith("http");
                          return isExternal ? (
                            <a
                              key={item.label}
                              href={item.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="block px-4 py-2 text-xs font-medium hover:bg-[#F8FAFC] hover:text-[#1E4E8C]"
                            >
                              {item.label}
                            </a>
                          ) : (
                            <Link
                              key={item.label}
                              href={item.href}
                              className="block px-4 py-2 text-xs font-medium hover:bg-[#F8FAFC] hover:text-[#1E4E8C]"
                            >
                              {item.label}
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="lg:hidden inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-white"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            <span>Menu</span>
          </button>

          {/* Right Utility Links */}
          <div className="flex items-center gap-6 text-xs text-white/90">
            <Link
              href="/contact"
              className="hidden sm:inline hover:text-white transition-colors"
            >
              Member Login
            </Link>
            <Link
              href="/news"
              className="hidden sm:inline hover:text-white transition-colors"
            >
              News
            </Link>
            <Link
              href="/our-impact"
              className="hidden md:inline hover:text-white transition-colors"
            >
              Publications
            </Link>
            <div className="flex items-center gap-1.5 text-[11px] font-semibold">
              <button
                type="button"
                onClick={() => setLang("EN")}
                className={`pb-0.5 transition-colors ${
                  lang === "EN"
                    ? "text-white border-b-2 border-[#2CB5A0]"
                    : "text-white/60 hover:text-white"
                }`}
              >
                EN
              </button>
              <span className="text-white/35">|</span>
              <button
                type="button"
                onClick={() => setLang("ES")}
                className={`pb-0.5 transition-colors ${
                  lang === "ES"
                    ? "text-white border-b-2 border-[#2CB5A0]"
                    : "text-white/60 hover:text-white"
                }`}
              >
                ES
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Brand + Action Bar (Overlays Hero on Homepage, Solid Deep Blue on Inner Pages) */}
      <div
        className={
          isHome
            ? "absolute top-12 left-0 right-0 z-40"
            : "bg-[#163B68] border-b border-white/10"
        }
      >
        <div className="max-w-[1380px] mx-auto px-4 sm:px-8 py-5 flex items-center justify-between gap-4">
          {/* Minimalist White Arch/Cross Brand Lockup */}
          <Link
            href="/"
            className="flex items-center gap-3.5 text-white group"
            aria-label="Catholic Charities USA Independent Concept Home"
          >
            <svg
              viewBox="0 0 40 58"
              className="w-8 h-11 sm:w-9 sm:h-12 text-white shrink-0"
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
            <div className="font-editorial text-lg sm:text-[22px] leading-[1.06] tracking-tight text-white">
              <span className="block">Catholic</span>
              <span className="block">Charities</span>
              <span className="block">USA</span>
            </div>
          </Link>

          {/* Right Action Controls: GET HELP, DONATE, Search */}
          <div className="flex items-center gap-3">
            <Link
              href="/contact#find-help"
              className="hidden sm:inline-flex items-center justify-center border border-white/85 hover:bg-white/15 text-white text-[11px] font-semibold uppercase tracking-[0.12em] px-6 py-3 rounded-[3px] transition-colors"
            >
              GET HELP
            </Link>
            <a
              href={OFFICIAL_LINKS.donate}
              target="_blank"
              rel="noopener noreferrer"
              title="Donate on the verified official Catholic Charities USA website"
              className="inline-flex items-center justify-center bg-white hover:bg-[#DCE8F5] text-[#23083A] text-[11px] font-semibold uppercase tracking-[0.12em] px-6 py-3 rounded-[3px] transition-colors"
            >
              DONATE
            </a>
            <Link
              href="/what-we-do"
              aria-label="Search programs"
              className="p-2 text-white/90 hover:text-white transition-colors"
            >
              <Search className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#23083A] text-white border-t border-white/10 px-6 py-6 space-y-4">
          {TOP_NAV.map((group) => (
            <div key={group.label} className="border-b border-white/10 pb-3">
              {group.href ? (
                <Link
                  href={group.href}
                  className="block text-xs font-semibold uppercase tracking-widest py-1"
                >
                  {group.label}
                </Link>
              ) : (
                <>
                  <p className="text-xs font-semibold uppercase tracking-widest text-white/60 mb-2">
                    {group.label}
                  </p>
                  <div className="pl-3 space-y-2">
                    {group.items?.map((item) =>
                      item.href.startsWith("http") ? (
                        <a
                          key={item.label}
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block text-sm text-white/90 hover:text-white"
                        >
                          {item.label}
                        </a>
                      ) : (
                        <Link
                          key={item.label}
                          href={item.href}
                          className="block text-sm text-white/90 hover:text-white"
                        >
                          {item.label}
                        </Link>
                      )
                    )}
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      )}
    </header>
  );
}
