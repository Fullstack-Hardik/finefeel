"use client";

import React, { useState, useEffect, useCallback } from "react";
import { X, ChevronLeft, ChevronRight, ZoomIn, Images } from "lucide-react";

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: "Products" | "Lifestyle" | "Activations" | "Brand Showcase";
  caption: string;
}

const showcaseItems: GalleryItem[] = Array.from({ length: 24 }, (_, idx) => {
  const num = String(idx + 1).padStart(2, "0");
  return {
    id: `showcase-${num}`,
    src: `/gallery/finefeel-showcase-${num}.webp`,
    alt: `FineFeel Secure sanitary napkins and hygiene product showcase ${num}`,
    title: `FineFeel Showcase #${num}`,
    category: "Brand Showcase",
    caption: "FineFeel Secure Pvt. Ltd. product packaging, retail presence, and clean-room hygiene showcase.",
  };
});

const galleryItems: GalleryItem[] = [
  {
    id: "regular-28",
    src: "/products/finefeel-regular-28.webp",
    alt: "FineFeel Secure Regular 230mm 7 Pads Wings MRP 28 sanitary napkin pack",
    title: "FineFeel Regular 230mm — MRP ₹28",
    category: "Products",
    caption: "7 Pads Wings Regular 230mm • MRP ₹28 with Magic Gel, Fresh Flower Scent, and SAP Gel Technology.",
  },
  {
    id: "xl-30",
    src: "/products/finefeel-xl-30.webp",
    alt: "FineFeel Secure Extra Large 280mm XL 6 Pads Wings MRP 30 sanitary napkin pack",
    title: "FineFeel XL 280mm — MRP ₹30",
    category: "Products",
    caption: "6 Pads Wings Extra Large 280mm XL • MRP ₹30 with Magic Gel and SAP Gel Technology.",
  },
  {
    id: "xl-artwork",
    src: "/products/finefeel-xl-artwork.webp",
    alt: "FineFeel Secure Extra Large 280mm XL 6 Pads Wings packaging specification artwork",
    title: "XL 280mm Packaging Spec",
    category: "Products",
    caption: "Official packaging dieline and usage instructions for FineFeel Secure 6 Pads Wings 280mm XL.",
  },
  {
    id: "blue-hands",
    src: "/products/finefeel-blue-hands.webp",
    alt: "FineFeel Anion Sanitary Napkins 7 Pads Wings Ultra Thin 280mm XL pack held in hands",
    title: "FineFeel Anion 280mm XL",
    category: "Products",
    caption: "7 Pads Wings Ultra Thin 280mm XL with Japanese SAP Gel Technology and anti-bacterial anion strip.",
  },
  {
    id: "pink-cotton",
    src: "/products/finefeel-pink-cotton.webp",
    alt: "FineFeel Cottony Soft 6 Pads Extra Large 280mm pack cushioned on organic cotton pods and white feathers",
    title: "Cottony Soft 280mm XL",
    category: "Products",
    caption: "6 Pads Extra Large 280mm with Magic Gel Core, fresh floral scent, and up to 12-hour protection.",
  },
  {
    id: "pink-studio",
    src: "/products/finefeel-pink-studio.webp",
    alt: "FineFeel Extra Large 280mm XL sanitary napkin pouch studio product photograph",
    title: "Studio Packshot — Magic Gel",
    category: "Products",
    caption: "Retail-ready moisture-sealed pouch engineered for hygienic shelf stability.",
  },
  {
    id: "blue-pack",
    src: "/products/finefeel-blue-pack.webp",
    alt: "FineFeel Anion Sanitary Napkin 7 Pads Wings blue packaging front view",
    title: "Anion Care Front Pack",
    category: "Products",
    caption: "Extra absorbent SAP gel core with breathable cottony soft top-sheet.",
  },
  {
    id: "pink-pack",
    src: "/products/finefeel-pink-pack.webp",
    alt: "FineFeel Extra Large 280mm 6 Pads Wings twin pack",
    title: "Extra Large Twin Pack",
    category: "Products",
    caption: "Dual-pack retail format featuring 280mm wide-wing coverage.",
  },
  {
    id: "mall-activation",
    src: "/products/finefeel-mall-activation.webp",
    alt: "FineFeel Secure retail mall activation kiosk with brand promoter and customers",
    title: "Retail Mall Activation",
    category: "Activations",
    caption: "Live consumer engagement and product sampling booth across modern retail.",
  },
  {
    id: "poster",
    src: "/products/finefeel-poster.webp",
    alt: "FineFeel Secure product range poster featuring Sanitary Napkins, Baby Diapers, and Adult Diapers",
    title: "Complete Hygiene Portfolio",
    category: "Activations",
    caption: "Full manufacturing lineup spanning feminine hygiene, infant care, and adult care.",
  },
  {
    id: "commercial-1",
    src: "/models/model-commercial-1.webp",
    alt: "Smiling Indian woman in white loungewear beside FineFeel hygiene packaging",
    title: "All-Day Comfort & Poise",
    category: "Lifestyle",
    caption: "Designed for uninterrupted movement, breathability, and confidence.",
  },
  {
    id: "commercial-2",
    src: "/models/model-commercial-2.webp",
    alt: "Joyful Indian mother lifting happy baby wearing comfortable FineFeel diaper pants",
    title: "Mother & Infant Care",
    category: "Lifestyle",
    caption: "360-degree bubble-soft waistband engineered for zero red marks and 12-hour dryness.",
  },
  {
    id: "lifestyle-1",
    src: "/models/model1.webp",
    alt: "Active woman enjoying unrestricted comfort with FineFeel Ultra-Thin series",
    title: "Active Day Freedom",
    category: "Lifestyle",
    caption: "Ultra-thin 0.8mm profile that moves naturally with your body.",
  },
  {
    id: "lifestyle-2",
    src: "/models/model2.webp",
    alt: "Woman stretching comfortably showcasing leak-lock motion fit",
    title: "Leak-Lock Motion Fit",
    category: "Lifestyle",
    caption: "Flexible wing adhesion and rapid dispersion channels.",
  },
  {
    id: "lifestyle-3",
    src: "/models/model3.webp",
    alt: "Close-up portrait highlighting gentle hypoallergenic organic cotton care",
    title: "Hypoallergenic Cotton Touch",
    category: "Lifestyle",
    caption: "0% elemental chlorine, zero parabens, and pH-balanced comfort.",
  },
  ...showcaseItems,
];

