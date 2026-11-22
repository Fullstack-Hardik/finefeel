"use client";

import React from "react";

export const ProofGrid = () => {
  const stats = [
    {
      stat: "0.8mm",
      kicker: "PROFILE THICKNESS",
      desc: "Ultra-thin sanitary napkins with featherweight discreet fit.",
    },
    {
      stat: "12HR",
      kicker: "CONTINUOUS DRYNESS",
      desc: "Instant gel-lock core preventing fluid wetback and chafing.",
    },
    {
      stat: "99.9%",
      kicker: "ANTI-BACTERIAL",
      desc: "Therapeutic green anion strip counteracting intimate odor.",
    },
    {
      stat: "100%",
      kicker: "TOUCH-FREE HYGIENE",
      desc: "High-speed clean-room assembly lines without human contact.",
    },
    {
      stat: "0%",
      kicker: "CHLORINE & DIOXINS",
      desc: "Zero harsh synthetic fragrances or carcinogenic bleaching agents.",
    },
  ];

  return (
    <section id="proof" className="py-28">
      <div className="max-w-[1248px] mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono-kicker text-xs uppercase font-bold tracking-[0.12em] text-emerald-800 px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 inline-block mb-3">
            [ PROOF &amp; CAPACITY METRICS ]
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-5xl tracking-[-0.04em] text-[#162a22] uppercase">
            Built For Relentless Velocity
          </h2>
        </div>

        {/* 5-Column Grid with airy creme-green borders and subtle depth */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {stats.map((item, index) => (
            <div
              key={index}
              className="rounded-[32px] p-7 flex flex-col justify-between border border-emerald-100 bg-white/70 backdrop-blur-md shadow-xs hover:border-emerald-300 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              <div>
                <div className="font-heading font-black text-4xl sm:text-5xl text-emerald-800 tracking-tight mb-2">
                  {item.stat}
                </div>
                <div className="font-mono-kicker text-[10px] font-bold tracking-[0.1em] text-emerald-700 uppercase mb-4">
                  {item.kicker}
                </div>
              </div>
              <p className="font-body text-xs text-[#40564d] leading-[1.6]">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
