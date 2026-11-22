"use client";

import React from "react";
import Image from "next/link";
import { Shield, Factory, Award, CheckCircle2, Droplets, Sparkles } from "lucide-react";

export const AboutSection = () => {
  return (
    <section id="about" className="py-24 sm:py-32 relative overflow-hidden">
      <div className="max-w-[1248px] mx-auto px-4 sm:px-6 relative">
        {/* Main Glass Card Container */}
        <div className="relative rounded-[40px] sm:rounded-[48px] border border-emerald-100/90 bg-[#fbfcf9]/90 backdrop-blur-[16px] shadow-2xl p-6 sm:p-12 lg:p-16 overflow-hidden">
          
          {/* Subtle Ambient Decorative Glows */}
          <div className="absolute -top-32 -right-32 w-80 h-80 rounded-full bg-emerald-200/30 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-32 -left-32 w-80 h-80 rounded-full bg-[#f16221]/15 blur-3xl pointer-events-none" />

          {/* Section Kicker */}
          <div className="mb-4">
            <span className="font-mono-kicker text-[11px] sm:text-xs uppercase font-bold tracking-[0.14em] text-emerald-800 px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-200/80 inline-flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              [ ABOUT FINEFEEL SECURE ]
            </span>
          </div>

          {/* Heading */}
          <div className="max-w-3xl mb-8">
            <h2 className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-6xl tracking-[-0.03em] text-[#162a22] uppercase leading-[1.04]">
              Purity &amp; Protection <br />
              <span className="text-emerald-700">Engineered For Living.</span>
            </h2>
            <p className="font-body text-base sm:text-lg text-[#3b5046] leading-relaxed mt-5">
              FineFeel Secure Pvt. Ltd. is a modern hygiene and personal wellness manufacturer. 
              We combine Japanese super-absorbent polymer (SAP) technology, continuous clean-room automation, 
              and ethically sourced organic cotton fibers to deliver zero-leak security, hypoallergenic comfort, 
              and reliable care for women and families across global markets.
            </p>
          </div>

          {/* Middle Layout: Core Pillars + Transparent Fade Hero Image Banner */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-10">
            {/* Left 7 Cols: Feature Pillar Cards */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Pillar 1: 100% Toxin-Free */}
                <div className="p-6 rounded-3xl bg-white/85 border border-emerald-100 shadow-sm hover:border-emerald-300 hover:shadow-md transition-all duration-200">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200/60 flex items-center justify-center text-emerald-700 mb-4">
                    <Shield className="w-6 h-6" />
                  </div>
                  <h3 className="font-heading font-black text-lg text-[#162a22] uppercase tracking-tight">
                    100% Toxin-Free
                  </h3>
                  <p className="font-body text-xs sm:text-sm text-[#4b6056] mt-2 leading-relaxed">
                    Zero chlorine bleaching, synthetic fragrance, or harsh chemical binders. Safe for everyday contact.
                  </p>
                </div>

                {/* Pillar 2: Touchless Production */}
                <div className="p-6 rounded-3xl bg-white/85 border border-emerald-100 shadow-sm hover:border-emerald-300 hover:shadow-md transition-all duration-200">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200/60 flex items-center justify-center text-emerald-700 mb-4">
                    <Factory className="w-6 h-6" />
                  </div>
                  <h3 className="font-heading font-black text-lg text-[#162a22] uppercase tracking-tight">
                    Touchless Production
                  </h3>
                  <p className="font-body text-xs sm:text-sm text-[#4b6056] mt-2 leading-relaxed">
                    Class-100k sterile air filtration with automated optical camera inspections eliminating human contact.
                  </p>
                </div>
              </div>

              {/* Transparent Fade Production Imagery Banner */}
              <div className="relative rounded-3xl overflow-hidden h-44 sm:h-52 border border-emerald-100 shadow-inner group">
                <img
                  src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80"
                  alt="Precision automated cleanroom manufacturing"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                {/* Transparent fade gradient overlay that seamlessly blends with the crème-green palette */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#fbfcf9]/95 via-[#fbfcf9]/70 to-transparent flex items-center p-6 sm:p-8">
                  <div className="max-w-xs">
                    <span className="font-mono-kicker text-[10px] font-bold tracking-widest uppercase text-emerald-800 bg-white/90 px-2.5 py-1 rounded-full border border-emerald-200">
                      Automated Assembly
                    </span>
                    <h4 className="font-heading font-extrabold text-base sm:text-lg text-[#162a22] mt-2">
                      Precision Robotics &amp; Cleanroom Lines
                    </h4>
                    <p className="text-xs text-[#40564d] mt-1 font-body hidden sm:block">
                      High-throughput optical vision QA inspecting 1,200 units every single minute.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right 5 Cols: Global Standard & Why Partners Choose FineFeel */}
            <div className="lg:col-span-5 flex flex-col gap-4 justify-between">
              {/* Global Standard Box */}
              <div className="p-7 sm:p-8 rounded-3xl bg-gradient-to-br from-emerald-850 to-emerald-950 bg-emerald-900 text-white shadow-xl relative overflow-hidden">
                <div className="absolute -bottom-8 -right-8 w-36 h-36 rounded-full bg-emerald-500/20 blur-2xl" />
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono-kicker text-[11px] font-bold text-emerald-200 uppercase tracking-widest">
                      Global Standard
                    </span>
                    <Award className="w-5 h-5 text-emerald-300" />
                  </div>
                  <h3 className="font-heading font-black text-2xl sm:text-3xl tracking-tight text-white">
                    ISO 9001 &amp; CE Certified
                  </h3>
                  <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed mt-3 font-body">
                    Compliant with stringent international safety, biocompatibility, and dermatological sensitivity benchmarks.
                  </p>
                </div>
              </div>

              {/* Why Partners Choose FineFeel Box */}
              <div className="p-7 sm:p-8 rounded-3xl bg-white/90 border border-emerald-100 shadow-sm flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-emerald-800 font-mono-kicker text-xs font-bold uppercase tracking-wider mb-4">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    Why Partners Choose FineFeel
                  </div>
                  <ul className="space-y-3.5">
                    <li className="flex items-start gap-3 text-xs sm:text-sm text-[#273d32] font-body">
                      <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 text-xs font-bold mt-0.5">
                        ✓
                      </div>
                      <div>
                        <strong className="text-[#162a22]">High-speed continuous volume manufacturing</strong>
                        <p className="text-xs text-[#52685d] mt-0.5">Uninterrupted supply chain guarantees for regional &amp; international distributors.</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3 text-xs sm:text-sm text-[#273d32] font-body">
                      <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 text-xs font-bold mt-0.5">
                        ✓
                      </div>
                      <div>
                        <strong className="text-[#162a22]">OEM &amp; private label manufacturing flexibility</strong>
                        <p className="text-xs text-[#52685d] mt-0.5">Custom packaging sizes, anion chip strip integration, and core branding.</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3 text-xs sm:text-sm text-[#273d32] font-body">
                      <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 text-xs font-bold mt-0.5">
                        ✓
                      </div>
                      <div>
                        <strong className="text-[#162a22]">Ultra-absorbent 0.8mm barely-there core profiles</strong>
                        <p className="text-xs text-[#52685d] mt-0.5">Patented SAP locking lattice delivering instant dryback under heavy loads.</p>
                      </div>
                    </li>
                  </ul>
                </div>

                <div className="mt-6 pt-5 border-t border-emerald-100/90 flex items-center justify-between text-xs text-emerald-800 font-mono-kicker">
                  <span>Factory Audited • Batch Verified</span>
                  <span className="text-[#f16221] font-bold">Zero-Dioxin Guarantee</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
