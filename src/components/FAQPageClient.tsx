"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";
import { faqItems } from "@/data/faqs";

const categories = [
  "All",
  "Product & Absorption",
  "Skin Safety & Materials",
  "Baby & Adult Care",
  "Distribution & OEM",
] as const;

export const FAQPageClient = () => {
  const [activeCategory, setActiveCategory] = useState<(typeof categories)[number]>("All");
  const [openId, setOpenId] = useState<string | null>(faqItems[0].id);

  const filtered =
    activeCategory === "All"
      ? faqItems
      : faqItems.filter((item) => item.category === activeCategory);

  return (
    <section className="py-12 sm:py-20 relative">
      <div className="max-w-[1040px] mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <span className="font-mono-kicker text-xs uppercase font-bold tracking-[0.14em] text-emerald-800 px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 inline-flex items-center gap-2 mb-3">
            <HelpCircle className="w-3.5 h-3.5 text-emerald-600" />
            [ CLARITY &amp; TECHNICAL SPECIFICATIONS ]
          </span>
          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-6xl tracking-[-0.04em] text-[#162a22] uppercase">
            Frequently Asked Questions
          </h1>
          <p className="font-body text-sm sm:text-base text-[#40564d] mt-3 max-w-2xl mx-auto">
            Clear answers about FineFeel Secure&apos;s Japanese SAP absorption cores, skin-safe materials, baby &amp; adult diapers, and distribution partnerships.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setActiveCategory(cat);
                const first = cat === "All" ? faqItems[0] : faqItems.find((i) => i.category === cat);
                setOpenId(first ? first.id : null);
              }}
              className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all border ${
                activeCategory === cat
                  ? "bg-[#f16221] text-white border-[#f16221] shadow-sm"
                  : "bg-[#fbfcf9]/90 text-[#162a22] border-emerald-200 hover:bg-emerald-50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {filtered.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className={`rounded-[24px] border transition-all duration-300 overflow-hidden bg-[#fbfcf9]/90 backdrop-blur-md ${
                  isOpen
                    ? "border-emerald-300 shadow-lg"
                    : "border-emerald-100 hover:border-emerald-200"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  aria-expanded={isOpen}
                  className="w-full px-6 sm:px-8 py-6 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <div className="space-y-1.5">
                    <span className="font-mono-kicker text-[10px] font-bold uppercase tracking-widest text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200 inline-block">
                      {faq.category}
                    </span>
                    <h2 className="font-heading font-bold text-base sm:text-lg text-[#162a22]">
                      {faq.q}
                    </h2>
                  </div>

                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                      isOpen ? "bg-[#f16221] text-white" : "bg-emerald-50 text-emerald-800"
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                    >
                      <div className="px-6 sm:px-8 pb-6 pt-1 border-t border-emerald-100/80 text-sm sm:text-base text-[#40564d] leading-relaxed font-body">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
