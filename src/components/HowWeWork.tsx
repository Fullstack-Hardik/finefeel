"use client";

import React from "react";
import { Search, Sparkles, CheckCircle2, ArrowRight } from "lucide-react";

export const HowWeWork = () => {
  const steps = [
    {
      num: "01",
      title: "Understanding Everyday Needs",
      desc: "We research everyday hygiene pain points — from chafing and odors to nocturnal leaks — engineering solutions for authentic comfort and sensitive skin profiles.",
      icon: Search,
    },
    {
      num: "02",
      title: "Product Quality & Development",
      desc: "Deploying high-grade non-toxic raw materials, Japanese SAP super polymers, and automated contactless assembly to craft ultra-sterile, reliable products.",
      icon: Sparkles,
    },
    {
      num: "03",
      title: "Delivering Everyday Care",
      desc: "Partnering with retail distribution channels, pharmacies, and ecommerce platforms to ensure premium hygiene products are accessible to every family.",
      icon: CheckCircle2,
    },
  ];

  return (
    <section id="process" className="py-20 sm:py-28 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-purple-100 dark:bg-purple-900/40 text-purple-800 dark:text-purple-300 border border-purple-200">
            Our Manufacturing Process
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-neutral-900 dark:text-neutral-50 tracking-tight mt-3">
            How We Deliver{" "}
            <span className="italic font-serif bg-gradient-to-r from-purple-700 to-pink-600 bg-clip-text text-transparent">
              Everyday Excellence
            </span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-neutral-600 dark:text-neutral-300">
            From stringent material inspection to sterile packaging, discover the 3-step discipline behind every FineFeel product.
          </p>
        </div>

        {/* 3 Step Cards matching reference */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={idx}
                className="relative rounded-3xl bg-white dark:bg-purple-950/40 p-8 border border-purple-100 dark:border-purple-800/60 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-3xl font-black text-purple-200 dark:text-purple-800 font-mono">
                      {step.num}
                    </span>
                    <div className="w-12 h-12 rounded-2xl bg-purple-100 dark:bg-purple-900/40 flex items-center justify-center text-purple-700 dark:text-purple-300">
                      <Icon className="w-6 h-6" />
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-neutral-900 dark:text-neutral-100 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-purple-50 dark:border-purple-900/40 flex items-center text-xs font-semibold text-purple-600 dark:text-purple-400">
                  <span>Step {step.num} of 03</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
