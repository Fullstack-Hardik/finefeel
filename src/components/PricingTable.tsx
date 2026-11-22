"use client";

import React from "react";
import Link from "next/link";
import { Check } from "lucide-react";

export const PricingTable = () => {
  return (
    <section id="pricing" className="py-32 bg-[#F7F5FB] border-y border-[#ECE8F2]">
      <div className="max-w-[1248px] mx-auto px-6">
        {/* Titled Section */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-mono-kicker text-xs uppercase font-bold tracking-[0.1em] text-[#592B9B] px-3.5 py-1.5 rounded-full bg-white border border-[#ECE8F2] inline-block mb-4">
            [ SUPPLY TIERS &amp; COMMERCIAL TERMS ]
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-5xl tracking-[-0.04em] text-[#1A1523] uppercase">
            Commercial Supply Allocations
          </h2>
          <p className="font-body text-sm sm:text-base text-[#55505F] mt-3">
            Structured for regional pharmaceutical stockists, retail chains, and institutional distributor networks.
          </p>
        </div>

        {/* Three-Tier Card System */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch mb-12">
          {/* Card 1: Starter Allocation (60% opacity) */}
          <div className="rounded-[32px] bg-white border border-[#ECE8F2] p-8 flex flex-col justify-between opacity-60 hover:opacity-100 transition-opacity duration-200">
            <div>
              <span className="font-mono-kicker text-xs uppercase font-bold tracking-[0.1em] text-[#592B9B]">
                REGIONAL TRIAL
              </span>
              <h3 className="font-heading font-extrabold text-2xl text-[#1A1523] mt-2 mb-1">
                Pilot Distribution
              </h3>
              <p className="font-body text-xs text-[#55505F] mb-6">
                Ideal for independent pharmacy groups and single-district test launches.
              </p>

              <div className="space-y-3 pt-4 border-t border-[#ECE8F2]">
                {[
                  "Minimum Order: 25 Master Cartons",
                  "Standard Sanitary Pads & Napkins",
                  "Consignment Tracking & Barcode ID",
                  "Regional Dispatch Within 72 Hours",
                ].map((f, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-[#55505F]">
                    <Check className="w-4 h-4 text-[#592B9B] flex-shrink-0" />
                    <span>{f}</span>
                  </div>
                ))}
              </div>
            </div>

            <Link
              href="#contact"
              className="mt-8 w-full py-3 rounded-full text-center text-xs font-bold uppercase tracking-wider text-[#1A1523] border border-[#ECE8F2] hover:bg-[#F7F5FB] transition-colors"
            >
              Request Rate Sheet
            </Link>
          </div>

          {/* Card 2: Premium Center Card (Featured, #592B9B accent border & 'Most Relevant' badge) */}
          <div className="relative rounded-[32px] bg-white border-2 border-[#592B9B] p-8 sm:p-10 flex flex-col justify-between shadow-xl scale-100 lg:scale-105 z-10">
            {/* Badge */}
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#592B9B] text-white font-mono-kicker text-[11px] font-bold uppercase tracking-widest px-4 py-1 rounded-full shadow-sm">
              Most Relevant
            </div>

            <div>
              <span className="font-mono-kicker text-xs uppercase font-bold tracking-[0.1em] text-[#F16221]">
                WHOLESALE &amp; STATE-LEVEL
              </span>
              <h3 className="font-heading font-extrabold text-3xl text-[#1A1523] mt-2 mb-1">
                Exclusive Territory
              </h3>
              <p className="font-body text-xs sm:text-sm text-[#55505F] mb-6">
                Preferred contract for state stockists, major hypermarket chains, and hospital networks.
              </p>

              <div className="space-y-3.5 pt-4 border-t border-[#ECE8F2]">
                {[
                  "Full Range: Sanitary Pads + Baby Diapers",
                  "Custom Master Carton Branding & POS Collateral",
                  "Priority Factory Production Line Reservation",
                  "Dedicated Key Account Logistics Manager",
                  "Guaranteed 30-Day Replenishment Cycle",
                ].map((f, i) => (
                  <div key={i} className="flex items-center gap-2.5 text-xs sm:text-sm text-[#1A1523] font-medium">
                    <Check className="w-4 h-4 text-[#F16221] flex-shrink-0" />
                    <span>{f}</span>
                  </div>
                ))}
              </div>
            </div>

            <Link
              href="#contact"
              className="mt-8 w-full py-3.5 rounded-full text-center text-xs sm:text-sm font-bold uppercase tracking-wider text-white bg-[#F16221] hover:scale-[1.02] active:scale-100 transition-transform duration-200 shadow-md"
            >
              Lock Territory Allotment
            </Link>
          </div>

          {/* Card 3: Institutional Tier (60% opacity) */}
          <div className="rounded-[32px] bg-white border border-[#ECE8F2] p-8 flex flex-col justify-between opacity-60 hover:opacity-100 transition-opacity duration-200">
            <div>
              <span className="font-mono-kicker text-xs uppercase font-bold tracking-[0.1em] text-[#592B9B]">
                INSTITUTIONAL
              </span>
              <h3 className="font-heading font-extrabold text-2xl text-[#1A1523] mt-2 mb-1">
                Bulk Contract Supply
              </h3>
              <p className="font-body text-xs text-[#55505F] mb-6">
                Direct manufacturing volume for public healthcare tenders and enterprise distributors.
              </p>

              <div className="space-y-3 pt-4 border-t border-[#ECE8F2]">
                {[
                  "Container Load Direct Shipments (FCL)",
                  "Customized Sizing (240mm to 360mm)",
                  "Rigorous Batch Certificate of Analysis (COA)",
                  "Flexible Commercial Credit Lines",
                ].map((f, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-[#55505F]">
                    <Check className="w-4 h-4 text-[#592B9B] flex-shrink-0" />
                    <span>{f}</span>
                  </div>
                ))}
              </div>
            </div>

            <Link
              href="#contact"
              className="mt-8 w-full py-3 rounded-full text-center text-xs font-bold uppercase tracking-wider text-[#1A1523] border border-[#ECE8F2] hover:bg-[#F7F5FB] transition-colors"
            >
              Enterprise RFP Inquiry
            </Link>
          </div>
        </div>

        {/* Sample Brief Box: #F7F5FB rounded container for contextual value */}
        <div className="rounded-[24px] bg-[#FFFFFF] border border-[#592B9B]/20 p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
          <div className="space-y-1">
            <span className="font-mono-kicker text-[11px] font-bold tracking-[0.1em] text-[#592B9B] uppercase">
              [ SAMPLE SUPPLY BRIEF &amp; PRODUCT SAMPLE DISPATCH ]
            </span>
            <h4 className="font-heading font-extrabold text-lg text-[#1A1523]">
              Need physical samples for laboratory review or board evaluation?
            </h4>
            <p className="font-body text-xs sm:text-sm text-[#55505F]">
              We ship complete sterile sample test kits containing our ultra-thin pads, anion napkins, and diaper pants within 48 hours.
            </p>
          </div>

          <Link
            href="#contact"
            className="flex-shrink-0 px-6 py-3 rounded-full bg-[#1A1523] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#592B9B] transition-colors"
          >
            Dispatch Sample Kit
          </Link>
        </div>
      </div>
    </section>
  );
};
