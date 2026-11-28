"use client";

import React from "react";
import { NotchedProjectCard } from "@/components/ui/notched-project-card";
import { Sparkles, ShieldCheck, Zap, Droplets, CheckCircle2 } from "lucide-react";

export const ProductArchitectureSection = () => {
  return (
    <section id="products" className="py-24 sm:py-32 relative">
      <div className="max-w-[1248px] mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="font-mono-kicker text-xs uppercase font-bold tracking-[0.14em] text-emerald-800 px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 inline-block mb-3">
              [ OFFICIAL FMCG PRODUCT PORTFOLIO ]
            </span>
            <h2 className="font-heading font-extrabold text-3xl sm:text-5xl tracking-[-0.04em] text-[#162a22] uppercase">
              The FineFeel Lineup
            </h2>
          </div>
          <p className="font-body text-sm sm:text-base text-[#40564d] max-w-md">
            Directly manufactured with Japanese SAP gel technology, 280mm &amp; 320mm XL wing protection, 
            and soft cottony touch for uncompromised all-day confidence.
          </p>
        </div>

        {/* 4 Notched Project Cards with professional studio photos */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Card 0: FineFeel Regular 230mm (7 Pads Wings - MRP ₹28) */}
          <NotchedProjectCard
            href="/contact"
            title="FineFeel Regular — MRP ₹28"
            description="Regular 230mm • 7 Pads Wings • MRP ₹28. Magic Gel core, fresh flower scent, up to 100% stain protection, and SAP gel technology."
            image="/products/finefeel-regular-28.webp"
            badge="Regular 7 Pads • MRP ₹28"
            tags={["MRP ₹28", "230mm Regular", "Magic Gel"]}
            surface="#fbfcf9"
            accent="#db2777"
            monochrome={false}
          />

          {/* Card 0b: FineFeel XL 280mm (6 Pads Wings - MRP ₹30) */}
          <NotchedProjectCard
            href="/contact"
            title="FineFeel XL — MRP ₹30"
            description="Extra Large 280mm XL • 6 Pads Wings • MRP ₹30. Magic Gel, fresh flower scent, up to 100% stain protection, and SAP gel technology."
            image="/products/finefeel-xl-30.webp"
            badge="XL 6 Pads • MRP ₹30"
            tags={["MRP ₹30", "280mm XL", "6 Pads Wings"]}
            surface="#fbfcf9"
            accent="#e11d48"
            monochrome={false}
          />
          {/* Card 1: FineFeel Blue Pack (XL 7 Pads - MRP ₹45) */}
          <NotchedProjectCard
            href="/contact"
            title="FineFeel Anion XL — MRP ₹45"
            description="XL 7 Pads Wings (280mm) • MRP ₹45. Extra absorbent Japanese SAP gel technology, anti-bacterial green anion strip, and cottony soft comfort."
            image="/products/finefeel-blue-hands.webp"
            badge="XL 7 Pads • MRP ₹45"
            tags={["MRP ₹45", "7 Pads XL", "SAP Gel"]}
            surface="#fbfcf9"
            accent="#0284c7"
            monochrome={false}
          />

          {/* Card 2: FineFeel XXL Tripod with Anion & Hot Air Sheet (10 Pieces - MRP ₹80) */}
          <NotchedProjectCard
            href="/contact"
            title="XXL Tripod Anion — MRP ₹80"
            description="XXL Tripod with Anion & Hot Air Sheet • 10 Pieces • MRP ₹80. Ultra-soft hot air breathable top-sheet, anion strip, and 12-hour leak protection."
            image="/products/finefeel-pink-cotton.webp"
            badge="XXL 10 Pieces • MRP ₹80"
            tags={["MRP ₹80", "Anion + Hot Air", "10 Pieces"]}
            surface="#fbfcf9"
            accent="#e11d48"
            monochrome={false}
          />

          {/* Card 3: FineFeel Baby & Adult Diapers Line */}
          <NotchedProjectCard
            href="/contact"
            title="Baby Diaper & Adult Diapers"
            description="360° bubble-soft elastic waist, dual leg leak guards, high-speed fluid distribution, and rash-free breathability."
            image="/products/finefeel-mall-activation.webp"
            badge="Baby & Adult Line"
            tags={["Bubble Waist", "Dual Leak Guards", "Wetness Sensor"]}
            surface="#fbfcf9"
            accent="#059669"
            monochrome={false}
          />
        </div>

        {/* Product Packaging Showcase Highlight Banner */}
        <div className="mt-14 rounded-[36px] border border-emerald-100 bg-[#fbfcf9]/90 backdrop-blur-[14px] p-6 sm:p-10 shadow-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 relative rounded-2xl overflow-hidden border border-emerald-100 shadow-md h-64 sm:h-72">
              <img
                src="/products/finefeel-pink-studio.webp"
                alt="FineFeel Packaging Studio Packshot"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-bold text-emerald-800 font-mono-kicker uppercase shadow-xs">
                Studio Packshot View
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <span className="font-mono-kicker text-xs uppercase font-bold tracking-widest text-[#f16221]">
                Pack Specs &amp; Supply Reliability
              </span>
              <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#162a22] uppercase">
                हर माँ का विश्वास फाइनफ़ील सिक्योर के साथ
              </h3>
              <p className="font-body text-sm text-[#40564d] leading-relaxed">
                Our individual foil-sealed and sterile-packaged units are manufactured under automated Class-100k sterile air conditions. With zero chlorine bleaching and dermatologically safe cotton topsheets, FineFeel delivers retail-ready shelf appeal and consumer satisfaction.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                <div className="p-3.5 rounded-xl bg-white border border-emerald-100">
                  <div className="text-xs font-mono-kicker text-emerald-800 font-bold uppercase">Size</div>
                  <div className="font-heading font-extrabold text-lg text-[#162a22]">280mm XL</div>
                </div>
                <div className="p-3.5 rounded-xl bg-white border border-emerald-100">
                  <div className="text-xs font-mono-kicker text-emerald-800 font-bold uppercase">Technology</div>
                  <div className="font-heading font-extrabold text-lg text-[#162a22]">SAP Gel Core</div>
                </div>
                <div className="p-3.5 rounded-xl bg-white border border-emerald-100 col-span-2 sm:col-span-1">
                  <div className="text-xs font-mono-kicker text-emerald-800 font-bold uppercase">Protection</div>
                  <div className="font-heading font-extrabold text-lg text-[#162a22]">12HR Overnight</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
