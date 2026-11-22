"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ShieldCheck, Droplet, Sparkles, Check, Heart, Feather } from "lucide-react";

interface Product {
  id: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  features: string[];
  specs: string;
  badge: string;
  accentColor: string;
  svgIcon: "pad" | "napkin" | "thin" | "diaper" | "baby";
}

const products: Product[] = [
  {
    id: "sanitary-pads",
    name: "FineFeel Classic Comfort Sanitary Pads",
    category: "Feminine Hygiene",
    tagline: "Everyday secure protection with maximum softness",
    description:
      "Crafted for regular to heavy flow days. Features a plush cottony top-sheet, deep channel leak guards, and flexible wings that hold securely in place all day.",
    features: [
      "Soft Cottony Surface",
      "Leak-Lock Side Barriers",
      "Instant Absorption Gel",
      "All-Day Odor Neutralizer",
    ],
    specs: "240mm Regular / 280mm Large with Wings",
    badge: "Popular Everyday Care",
    accentColor: "from-purple-600 to-indigo-600",
    svgIcon: "pad",
  },
  {
    id: "ultra-thin-pads",
    name: "FineFeel Ultra-Thin Sanitary Napkins",
    category: "Feminine Hygiene",
    tagline: "Barely-there feel with next-generation absorbent core",
    description:
      "Engineered with ultra-slim Japanese SAP technology for invisible protection. Delivers rapid liquid dispersion while remaining discreet and non-bulky under any attire.",
    features: [
      "0.8mm Ultra-Slim Profile",
      "Japanese SAP Rapid-Lock Core",
      "Active Air Micro-Breathable Sheet",
      "Flexible Ergonomic Wing Shape",
    ],
    specs: "290mm XL / 320mm XXL Overnight",
    badge: "Advanced Tech",
    accentColor: "from-purple-700 to-pink-600",
    svgIcon: "thin",
  },
  {
    id: "anion-napkins",
    name: "FineFeel Anion Chip Sanitary Napkins",
    category: "Feminine Hygiene",
    tagline: "Natural anti-bacterial defense and gentle freshness",
    description:
      "Embedded with a therapeutic green anion strip that suppresses bacterial proliferation, inhibits unpleasant odor, and maintains a balanced, healthy intimate environment.",
    features: [
      "Negative Ion Anion Strip",
      "99.9% Antibacterial Shield",
      "Hypoallergenic Pure Cotton Layer",
      "Rash-Free Breathable Film",
    ],
    specs: "280mm / 320mm / 360mm Super Heavy Flow",
    badge: "Wellness Focused",
    accentColor: "from-violet-600 to-purple-800",
    svgIcon: "napkin",
  },
  {
    id: "baby-diapers",
    name: "FineFeel Feather-Touch Baby Diaper Pants",
    category: "Baby Care",
    tagline: "12-hour leak-proof dryness for peaceful baby sleep",
    description:
      "Created with premium 3D honeycomb air-cushioning and a super-stretchy 360° waistband. Gently hugs baby's delicate waist without red marks or friction rashes.",
    features: [
      "12-Hour Overnight Absorption",
      "Wetness Indicator Line (Yellow to Blue)",
      "360° Bubble-Soft Stretch Waistband",
      "Double Leak Guards around Thighs",
    ],
    specs: "Available in S (4-8kg), M (7-12kg), L (9-14kg), XL (12-17kg)",
    badge: "Baby Gentle",
    accentColor: "from-pink-500 to-rose-600",
    svgIcon: "diaper",
  },
  {
    id: "baby-care-essentials",
    name: "FineFeel Pure Care Baby Care Essentials",
    category: "Baby Care",
    tagline: "Pure, dermatologically certified nourishment and hygiene",
    description:
      "A complete line of infant hygiene essentials including 99% pure water wipes, gentle anti-rash diaper shields, and soothing hypoallergenic hygiene accessories.",
    features: [
      "99% Pure Water Formulation",
      "pH 5.5 Balanced For Delicate Skin",
      "Zero Alcohol, Parabens & Artificial Dyes",
      "Infused with Organic Aloe Vera Extract",
    ],
    specs: "Multipurpose Gentle Wipes & Hygiene Essentials",
    badge: "New Release",
    accentColor: "from-pink-600 to-purple-600",
    svgIcon: "baby",
  },
];

