import HeroSection from "@/components/HeroSection";
import ProgramTabsSection from "@/components/ProgramTabsSection";
import ProgramStoriesCarousel from "@/components/ProgramStoriesCarousel";
import ImpactStatsSection from "@/components/ImpactStatsSection";
import DonationAppealSection from "@/components/DonationAppealSection";
import NewsletterSection from "@/components/NewsletterSection";

export default function HomePage() {
  return (
    <>
      {/* 1. Full-bleed Centered Hero (Matches Screenshot 3) */}
      <HeroSection />

      {/* 2. Interactive Vertical Program Tabs + Large Documentary Photo (Matches Screenshot 2) */}
      <ProgramTabsSection />

      {/* 3. Ultra-Minimal 4-Column Program Stories Carousel (Matches Screenshot 1) */}
      <ProgramStoriesCarousel />

      {/* 4. Verified National Impact Strip */}
      <ImpactStatsSection />

      {/* 5. Official Giving Appeal (Directs to Verified Official Portal) */}
      <DonationAppealSection />

      {/* 6. Minimal Newsletter Bar */}
      <NewsletterSection />
    </>
  );
}
