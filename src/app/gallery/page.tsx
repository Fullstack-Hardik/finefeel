import type { Metadata } from "next";
import Link from "next/link";
import { StickyNav } from "@/components/StickyNav";
import { CloudAtlas } from "@/components/CloudAtlas";
import { GalleryGrid } from "@/components/GalleryGrid";
import { DoodleCrewFooter } from "@/components/ui/doodle-crew-footer";
import { ChevronRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Product & Lifestyle Gallery",
  description:
    "Browse high-resolution photographs of FineFeel Secure sanitary napkins, 280mm XL packaging, retail mall activations, and lifestyle comfort.",
  alternates: {
    canonical: "/gallery",
  },
  openGraph: {
    title: "Product & Lifestyle Gallery | FineFeel Secure Pvt. Ltd.",
    description:
      "Explore FineFeel Secure's sanitary napkins, baby diaper pants, retail activations, and clean-room packaging.",
    url: "/gallery",
    images: [{ url: "/products/finefeel-pink-cotton.webp" }],
  },
};

export default function GalleryPage() {
  return (
    <div className="relative flex flex-col min-h-screen text-[#162a22]">
      <CloudAtlas speed={0.9} interactive={true} />
      <StickyNav />

      <main className="flex-1 relative z-10 pt-20 sm:pt-24">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="max-w-[1248px] mx-auto px-4 sm:px-6 pt-4">
          <ol className="inline-flex items-center gap-1.5 text-xs font-mono-kicker text-emerald-800 bg-[#fbfcf9]/85 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-emerald-100">
            <li>
              <Link href="/" className="hover:text-[#f16221] font-bold">
                Home
              </Link>
            </li>
            <li>
              <ChevronRight className="w-3.5 h-3.5" />
            </li>
            <li aria-current="page" className="font-bold text-[#162a22]">
              Gallery
            </li>
          </ol>
        </nav>

        <GalleryGrid />
      </main>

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
  );
}