export const ProductShowcase = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = ["All", "Feminine Hygiene", "Baby Care"];

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  return (
    <section id="products" className="py-20 sm:py-28 bg-purple-50/40 dark:bg-purple-950/20 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-100 dark:bg-purple-900/40 border border-purple-200 dark:border-purple-800 text-purple-800 dark:text-purple-300 text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            Complete Product Portfolio
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-neutral-900 dark:text-neutral-50 tracking-tight leading-tight">
            Designed For Everyday{" "}
            <span className="italic font-serif bg-gradient-to-r from-purple-700 to-pink-600 bg-clip-text text-transparent">
              Confidence.
            </span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-neutral-600 dark:text-neutral-300">
            From feather-light sanitary pads to ultra-gentle baby diaper pants, explore our rigorously tested personal hygiene range.
          </p>

          {/* Category Tabs */}
          <div className="flex items-center justify-center gap-2 mt-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  selectedCategory === cat
                    ? "bg-purple-700 text-white shadow-md shadow-purple-600/20"
                    : "bg-white dark:bg-purple-900/30 text-neutral-600 dark:text-neutral-300 hover:bg-purple-100/60 dark:hover:bg-purple-900/50 border border-purple-100 dark:border-purple-800/40"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          <AnimatePresence>
            {filteredProducts.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.4 }}
                className="group relative rounded-3xl bg-white dark:bg-purple-950/50 border border-purple-100 dark:border-purple-800/60 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Product Card Image Studio Area */}
                  <div className="relative aspect-[4/3] bg-gradient-to-br from-purple-50/80 via-white to-pink-50/50 dark:from-purple-900/40 dark:via-purple-950/60 dark:to-neutral-900 p-6 flex items-center justify-center border-b border-purple-100 dark:border-purple-800/40 overflow-hidden">
                    {/* Badge */}
                    <div className="absolute top-4 left-4 z-10">
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white/90 dark:bg-purple-900/80 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-700 shadow-xs">
                        {product.badge}
                      </span>
                    </div>

                    <div className="absolute top-4 right-4 z-10 text-[10px] uppercase font-bold tracking-wider text-neutral-400">
                      {product.category}
                    </div>

                    {/* Studio Styled Product Graphic Placeholder (Easily swappable with photo) */}
                    <div className="relative flex flex-col items-center justify-center group-hover:scale-105 transition-transform duration-500">
                      {product.svgIcon === "pad" || product.svgIcon === "thin" || product.svgIcon === "napkin" ? (
                        <div className="relative w-28 h-40 rounded-full bg-gradient-to-b from-white via-purple-50 to-purple-100 border-2 border-purple-200/90 shadow-md flex flex-col items-center justify-between py-4">
                          <div className="w-16 h-1.5 rounded-full bg-purple-300/60" />
                          {product.svgIcon === "napkin" ? (
                            <div className="w-16 h-8 rounded-lg bg-emerald-500/15 border border-emerald-400/40 flex items-center justify-center text-[9px] font-bold text-emerald-700">
                              ANION STRIP
                            </div>
                          ) : (
                            <div className="w-16 h-8 rounded-lg bg-purple-500/10 border border-purple-300/40 flex items-center justify-center text-[9px] font-bold text-purple-700">
                              FINEFEEL GEL
                            </div>
                          )}
                          <div className="w-16 h-1.5 rounded-full bg-purple-300/60" />

                          {/* Wings */}
                          <div className="absolute top-1/2 -left-3 -translate-y-1/2 w-3.5 h-12 rounded-l-full bg-purple-100 border-l border-y border-purple-200" />
                          <div className="absolute top-1/2 -right-3 -translate-y-1/2 w-3.5 h-12 rounded-r-full bg-purple-100 border-r border-y border-purple-200" />
                        </div>
                      ) : (
                        <div className="relative w-32 h-36 rounded-2xl bg-gradient-to-b from-white via-pink-50/70 to-purple-100 border-2 border-pink-200/90 shadow-md flex flex-col items-center justify-between p-3.5">
                          <div className="w-full flex justify-between items-center text-[8px] font-bold">
                            <span className="text-pink-600 bg-pink-100 px-1.5 py-0.5 rounded">FINEFEEL</span>
                            <span className="text-purple-600">COMFORT FIT</span>
                          </div>
                          <div className="w-2 h-14 bg-gradient-to-b from-amber-400 to-amber-300 rounded-full shadow-inner" />
                          <span className="text-[9px] font-semibold text-neutral-600">Elastic 360° Waist</span>
                        </div>
                      )}

                      {/* Product reflection shadow */}
                      <div className="w-24 h-3 bg-purple-900/10 dark:bg-purple-400/5 rounded-full blur-xs mt-3" />
                    </div>
                  </div>

                  {/* Product Details Content */}
                  <div className="p-6">
                    <div className="text-xs font-semibold text-purple-600 dark:text-purple-400 mb-1">
                      {product.specs}
                    </div>
                    <h3 className="text-lg font-bold text-neutral-900 dark:text-neutral-50 mb-2 leading-snug">
                      {product.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 mb-4 line-clamp-3 leading-relaxed">
                      {product.description}
                    </p>

                    {/* Key features bullets */}
                    <div className="space-y-1.5 mb-6 pt-2 border-t border-purple-100 dark:border-purple-800/40">
                      {product.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-xs text-neutral-700 dark:text-neutral-300">
                          <Check className="w-3.5 h-3.5 text-purple-600 flex-shrink-0" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer Action */}
                <div className="px-6 pb-6 pt-0">
                  <a
                    href="#contact"
                    className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-semibold text-purple-700 dark:text-purple-300 bg-purple-50 dark:bg-purple-900/40 hover:bg-purple-700 hover:text-white dark:hover:bg-purple-700 dark:hover:text-white transition-all duration-200 border border-purple-200/60 dark:border-purple-800/60"
                  >
                    <span>Product Specifications & Bulk Order</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
