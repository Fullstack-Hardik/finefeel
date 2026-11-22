"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Sparkles, ShieldCheck } from "lucide-react";
import { RevealText } from "@/components/ui/reveal-text";

export const HeroSection = () => {
  return (
    <section className="relative min-h-[92vh] pt-20 pb-16 sm:pt-24 sm:pb-20 flex flex-col items-center justify-center text-center px-4 sm:px-6 overflow-hidden">
      <div className="max-w-[1248px] mx-auto flex flex-col items-center justify-center relative z-10 w-full">
        {/* Top Kicker in Sometype Mono */}
        <div className="mb-4 sm:mb-6">
          <span className="font-mono-kicker text-[11px] sm:text-xs uppercase font-bold tracking-[0.14em] text-emerald-800 px-4 py-1.5 rounded-full bg-emerald-50/90 backdrop-blur-md border border-emerald-200/80 shadow-xs inline-flex items-center gap-2">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            [ FMCG VELOCITY &amp; PRECISION MANUFACTURING ]
          </span>
        </div>

        {/* Hero Card Container with soft creme-green glass backdrop */}
        <div className="bg-[#fbfcf9]/85 backdrop-blur-[14px] px-6 sm:px-12 py-8 sm:py-12 rounded-[36px] sm:rounded-[48px] border border-emerald-100 shadow-xl mb-6 max-w-5xl w-full">
          
          {/* Company Name with RevealText interactive animation */}
          <div className="py-2 sm:py-3 mb-2 flex flex-col items-center justify-center">
            <RevealText
              text="FINEFEEL"
              textColor="text-[#162a22]"
              overlayColor="text-[#f16221]"
              fontSize="text-[44px] sm:text-[76px] md:text-[96px] lg:text-[120px]"
              letterDelay={0.06}
              overlayDelay={0.04}
              overlayDuration={0.35}
              springDuration={500}
            />
            <div className="font-mono-kicker text-xs sm:text-sm font-bold tracking-[0.25em] text-emerald-800 uppercase mt-[-4px] sm:mt-[-8px]">
              SECURE PVT. LTD.
            </div>
          </div>

          <h2 className="font-heading font-extrabold text-[clamp(1.75rem,4vw,3.2rem)] leading-[1.05] tracking-[-0.03em] text-[#162a22] uppercase">
            Engineered <span className="text-emerald-700">Absolute</span> Protection.
          </h2>

          {/* Body text in Inter */}
          <p className="font-body text-sm sm:text-base lg:text-lg text-[#40564d] leading-[1.65] max-w-2xl mx-auto mt-4 sm:mt-5">
            FineFeel Secure Pvt. Ltd. deploys continuous high-speed automation and Japanese SAP cores 
            to produce next-generation feminine hygiene and infant-care essentials at scale.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mt-6 sm:mt-8 w-full sm:w-auto">
            {/* Primary CTA: Orange pill with arrow icon */}
            <Link
              href="#products"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 sm:px-8 sm:py-4 rounded-full bg-[#f16221] text-white text-[14px] sm:text-[15px] font-bold uppercase tracking-wider hover:scale-[1.02] active:scale-100 transition-transform duration-200 shadow-md group"
            >
              <span>Explore Product Portfolio</span>
              <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
            </Link>

            {/* Secondary CTA: Ghost button with creme-green border */}
            <Link
              href="#about"
              className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 sm:px-8 sm:py-4 rounded-full bg-white/90 text-[#162a22] text-[14px] sm:text-[15px] font-bold border border-emerald-200 hover:bg-emerald-50 transition-all duration-200"
            >
              Company Story
            </Link>
          </div>
        </div>

        {/* Live Interaction Hint */}
        <div className="font-mono-kicker text-[10px] sm:text-xs font-bold text-[#162a22]/80 tracking-widest uppercase bg-white/80 border border-emerald-200/80 backdrop-blur-md px-4 py-1.5 rounded-full shadow-xs">
          ☁ Hover over company letters to reveal texture • Drag across sky to part clouds
        </div>
      </div>
    </section>
  );
};
