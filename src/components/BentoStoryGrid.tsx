"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";

export const BentoStoryGrid = () => {
  return (
    <section id="story" className="py-32 bg-[#FFFFFF]">
      <div className="max-w-[1248px] mx-auto px-6">
        <div className="mb-14">
          <span className="font-mono-kicker text-xs uppercase font-bold tracking-[0.1em] text-[#592B9B] px-3.5 py-1.5 rounded-full bg-[#F7F5FB] border border-[#ECE8F2] inline-block mb-3">
            [ INDUSTRIAL EXCELLENCE &amp; PRODUCT ARCHITECTURE ]
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-5xl tracking-[-0.04em] text-[#1A1523] uppercase">
            Bento Precision System
          </h2>
        </div>

        <div className="space-y-8">
          {/* Featured Card: full-width aspect-video with macOS traffic lights */}
          <div className="relative rounded-[32px] overflow-hidden border border-[#ECE8F2] bg-[#F7F5FB] group shadow-sm hover:shadow-xl transition-all duration-300 aspect-[16/9] md:aspect-[21/9] flex flex-col justify-between p-8 sm:p-12">
            {/* Top-left: Bento Traffic Controls */}
            <div className="flex items-center gap-[6px] z-20">
              <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
              <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
              <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
            </div>

            {/* Background Graphic & Technical Visualization with grayscale to color hover */}
            <div className="absolute inset-0 z-0 overflow-hidden flex items-center justify-center p-8 pointer-events-none">
              <div className="w-full h-full rounded-2xl bg-gradient-to-tr from-[#592B9B]/10 via-[#F7F5FB] to-[#F16221]/10 flex items-center justify-center filter grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500">
                <div className="text-center space-y-4">
                  <div className="font-mono-kicker text-sm tracking-widest text-[#592B9B] font-bold">
                    FINEFEEL AUTOMATED ROBOTIC FABRICATION
                  </div>
                  <div className="w-64 h-32 mx-auto rounded-3xl border-2 border-dashed border-[#592B9B]/30 flex items-center justify-center bg-white/60 backdrop-blur-sm">
                    <span className="font-heading font-extrabold text-lg text-[#1A1523]">
                      7-LAYER SAP CELL STRUCTURE
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Content & Overlay */}
            <div className="relative z-20 max-w-xl bg-white/80 dark:bg-white/95 backdrop-blur-md p-6 rounded-2xl border border-[#ECE8F2]">
              <span className="font-mono-kicker text-[10px] font-bold tracking-[0.1em] text-[#F16221] uppercase">
                FEATURED PRODUCTION CELL
              </span>
              <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-[#1A1523] mt-1 mb-2">
                Continuous Non-Woven Hydrophobic Assembly
              </h3>
              <p className="font-body text-xs sm:text-sm text-[#55505F] leading-[1.6]">
                Proprietary thermal bonding eliminates adhesive stiffening, ensuring pads and diapers remain 
                pliant, silky, and unrestrictive through thousands of movement cycles.
              </p>
            </div>
          </div>

          {/* Sub-cards: 2-column grid, aspect-4/3 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Sub-card 1: Feminine Hygiene Engineering */}
            <div className="relative rounded-[32px] overflow-hidden border border-[#ECE8F2] bg-[#F7F5FB] group shadow-sm hover:shadow-xl transition-all duration-300 aspect-[4/3] p-8 flex flex-col justify-between">
              {/* Top metadata */}
              <div className="flex items-center justify-between z-20">
                <span className="font-mono-kicker text-xs uppercase font-bold tracking-[0.1em] text-[#592B9B] bg-white px-3 py-1 rounded-full border border-[#ECE8F2]">
                  PRODUCT CLASS: 01
                </span>
                <ArrowUpRight className="w-5 h-5 text-[#592B9B] group-hover:text-[#F16221] transition-colors" />
              </div>

              {/* Graphic container with default grayscale */}
              <div className="absolute inset-0 z-0 flex items-center justify-center p-8 pointer-events-none">
                <div className="w-3/4 h-3/4 rounded-2xl bg-white border border-[#ECE8F2] flex flex-col items-center justify-center shadow-inner filter grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500">
                  <div className="w-20 h-32 rounded-full border-2 border-[#592B9B] bg-gradient-to-b from-white via-purple-50 to-purple-100 flex items-center justify-center">
                    <span className="font-mono-kicker text-[9px] font-bold text-[#592B9B]">SAP 0.8mm</span>
                  </div>
                </div>
              </div>

              {/* Hover overlay with semi-transparent #1A1523 */}
              <div className="relative z-20 bg-[#1A1523]/90 text-white backdrop-blur-md p-6 rounded-2xl border border-white/10 opacity-95 group-hover:opacity-100 transition-opacity">
                <h4 className="font-heading font-extrabold text-lg text-white">
                  FineFeel Ultra-Thin Sanitary Napkins
                </h4>
                <p className="font-body text-xs text-white/70 mt-1 leading-[1.6]">
                  Japanese super-absorbent core paired with micro-perforated airflow release film for zero-heat discomfort.
                </p>
              </div>
            </div>

            {/* Sub-card 2: Infant Care Engineering */}
            <div className="relative rounded-[32px] overflow-hidden border border-[#ECE8F2] bg-[#F7F5FB] group shadow-sm hover:shadow-xl transition-all duration-300 aspect-[4/3] p-8 flex flex-col justify-between">
              {/* Top metadata */}
              <div className="flex items-center justify-between z-20">
                <span className="font-mono-kicker text-xs uppercase font-bold tracking-[0.1em] text-[#592B9B] bg-white px-3 py-1 rounded-full border border-[#ECE8F2]">
                  PRODUCT CLASS: 02
                </span>
                <ArrowUpRight className="w-5 h-5 text-[#592B9B] group-hover:text-[#F16221] transition-colors" />
              </div>

              {/* Graphic container with default grayscale */}
              <div className="absolute inset-0 z-0 flex items-center justify-center p-8 pointer-events-none">
                <div className="w-3/4 h-3/4 rounded-2xl bg-white border border-[#ECE8F2] flex flex-col items-center justify-center shadow-inner filter grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500">
                  <div className="w-28 h-28 rounded-2xl border-2 border-[#F16221] bg-gradient-to-b from-white via-orange-50 to-orange-100 flex flex-col items-center justify-center p-2 text-center">
                    <span className="font-mono-kicker text-[9px] font-bold text-[#F16221]">360° WAIST</span>
                    <span className="text-[8px] text-neutral-500 mt-1">12HR DRYNESS</span>
                  </div>
                </div>
              </div>

              {/* Hover overlay with semi-transparent #1A1523 */}
              <div className="relative z-20 bg-[#1A1523]/90 text-white backdrop-blur-md p-6 rounded-2xl border border-white/10 opacity-95 group-hover:opacity-100 transition-opacity">
                <h4 className="font-heading font-extrabold text-lg text-white">
                  Feather-Touch Baby Diaper Pants
                </h4>
                <p className="font-body text-xs text-white/70 mt-1 leading-[1.6]">
                  Ultra-soft elastic waist with zero red skin-compression marks and live yellow-to-blue wetness sensors.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
