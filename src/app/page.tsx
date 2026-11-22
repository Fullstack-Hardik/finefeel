import { StickyNav } from "@/components/StickyNav";
import { HeroSection } from "@/components/HeroSection";
import { ClientMarquee } from "@/components/ClientMarquee";
import { AboutSection } from "@/components/AboutSection";
import { Skiper47Carousel } from "@/components/Skiper47Carousel";
import { ProductArchitectureSection } from "@/components/ProductArchitectureSection";
import { ProofGrid } from "@/components/ProofGrid";
import { ReviewsSection } from "@/components/ReviewsSection";
import { BlogsSection } from "@/components/BlogsSection";
import { SmoothFAQ } from "@/components/SmoothFAQ";
import { CloudAtlas } from "@/components/CloudAtlas";
import { DoodleCrewFooter } from "@/components/ui/doodle-crew-footer";

export default function Home() {
  return (
    <div className="relative flex flex-col min-h-screen text-[#162a22]">
      {/* Cloud Atlas Fixed Sky Background covering the whole page */}
      <CloudAtlas speed={0.9} interactive={true} />

      {/* Thin, sleek navigation bar with all requested links */}
      <StickyNav />

      <main id="main-content" className="flex-1 relative z-10 pt-14 sm:pt-16">
        {/* Home / Hero */}
        <div id="hero">
          <HeroSection />
        </div>

        <ClientMarquee />

        {/* About FineFeel */}
        <div id="about">
          <AboutSection />
        </div>

        {/* Products */}
        <div id="products">
          <ProductArchitectureSection />
        </div>

        {/* Gallery / 3D Model Carousel */}
        <div id="gallery">
          <Skiper47Carousel />
        </div>

        {/* Proof / Factory metrics */}
        <ProofGrid />

        {/* Reviews */}
        <div id="reviews">
          <ReviewsSection />
        </div>

        {/* Blogs / Research Journal */}
        <div id="blogs">
          <BlogsSection />
        </div>

        {/* FAQs */}
        <div id="faqs">
          <SmoothFAQ />
        </div>
      </main>

      {/* Contact & Interactive Doodle Crew Footer */}
      <div id="contact">
        <DoodleCrewFooter
          wordmark="FINEFEEL"
          brand="FineFeel Secure"
          tagline="Comfort you trust. Protection you deserve."
          blurb="Manufacturing premium feminine hygiene and baby-care essentials with automated clean-room precision."
          preset="paper"
          palette={{
            background: "#fbfcf9",
            ink: "#162a22",
            accent: "#f16221",
          }}
        />
      </div>
    </div>
  );
}
