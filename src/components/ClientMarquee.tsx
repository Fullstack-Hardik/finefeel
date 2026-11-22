"use client";

import React from "react";

export const ClientMarquee = () => {
  const marqueeItems = [
    "FINEFEEL ULTRA-THIN",
    "JAPANESE SAP POLYMERS",
    "ANION HEALTHCARE CHIP",
    "12-HOUR DIAPER PANTS",
    "ISO 9001:2015 CERTIFIED",
    "0% HARMFUL DIOXINS",
    "DERM-SAFE PURE COTTON",
    "360° ELASTIC SEAL",
    "CLEAN-ROOM AUTOMATION",
  ];

  return (
    <div className="w-full bg-[#f2f7f4] border-y border-[#e2ece6] py-6 overflow-hidden">
      <div className="animate-marquee-slow flex items-center">
        {marqueeItems.concat(marqueeItems).map((text, index) => (
          <div
            key={index}
            className="font-heading font-extrabold text-2xl sm:text-3xl tracking-tight text-[#162a22] opacity-25 uppercase mx-10 whitespace-nowrap select-none hover:opacity-80 transition-opacity duration-200"
          >
            {text}
          </div>
        ))}
      </div>
    </div>
  );
};
