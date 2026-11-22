"use client";

import React from "react";
import { ShieldCheck, Sparkles, Award, Heart, CheckCircle, Leaf, Zap, RefreshCw } from "lucide-react";

export const MarqueeStrip = () => {
  const brandPillars = [
    { label: "100% Breathable Cotton Softness", icon: Sparkles },
    { label: "Japanese SAP Gel Lock Core", icon: Zap },
    { label: "Anion Anti-Bacterial Layer", icon: ShieldCheck },
    { label: "Dermatologically Tested Safe", icon: Award },
    { label: "Feather-Touch 12-Hour Protection", icon: Heart },
    { label: "Zero Dioxins & Toxic Bleach", icon: CheckCircle },
    { label: "ISO 9001:2015 Certified Manufacturing", icon: Award },
    { label: "Biodegradable & Eco-Conscious Top Sheet", icon: Leaf },
    { label: "Leak-Lock 360° Comfort Wings", icon: RefreshCw },
  ];

  return (
    <div className="w-full border-y border-purple-100 dark:border-purple-900/40 bg-white/70 dark:bg-purple-950/40 backdrop-blur-sm py-4 overflow-hidden relative">
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

      <div className="animate-marquee flex items-center gap-8">
        {brandPillars.concat(brandPillars).map((pillar, idx) => {
          const Icon = pillar.icon;
          return (
            <div
              key={idx}
              className="flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-purple-50/80 dark:bg-purple-900/30 border border-purple-200/50 dark:border-purple-800/40 whitespace-nowrap text-xs sm:text-sm font-medium text-neutral-800 dark:text-neutral-200"
            >
              <Icon className="w-4 h-4 text-purple-600 dark:text-purple-400 flex-shrink-0" />
              <span>{pillar.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
