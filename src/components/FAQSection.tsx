"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle, Mail, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "What products does FineFeel Secure Pvt. Ltd. offer?",
    answer:
      "FineFeel specializes in high-quality personal hygiene and baby-care essentials, including regular sanitary pads, ultra-thin sanitary napkins, anion chip wellness pads, gentle baby diaper pants, and pure water baby wipes.",
  },
  {
    question: "What makes FineFeel sanitary napkins different from conventional pads?",
    answer:
      "Our pads feature Japanese SAP (Super Absorbent Polymer) cores for instantaneous fluid lock, pure cottony-soft hypoallergenic top-sheets that eliminate chafing, breathable micro-porous bottom films, and natural anion strips to prevent bacterial growth and odor without chemical fragrances.",
  },
  {
    question: "Are FineFeel baby diapers safe for newborn and sensitive skin?",
    answer:
      "Yes. Our diaper pants are dermatologically tested, pH 5.5 skin-friendly, and free from added parabens, alcohol, and elemental chlorine bleach. They feature 360° bubble-soft stretch waistbands to prevent elastic marks on delicate baby skin.",
  },
  {
    question: "How can I become an authorized distributor or retail partner?",
    answer:
      "We actively welcome distributors, wholesale stockists, pharmacy chains, and institutional buyers. You can reach out directly via our contact form or distributor hotline. Our commercial sales division will provide catalog specs, minimum order quantities (MOQs), and regional distribution terms.",
  },
  {
    question: "Where are FineFeel products manufactured?",
    answer:
      "Our products are manufactured in modern, automated clean-room facilities under strict ISO 9001:2015 and Good Manufacturing Practice (GMP) quality standards, ensuring zero human touch contamination during core fabrication and packaging.",
  },
  {
    question: "How can I contact FineFeel for corporate or customer support?",
    answer:
      "You can send an inquiry directly using our contact section below or reach out via email. For bulk order queries, our B2B team responds within 24 business hours.",
  },
];

export const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-20 sm:py-28 bg-purple-50/40 dark:bg-purple-950/20 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Header matching reference */}
        <div className="text-center mb-16">
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-purple-100 dark:bg-purple-900/40 text-purple-800 dark:text-purple-300 border border-purple-200">
            Frequently Asked Questions
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-neutral-900 dark:text-neutral-50 tracking-tight mt-3">
            Everything You Need To Know
          </h2>
          <p className="mt-4 text-sm sm:text-base text-neutral-600 dark:text-neutral-300">
            Can&apos;t find what you&apos;re looking for? Reach out to our customer care or distributor desk anytime.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#products"
              className="inline-flex items-center rounded-xl bg-purple-700 px-6 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-md hover:bg-purple-800 transition-colors"
            >
              Explore Products
            </a>
            <a
              href="#contact"
              className="inline-flex items-center rounded-xl border border-purple-200 dark:border-purple-800 bg-white dark:bg-purple-950 px-6 py-2.5 text-xs sm:text-sm font-semibold text-neutral-800 dark:text-neutral-200 hover:bg-purple-50 transition-colors"
            >
              Contact Support
            </a>
          </div>
        </div>

        {/* Accordion List */}
        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl border border-purple-100 dark:border-purple-800/60 bg-white dark:bg-purple-950/50 overflow-hidden shadow-xs transition-all duration-200"
              >
                <button
                  onClick={() => toggle(idx)}
                  className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 font-semibold text-neutral-900 dark:text-neutral-100 text-sm sm:text-base hover:text-purple-700 dark:hover:text-purple-300 transition-colors"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-purple-600 transition-transform duration-300 flex-shrink-0 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="px-6 pb-5 text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed border-t border-purple-50 dark:border-purple-900/40 pt-4">
                        {faq.answer}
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
