"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { IMPACT_STATS, ImpactStat } from "@/data/siteData";

function AnimatedCounter({
  target,
  suffix,
  active,
}: {
  target: number;
  suffix: string;
  active: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setCount(target);
      return;
    }

    let start: number | null = null;
    const duration = 1100;
    let rafId = 0;

    const step = (timestamp: number) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [active, target]);

  return (
    <span className="tabular-nums">
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function ImpactStatsSection({
  stats = IMPACT_STATS,
  showCta = true,
}: {
  stats?: ImpactStat[];
  showCta?: boolean;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="impact-heading"
      className="bg-[#0B4749] text-white py-20 lg:py-24"
    >
      <div className="max-w-[1260px] mx-auto px-4 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-12 border-b border-white/15">
          <h2
            id="impact-heading"
            className="font-editorial text-3xl sm:text-[2.4rem] font-normal text-white tracking-tight"
          >
            Together, We Make a Difference
          </h2>
          {showCta && (
            <Link
              href="/our-impact"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-white/85 hover:text-white transition-colors"
            >
              <span>Explore Our Impact</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          )}
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/15 pt-10">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`py-6 lg:py-2 ${
                index === 0 ? "lg:pr-8" : "lg:px-8"
              }`}
            >
              <p className="font-editorial text-4xl sm:text-[3.25rem] font-normal text-white leading-none tracking-tight">
                <AnimatedCounter
                  target={stat.value}
                  suffix={stat.suffix}
                  active={inView}
                />
              </p>
              <p className="text-xs sm:text-sm text-white/80 mt-3 font-normal tracking-wide">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