const categories = ["All", "Products", "Lifestyle", "Activations", "Brand Showcase"] as const;

export const GalleryGrid = () => {
  const [activeCategory, setActiveCategory] = useState<(typeof categories)[number]>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered =
    activeCategory === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : prev === 0 ? filtered.length - 1 : prev - 1
    );
  }, [filtered.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : prev === filtered.length - 1 ? 0 : prev + 1
    );
  }, [filtered.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  return (
    <section className="py-16 sm:py-24 relative">
      <div className="max-w-[1248px] mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="font-mono-kicker text-xs uppercase font-bold tracking-[0.14em] text-emerald-800 px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 inline-flex items-center gap-2 mb-3">
            <Images className="w-3.5 h-3.5 text-emerald-600" />
            [ PRODUCT &amp; LIFESTYLE GALLERY ]
          </span>
          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-6xl tracking-[-0.04em] text-[#162a22] uppercase">
            FineFeel Visual Showcase
          </h1>
          <p className="font-body text-sm sm:text-base text-[#40564d] mt-3">
            Explore our clean-room manufactured sanitary napkins, retail packaging, mall activations, and lifestyle photography.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setLightboxIndex(null);
              }}
              className={`px-5 py-2 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-200 border ${
                activeCategory === cat
                  ? "bg-[#f16221] text-white border-[#f16221] shadow-sm"
                  : "bg-[#fbfcf9]/90 text-[#162a22] border-emerald-200 hover:bg-emerald-50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Responsive Masonry-style Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className="group text-left rounded-[28px] overflow-hidden bg-[#fbfcf9]/90 backdrop-blur-md border border-emerald-100 shadow-sm hover:border-emerald-300 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col focus:outline-none focus:ring-2 focus:ring-emerald-600"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-emerald-50/40">
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-4">
                  <span className="font-mono-kicker text-[10px] uppercase font-bold tracking-widest text-white bg-black/50 backdrop-blur-md px-2.5 py-1 rounded-full">
                    {item.category}
                  </span>
                  <span className="w-9 h-9 rounded-full bg-white/90 text-[#162a22] flex items-center justify-center shadow-md">
                    <ZoomIn className="w-4 h-4" />
                  </span>
                </div>
              </div>
              <div className="p-5">
                <span className="font-mono-kicker text-[10px] uppercase font-bold tracking-wider text-emerald-700">
                  {item.category}
                </span>
                <h2 className="font-heading font-bold text-lg text-[#162a22] mt-1">
                  {item.title}
                </h2>
                <p className="font-body text-xs text-[#40564d] mt-1.5 line-clamp-2 leading-relaxed">
                  {item.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {lightboxIndex !== null && filtered[lightboxIndex] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={filtered[lightboxIndex].title}
          className="fixed inset-0 z-50 bg-[#162a22]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={closeLightbox}
        >
          <div
            className="relative max-w-4xl w-full bg-[#fbfcf9] rounded-[32px] overflow-hidden shadow-2xl border border-emerald-200"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close lightbox"
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/95 text-[#162a22] border border-emerald-200 flex items-center justify-center hover:bg-emerald-50 shadow-md"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative bg-neutral-100 max-h-[70vh] flex items-center justify-center overflow-hidden">
              <img
                src={filtered[lightboxIndex].src}
                alt={filtered[lightboxIndex].alt}
                className="w-full max-h-[70vh] object-contain"
              />
              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 text-[#162a22] border border-emerald-200 flex items-center justify-center hover:bg-white shadow-md"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={showNext}
                aria-label="Next image"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 text-[#162a22] border border-emerald-200 flex items-center justify-center hover:bg-white shadow-md"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="font-mono-kicker text-[11px] uppercase font-bold tracking-wider text-emerald-700">
                  {filtered[lightboxIndex].category}
                </span>
                <h3 className="font-heading font-extrabold text-xl text-[#162a22]">
                  {filtered[lightboxIndex].title}
                </h3>
                <p className="font-body text-sm text-[#40564d] mt-1">
                  {filtered[lightboxIndex].caption}
                </p>
              </div>
              <span className="font-mono-kicker text-xs font-bold text-[#40564d] shrink-0">
                {lightboxIndex + 1} / {filtered.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
