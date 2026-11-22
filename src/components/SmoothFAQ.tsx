"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Sparkles } from "lucide-react";

interface FAQ {
  q: string;
  a: string;
  tag: string;
}

const faqs: FAQ[] = [
  {
    q: "What makes FineFeel Japanese SAP cores superior in leak prevention?",
    a: "Our Japanese Super Absorbent Polymer (SAP) micro-granules instantly absorb fluid within 3 seconds, converting liquid into a lock-tight dry gel matrix that resists pressure, movement, and nighttime side-sleeping without wet-back.",
    tag: "Core Technology",
  },
  {
    q: "Are FineFeel sanitary napkins safe for sensitive and allergy-prone skin?",
    a: "Yes. Every napkin uses 100% hypoallergenic organic cotton top-sheets free from elemental chlorine bleaching, artificial fragrances, fluorescent optical brighteners, and harsh synthetic binders.",
    tag: "Derm-Safety",
  },
  {
    q: "How does the negative anion chip promote intimate hygiene?",
    a: "The embedded green anion strip releases beneficial negative ions when exposed to moisture and warmth. This inhibits the proliferation of anaerobic bacteria by 99.9%, neutralizing odor naturally without masking chemicals.",
    tag: "Anion Science",
  },
  {
    q: "What sizes are available in FineFeel Feather-Touch baby diapers?",
    a: "We manufacture sizes S (4-8kg), M (7-12kg), L (9-14kg), and XL (12-17kg) featuring a 360-degree bubble waistband, double thigh leak barriers, and dual wetness indicator stripes that transition yellow-to-blue.",
    tag: "Baby Care",
  },
  {
    q: "What are the commercial distributor order requirements and logistics terms?",
    a: "We offer regional exclusive distributorships starting at 25 master cartons with prioritized production scheduling, full batch Certificate of Analysis (COA), point-of-sale branding kits, and dispatched delivery within 48-72 hours.",
    tag: "Distribution",
  },
];

export const SmoothFAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="py-28 relative">
      <div className="max-w-[1040px] mx-auto px-6">
        <div className="text-center mb-16">
          <span className="font-mono-kicker text-xs uppercase font-bold tracking-[0.12em] text-emerald-800 px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 inline-block mb-3">
            [ CLARITY &amp; TECHNICAL SPECIFICATIONS ]
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-5xl tracking-[-0.04em] text-[#162a22] uppercase">
            Frequently Asked Questions
          </h2>
          <p className="font-body text-sm sm:text-base text-[#40564d] mt-3">
            Everything you need to know about our hygiene manufacturing, raw materials, and distribution standards.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <motion.div
                key={idx}
                initial={false}
                className="rounded-[24px] border border-emerald-100 bg-white/80 backdrop-blur-md overflow-hidden shadow-xs hover:border-emerald-300 transition-colors duration-200"
              >
                <button
                  onClick={() => toggle(idx)}
                  className="w-full text-left px-7 py-6 flex items-center justify-between gap-4 font-heading font-bold text-base sm:text-lg text-[#162a22] hover:text-emerald-700 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono-kicker text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-100">
                      {faq.tag}
                    </span>
                    <span>{faq.q}</span>
                  </div>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                    className="w-9 h-9 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-800 flex-shrink-0"
                  >
                    <ChevronDown className="w-5 h-5" />
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="px-7 pb-6 pt-1 text-sm sm:text-base font-body text-[#40564d] leading-[1.65] border-t border-emerald-50">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
