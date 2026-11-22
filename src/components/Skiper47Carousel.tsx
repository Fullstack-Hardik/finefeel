"use client";

import { motion } from "framer-motion";
import { ChevronLeftIcon, ChevronRightIcon, Sparkles } from "lucide-react";
import React from "react";
import {
  Autoplay,
  EffectCoverflow,
  Navigation,
  Pagination,
} from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css";
import "swiper/css/effect-cards";

import { cn } from "@/lib/utils";

interface ModelCarouselProps {
  className?: string;
}

// Exactly the authentic product showcase images
const defaultImages = [
  {
    src: "/products/finefeel-blue-hands.jpg",
    fallback: "/products/finefeel-blue-pack.jpg",
    alt: "FineFeel Anion Sanitary Napkins Ultra Thin 280mm XL in hands",
    title: "Anion SAP Gel Technology (280mm XL)",
    category: "Anion Sanitary Napkin",
  },
  {
    src: "/products/finefeel-pink-cotton.jpg",
    fallback: "/products/finefeel-pink-pack.jpg",
    alt: "FineFeel 6 Pads Wings Extra Large 280mm cushioned on pure organic cotton and feathers",
    title: "Feather & Pure Cotton Touch (280mm XL)",
    category: "Cottony Soft Cover",
  },
  {
    src: "/products/finefeel-mall-activation.jpg",
    fallback: "/products/finefeel-poster.jpg",
    alt: "FineFeel Retail Mall Activation booth and brand promoter with consumers",
    title: "Retail & Consumer Brand Presence",
    category: "Nationwide Distribution",
  },
  {
    src: "/products/finefeel-pink-studio.jpg",
    fallback: "/products/finefeel-pink-pack.jpg",
    alt: "FineFeel Extra Large 280mm XL Magic Gel with fresh flower scent studio packshot",
    title: "12-Hour Magic Gel Protection",
    category: "Extra Large 280mm",
  },
];

export const Skiper47Carousel: React.FC<ModelCarouselProps> = ({ className }) => {
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="py-14 sm:py-18 bg-[#fbfcf9]/85 backdrop-blur-[12px] border-y border-emerald-100/80 overflow-hidden">
      <div className="max-w-[1248px] mx-auto px-4 sm:px-6 mb-8 text-center">
        <span className="font-mono-kicker text-[11px] sm:text-xs uppercase font-bold tracking-[0.14em] text-emerald-800 px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-200/80 inline-flex items-center gap-1.5 mb-2.5">
          <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
          [ AUTHENTIC PRODUCT SHOWCASE • LIVE GALLERIES ]
        </span>
        <h2 className="font-heading font-extrabold text-2xl sm:text-4xl tracking-[-0.04em] text-[#162a22] uppercase">
          FineFeel In Real Life
        </h2>
        <p className="font-body text-xs sm:text-sm text-[#40564d] mt-2 max-w-lg mx-auto">
          From pure organic cotton feather cushioning to live retail store activations, explore the real touch and reliability of FineFeel.
        </p>
      </div>

      <div className="flex h-full w-full items-center justify-center overflow-hidden">
        {mounted && (
          <Carousel_001
            images={defaultImages}
            showPagination={true}
            showNavigation={true}
            loop={true}
            autoplay={true}
            className={className}
          />
        )}
      </div>
    </section>
  );
};

const Carousel_001 = ({
  images,
  className,
  showPagination = false,
  showNavigation = false,
  loop = true,
  autoplay = false,
  spaceBetween = 20,
}: {
  images: { src: string; fallback: string; alt: string; title: string; category: string }[];
  className?: string;
  showPagination?: boolean;
  showNavigation?: boolean;
  loop?: boolean;
  autoplay?: boolean;
  spaceBetween?: number;
}) => {
  const css = `
  .Carousal_001 {
    padding-bottom: 44px !important;
  }
  .Carousal_001 .swiper-pagination-bullet {
    background: #059669;
    opacity: 0.25;
    transition: all 0.2s ease;
  }
  .Carousal_001 .swiper-pagination-bullet-active {
    background: #F16221;
    opacity: 1;
    width: 20px;
    border-radius: 9999px;
  }
  `;

  return (
    <motion.div
      initial={{ opacity: 0, translateY: 15 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{ duration: 0.35, delay: 0.15 }}
      className={cn("w-full max-w-4xl relative px-4 sm:px-8", className)}
    >
      <style>{css}</style>

      <Swiper
        spaceBetween={spaceBetween}
        autoplay={
          autoplay
            ? {
                delay: 3500,
                disableOnInteraction: false,
              }
            : false
        }
        effect="coverflow"
        grabCursor={true}
        centeredSlides={true}
        loop={loop}
        slidesPerView="auto"
        coverflowEffect={{
          rotate: 0,
          slideShadows: false,
          stretch: 0,
          depth: 70,
          modifier: 1.6,
        }}
        pagination={
          showPagination
            ? {
                clickable: true,
              }
            : false
        }
        navigation={
          showNavigation
            ? {
                nextEl: ".swiper-button-next-custom",
                prevEl: ".swiper-button-prev-custom",
              }
            : false
        }
        modules={[EffectCoverflow, Pagination, Navigation, Autoplay]}
        className="Carousal_001 overflow-visible!"
      >
        {images.map((img, index) => (
          <SwiperSlide
            key={index}
            className="w-[230px] sm:w-[270px] md:w-[300px] aspect-[16/11] rounded-[22px] overflow-hidden bg-white shadow-md border border-emerald-100 flex flex-col justify-end p-4 select-none relative group"
          >
            {/* Background Image */}
            <div className="absolute inset-0 z-0 bg-neutral-100">
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  if (target.src !== img.fallback) {
                    target.src = img.fallback;
                  }
                }}
              />
              {/* Gradient Overlay for crisp text contrast */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
            </div>

            {/* Bottom Card Content */}
            <div className="relative z-10 text-white space-y-0.5">
              <span className="font-mono-kicker text-[9px] uppercase font-bold tracking-wider text-[#f16221] bg-black/50 backdrop-blur-md px-2 py-0.5 rounded-full border border-white/20 inline-block">
                {img.category}
              </span>
              <h3 className="font-heading font-extrabold text-xs sm:text-sm text-white leading-tight">
                {img.title}
              </h3>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Custom Navigation Buttons (Compact & Sleek) */}
      {showNavigation && (
        <div className="hidden sm:flex items-center justify-between absolute top-1/2 -translate-y-1/2 left-0 right-0 z-20 pointer-events-none px-1">
          <button
            className="swiper-button-prev-custom pointer-events-auto w-9 h-9 rounded-full bg-white/90 backdrop-blur-md border border-emerald-200 text-[#162a22] shadow-md flex items-center justify-center hover:bg-white hover:scale-105 active:scale-95 transition-all"
            aria-label="Previous slide"
          >
            <ChevronLeftIcon className="w-4 h-4" />
          </button>
          <button
            className="swiper-button-next-custom pointer-events-auto w-9 h-9 rounded-full bg-white/90 backdrop-blur-md border border-emerald-200 text-[#162a22] shadow-md flex items-center justify-center hover:bg-white hover:scale-105 active:scale-95 transition-all"
            aria-label="Next slide"
          >
            <ChevronRightIcon className="w-4 h-4" />
          </button>
        </div>
      )}
    </motion.div>
  );
};
