"use client";

import React from "react";
import { ShieldCheck, Sparkles, Droplets, Feather, RefreshCw, HeartHandshake } from "lucide-react";

export const QualityAndComfort = () => {
  const cards = [
    {
      title: "Cottony Soft Top-Sheet",
      desc: "Gentle non-woven fabric specially treated to feel like pure cotton, eliminating chafing and moisture build-up.",
      icon: Feather,
      tag: "Gentle on Skin",
    },
    {
      title: "Japanese Super Absorbent Core",
      desc: "High-density SAP micro-granules rapidly convert liquid into gel within seconds, preventing wet-back and leakage.",
      icon: Droplets,
      tag: "Rapid Dry",
    },
    {
      title: "Anion Multi-Care Strip",
      desc: "Built-in negative ion chip promotes breathability, inhibits odor-causing bacteria, and keeps you feeling refreshed.",
      icon: Sparkles,
      tag: "Antibacterial",
    },
    {
      title: "360° Elastic Waist & Wings",
      desc: "Engineered stretch barriers conform to body contours seamlessly during sleep, work, workouts, and movement.",
      icon: RefreshCw,
      tag: "Anti-Leakage",
    },
    {
      title: "Breathable Micro-Porous Film",
      desc: "Releases heat and trapped humidity while remaining 100% impenetrable to fluids, ensuring continuous air circulation.",
      icon: ShieldCheck,
      tag: "Zero Redness",
    },
    {
      title: "Dermatologist Approved",
      desc: "Clinically examined and verified hypoallergenic. Zero added chlorine bleach, toxic dyes, or harsh synthetic aromas.",
      icon: HeartHandshake,
      tag: "Derm-Safe",
    },
  ];

  return (
    <section id="quality" className="py-20 sm:py-28 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-100 dark:bg-purple-900/40 border border-purple-200 dark:border-purple-800 text-purple-800 dark:text-purple-300 text-xs font-semibold mb-3">
            <ShieldCheck className="w-3.5 h-3.5" />
            Quality & Comfort Philosophy
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-neutral-900 dark:text-neutral-50 tracking-tight leading-tight">
            Every Detail Matters.{" "}
            <span className="italic font-serif bg-gradient-to-r from-purple-700 to-pink-600 bg-clip-text text-transparent">
              Every Day.
            </span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
            We hold our manufacturing to the highest standards of international hygiene, safety, and ergonomic comfort.
          </p>
        </div>

        {/* 6 Feature Bento Cards matching reference style */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="group relative rounded-3xl bg-white dark:bg-purple-950/40 p-7 border border-purple-100 dark:border-purple-800/60 shadow-sm hover:shadow-xl hover:border-purple-300 dark:hover:border-purple-700 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-100 to-pink-100 dark:from-purple-900/60 dark:to-purple-800/40 flex items-center justify-center text-purple-700 dark:text-purple-300 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-purple-50 dark:bg-purple-900/50 text-purple-600 dark:text-purple-300 border border-purple-200/50 dark:border-purple-700/50">
                    {item.tag}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-neutral-900 dark:text-neutral-100 mb-2.5">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
