"use client";

import React from "react";
import { CheckCircle2, ShieldAlert, Cpu, HeartHandshake, Smile, RefreshCcw } from "lucide-react";

export const WhyChooseUs = () => {
  const points = [
    {
      title: "Skin-Safe & Hypoallergenic",
      desc: "Zero added perfumes, parabens, fluorescent agents, or elemental chlorine. Formulated exclusively for sensitive skin.",
      icon: Smile,
    },
    {
      title: "Automated Contact-Free Processing",
      desc: "Our clean-room manufacturing lines ensure raw material to final packed item stays free of human touch contamination.",
      icon: Cpu,
    },
    {
      title: "Superior Japanese Polymer",
      desc: "High gel-lock ratio traps liquid in seconds and ensures the top surface stays dry even during strenuous activity.",
      icon: RefreshCcw,
    },
    {
      title: "Distributor & B2B Partner Friendly",
      desc: "Reliable production scheduling, bulk order logistics, and consistent packaging standards for wholesalers nationwide.",
      icon: HeartHandshake,
    },
  ];

  return (
    <section id="why-us" className="py-20 sm:py-28 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-5 space-y-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-100 dark:bg-purple-900/40 border border-purple-200 text-purple-800 dark:text-purple-300 text-xs font-semibold">
              The FineFeel Distinction
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-neutral-900 dark:text-neutral-50 tracking-tight leading-tight">
              Why Families & Retailers{" "}
              <span className="italic font-serif bg-gradient-to-r from-purple-700 to-pink-600 bg-clip-text text-transparent">
                Rely On FineFeel
              </span>
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
              In an industry where reliability is paramount, FineFeel Secure Pvt. Ltd. creates products that protect what matters most — personal health, hygiene, and family peace of mind.
            </p>

            <div className="p-6 rounded-3xl bg-gradient-to-br from-purple-100/60 to-pink-50/60 dark:from-purple-950/60 dark:to-neutral-900 border border-purple-200 dark:border-purple-800/60">
              <h4 className="font-bold text-neutral-900 dark:text-neutral-100 text-base mb-1">
                Looking to Partner with Us?
              </h4>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 mb-4">
                We supply authorized pharmacy networks, hypermarket chains, and regional retail distributors with reliable FMCG margins and marketing collateral.
              </p>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-purple-700 text-white hover:bg-purple-800 transition-colors shadow-sm"
              >
                Inquire For Distribution
              </a>
            </div>
          </div>

          {/* Right Cards Column */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {points.map((p, i) => {
              const Icon = p.icon;
              return (
                <div
                  key={i}
                  className="rounded-3xl bg-white dark:bg-purple-950/40 p-6 border border-purple-100 dark:border-purple-800/50 shadow-sm hover:shadow-md transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-xl bg-purple-100 dark:bg-purple-900/40 flex items-center justify-center text-purple-700 dark:text-purple-300 mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-base text-neutral-900 dark:text-neutral-100 mb-2">
                    {p.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                    {p.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
