import { StickyNav } from "@/components/StickyNav";
import { HeroSection } from "@/components/HeroSection";
import { ClientMarquee } from "@/components/ClientMarquee";
import { AboutSection } from "@/components/AboutSection";
import { Skiper47Carousel } from "@/components/Skiper47Carousel";
import { ProductArchitectureSection } from "@/components/ProductArchitectureSection";
import { ProofGrid } from "@/components/ProofGrid";
import { ReviewsSection } from "@/components/ReviewsSection";
import { SmoothFAQ } from "@/components/SmoothFAQ";
import { CloudAtlas } from "@/components/CloudAtlas";
import { DoodleCrewFooter } from "@/components/ui/doodle-crew-footer";

export default function Home() {
  const productSchemas = [
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: "Fine Feel Regular 230mm Sanitary Pads (7 Pads Wings)",
      image: "https://finefeelsecure.vercel.app/products/finefeel-regular-28.webp",
      description: "Regular 230mm sanitary napkins with Magic Gel core, fresh flower scent, and SAP gel technology.",
      brand: { "@type": "Brand", name: "Fine Feel" },
      offers: { "@type": "Offer", priceCurrency: "INR", price: "28", availability: "https://schema.org/InStock" },
    },
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: "Fine Feel XL 280mm Sanitary Pads (6 Pads Wings)",
      image: "https://finefeelsecure.vercel.app/products/finefeel-xl-30.webp",
      description: "Extra Large 280mm XL sanitary pads with Magic Gel and SAP gel leak protection.",
      brand: { "@type": "Brand", name: "Fine Feel" },
      offers: { "@type": "Offer", priceCurrency: "INR", price: "30", availability: "https://schema.org/InStock" },
    },
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: "Fine Feel Anion XL 280mm Sanitary Pads (7 Pads Wings)",
      image: "https://finefeelsecure.vercel.app/products/finefeel-blue-hands.webp",
      description: "7 Pads Wings XL 280mm with Japanese SAP gel technology and anti-bacterial anion strip.",
      brand: { "@type": "Brand", name: "Fine Feel" },
      offers: { "@type": "Offer", priceCurrency: "INR", price: "45", availability: "https://schema.org/InStock" },
    },
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: "Fine Feel XXL Tripod Anion with Hot Air Sheet (10 Pieces)",
      image: "https://finefeelsecure.vercel.app/products/finefeel-pink-cotton.webp",
      description: "XXL Tripod with Anion and Hot Air Sheet, 10 pieces, 12-hour leak protection.",
      brand: { "@type": "Brand", name: "Fine Feel" },
      offers: { "@type": "Offer", priceCurrency: "INR", price: "80", availability: "https://schema.org/InStock" },
    },
  ];

  return (
    <div className="relative flex flex-col min-h-screen text-[#162a22]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchemas) }}
      />
      {/* Cloud Atlas Fixed Sky Background covering the whole page */}
      <CloudAtlas speed={0.9} interactive={true} />

      {/* Thin, sleek navigation bar with all active links */}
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
