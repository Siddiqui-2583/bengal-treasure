import { VideoHeroSection } from "@/components/home/VideoHeroSection";
import { CategoryBanner } from "@/components/home/CategoryBanner";
import { FeaturedProductsSection } from "@/components/home/FeaturedProductsSection";
import { AboutSection } from "@/components/home/AboutSection";
import { FeaturesSection } from "@/components/home/FeaturesSection";
import { DesignerSection } from "@/components/home/DesignerSection";
import { VisionMissionSection } from "@/components/home/VisionMissionSection";
import { AffiliationSection } from "@/components/home/AffiliationSection";
import { GallerySection } from "@/components/home/GallerySection";

export default function HomePage() {
  return (
    <>
      <VideoHeroSection />
      <CategoryBanner />
      <FeaturedProductsSection />
      <AboutSection />
      <FeaturesSection />
      <DesignerSection />
      <VisionMissionSection />
      <AffiliationSection />
      <GallerySection />
    </>
  );
}
