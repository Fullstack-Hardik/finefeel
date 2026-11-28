"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Sparkles, ShieldCheck, CheckCircle2, Award, Zap } from "lucide-react";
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

        {/* Hero Card Container with rich glass layering */}
        <div className="relative overflow-hidden bg-[#fbfcf9]/75 backdrop-blur-[16px] px-6 sm:px-12 py-10 sm:py-14 rounded-[36px] sm:rounded-[48px] border border-emerald-200/80 shadow-2xl mb-8 max-w-5xl w-full group">
          
          {/* Enhanced Visibility Background Visual (Clearly visible, less transparent) */}
          <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden flex items-center justify-center">
            <img
              src="/products/hero-packet-hands.webp"
              alt="FineFeel Anion Napkin in hands visual"
              className="w-full h-full object-cover object-center opacity-45 sm:opacity-50 group-hover:opacity-60 scale-100 group-hover:scale-105 transition-all duration-700 ease-out filter contrast-105"
            />
            {/* Subtle soft gradient overlay so text has high contrast but packet remains clearly visible */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#fbfcf9]/95 via-[#fbfcf9]/60 to-[#fbfcf9]/85" />
          </div>

          {/* Company Name with RevealText interactive animation */}
          <div className="relative z-10 py-2 sm:py-3 mb-2 flex flex-col items-center justify-center">
            <div className="bg-white/85 backdrop-blur-md px-6 py-2 rounded-3xl border border-emerald-100 shadow-sm inline-block">
              <RevealText
                text="FINEFEEL"
                textColor="text-[#162a22]"
                overlayColor="text-[#f16221]"
                fontSize="text-[44px] sm:text-[76px] md:text-[96px] lg:text-[118px]"
                letterDelay={0.06}
                overlayDelay={0.04}
                overlayDuration={0.35}
                springDuration={500}
              />
              <div className="font-mono-kicker text-xs sm:text-sm font-black tracking-[0.25em] text-emerald-800 uppercase mt-[-4px] sm:mt-[-8px]">
                SECURE PVT. LTD.
              </div>
            </div>
          </div>

          <h2 className="relative z-10 font-heading font-black text-[clamp(1.75rem,4.2vw,3.4rem)] leading-[1.05] tracking-[-0.03em] text-[#162a22] uppercase mt-3">
            Engineered <span className="text-emerald-700 bg-emerald-50/80 px-2.5 py-0.5 rounded-xl border border-emerald-200">Absolute</span> Protection.
          </h2>

          {/* Body text in Inter */}
          <p className="relative z-10 font-body text-sm sm:text-base lg:text-lg text-[#1e342a] font-semibold leading-[1.65] max-w-2xl mx-auto mt-4 sm:mt-5 bg-white/70 backdrop-blur-sm p-3 rounded-2xl border border-emerald-100/60 shadow-xs">
            Fine Feel (FineFeel Secure Pvt. Ltd.) deploys continuous high-speed automation and Japanese SAP cores 
            to produce next-generation sanitary pads, period care, and infant-care essentials in India.
          </p>

          {/* Quick Metrics Badges in Hero */}
          <div className="relative z-10 flex flex-wrap items-center justify-center gap-2.5 sm:gap-4 mt-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-emerald-200 text-xs font-mono-kicker font-bold text-emerald-900 shadow-xs">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> 280mm &amp; 320mm XL Wings
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-emerald-200 text-xs font-mono-kicker font-bold text-emerald-900 shadow-xs">
              <Zap className="w-3.5 h-3.5 text-[#f16221]" /> Japanese SAP Gel Core
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-emerald-200 text-xs font-mono-kicker font-bold text-emerald-900 shadow-xs">
              <Award className="w-3.5 h-3.5 text-emerald-600" /> ISO 9001 Certified Clean-Room
            </span>
          </div>

          {/* Action Buttons */}
          <div className="relative z-10 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mt-8 w-full sm:w-auto">
            {/* Primary CTA: Orange pill with arrow icon */}
            <Link
              href="#products"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#f16221] text-white text-[14px] sm:text-[15px] font-bold uppercase tracking-wider hover:scale-[1.02] active:scale-100 transition-transform duration-200 shadow-lg group/btn"
            >
              <span>Explore Product Portfolio</span>
              <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform duration-200" />
            </Link>

            {/* Secondary CTA: Ghost button with creme-green border */}
            <Link
              href="#about"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full bg-white/95 text-[#162a22] text-[14px] sm:text-[15px] font-bold border border-emerald-200 hover:bg-emerald-50 transition-all duration-200 shadow-sm"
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
