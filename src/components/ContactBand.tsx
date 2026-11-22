"use client";

import React, { useState } from "react";
import { ArrowUpRight, Send } from "lucide-react";

export const ContactBand = () => {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="contact" className="relative w-full bg-[#1A102B] text-white py-32 overflow-hidden">
      {/* Subtle blurred radial glow (#592B9B at 20% opacity in bottom corner) */}
      <div className="absolute -bottom-24 -right-24 w-[500px] h-[500px] bg-[#592B9B]/20 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-[1248px] mx-auto px-6 relative z-10">
        <div className="mb-12">
          <span className="font-mono-kicker text-xs uppercase font-bold tracking-[0.1em] text-[#F16221] px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 inline-block mb-6">
            [ CONTINUOUS CHANNEL ENGAGEMENT ]
          </span>

          {/* Massive headline 8vw */}
          <h2 className="font-heading font-extrabold text-[clamp(2.75rem,7.5vw,6.5rem)] leading-[0.92] tracking-[-0.04em] text-white uppercase max-w-5xl">
            Let&apos;s Build <br />
            Everyday Momentum.
          </h2>

          {/* Subtext opacity 60% */}
          <p className="font-body text-base sm:text-lg text-white/60 max-w-xl mt-6 leading-[1.6]">
            Whether you need custom private-label manufacturing, regional wholesale allotment, 
            or bulk hospital supply, our commercial team is ready.
          </p>
        </div>

        {/* Key Email rendered at 4xl-6xl size in #F16221 */}
        <div className="my-12">
          <span className="font-mono-kicker text-xs uppercase tracking-widest text-white/40 block mb-2">
            PRIMARY DIRECT CONTACT
          </span>
          <a
            href="mailto:supply@finefeel.com"
            className="font-heading font-black text-3xl sm:text-5xl lg:text-6xl text-[#F16221] hover:underline tracking-tight inline-flex items-center gap-3 group"
          >
            <span>supply@finefeel.com</span>
            <ArrowUpRight className="w-8 h-8 sm:w-12 sm:h-12 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </a>
        </div>

        {/* Quick form card */}
        <div className="mt-16 pt-12 border-t border-white/10 max-w-2xl">
          <h3 className="font-heading font-extrabold text-xl text-white mb-2">
            Direct Distributor Dispatch Desk
          </h3>
          <p className="font-body text-xs text-white/60 mb-6">
            Input your organization name and email for priority catalog delivery.
          </p>

          {submitted ? (
            <div className="p-4 rounded-2xl bg-white/10 border border-[#F16221]/50 text-white font-medium text-sm">
              ✓ Priority inquiry logged. Our distribution desk will contact you within 12 hours.
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="flex flex-col sm:flex-row gap-3"
            >
              <input
                required
                type="text"
                placeholder="Company / Entity Name"
                className="flex-1 px-5 py-3.5 rounded-full bg-white/5 border border-white/20 text-white placeholder-white/40 text-sm focus:outline-none focus:border-[#F16221]"
              />
              <input
                required
                type="email"
                placeholder="Business Email"
                className="flex-1 px-5 py-3.5 rounded-full bg-white/5 border border-white/20 text-white placeholder-white/40 text-sm focus:outline-none focus:border-[#F16221]"
              />
              <button
                type="submit"
                className="px-8 py-3.5 rounded-full bg-[#F16221] text-white font-bold text-xs uppercase tracking-wider hover:scale-[1.02] active:scale-100 transition-transform shadow-md"
              >
                Send
              </button>
            </form>
          )}
        </div>

        {/* Footer legal bar */}
        <div className="mt-24 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/40 font-mono-kicker">
          <div>
            © 2026 FINEFEEL SECURE PVT. LTD. ALL RIGHTS RESERVED.
          </div>
          <div className="flex gap-6 uppercase tracking-wider">
            <span className="hover:text-white cursor-pointer">Quality Spec</span>
            <span className="hover:text-white cursor-pointer">Compliance</span>
            <span className="hover:text-white cursor-pointer">Terms</span>
          </div>
        </div>
      </div>
    </section>
  );
};
