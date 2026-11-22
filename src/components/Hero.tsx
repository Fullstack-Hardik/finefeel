"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Sparkles, HeartHandshake, CheckCircle2 } from "lucide-react";

export const Hero = () => {
  const transition = { duration: 0.8, ease: "easeOut" as const };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section className="relative pt-32 pb-16 sm:pt-40 sm:pb-24 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-purple-200/40 via-purple-300/30 to-pink-200/30 dark:from-purple-900/20 dark:via-purple-800/15 dark:to-pink-900/10 blur-[100px] pointer-events-none rounded-full -z-10" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-100/80 dark:bg-purple-900/40 border border-purple-200 dark:border-purple-800 text-purple-800 dark:text-purple-300 text-xs sm:text-sm font-medium mb-6 backdrop-blur-sm"
          >
            <span className="flex h-2 w-2 rounded-full bg-purple-600 animate-pulse" />
            <span className="font-semibold">ISO 9001:2015 Standards</span>
            <span className="text-purple-400">•</span>
            <span>Premium Personal Hygiene & Care</span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial="hidden"
            animate="visible"
            transition={{ staggerChildren: 0.15 }}
            className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-neutral-900 dark:text-neutral-50 leading-[1.08] mb-6"
          >
            <motion.span className="block" variants={itemVariants} transition={transition}>
              Comfort You Trust.
            </motion.span>
            <motion.span className="block" variants={itemVariants} transition={transition}>
              Protection You{" "}
              <span className="italic font-serif bg-gradient-to-r from-purple-700 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                Deserve.
              </span>
            </motion.span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="text-base sm:text-xl text-neutral-600 dark:text-neutral-300 mb-9 leading-relaxed max-w-2xl"
          >
            Discover thoughtfully engineered feminine hygiene and baby-care essentials that bring 
            uncompromising comfort, leak-proof confidence, and gentle care to everyday life.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45, ease: "easeOut" }}
            className="flex flex-col sm:flex-row items-center gap-3.5 w-full sm:w-auto"
          >
            <Link
              href="#products"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-white bg-purple-700 hover:bg-purple-800 shadow-lg shadow-purple-600/25 hover:shadow-purple-600/35 hover:-translate-y-0.5 active:translate-y-0 transition-all text-sm sm:text-base group"
            >
              <span>Explore Our Products</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="#about"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-neutral-800 dark:text-neutral-200 bg-white dark:bg-purple-950/60 border border-purple-200/80 dark:border-purple-800/80 hover:bg-purple-50/50 dark:hover:bg-purple-900/30 transition-all text-sm sm:text-base"
            >
              <span>Discover Our Story</span>
            </Link>
          </motion.div>

          {/* Quick trust metrics below CTA */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="grid grid-cols-3 gap-4 sm:gap-8 mt-12 pt-8 border-t border-purple-100 dark:border-purple-900/40 text-center w-full max-w-xl"
          >
            <div>
              <div className="font-bold text-lg sm:text-xl text-neutral-900 dark:text-neutral-100">0% Harmful</div>
              <div className="text-xs text-neutral-500 dark:text-neutral-400">Chemicals & Dioxins</div>
            </div>
            <div>
              <div className="font-bold text-lg sm:text-xl text-neutral-900 dark:text-neutral-100">Ultra-Absorb</div>
              <div className="text-xs text-neutral-500 dark:text-neutral-400">Multi-Layer Gel Lock</div>
            </div>
            <div>
              <div className="font-bold text-lg sm:text-xl text-neutral-900 dark:text-neutral-100">100% Breathable</div>
              <div className="text-xs text-neutral-500 dark:text-neutral-400">Cotton Soft Feel</div>
            </div>
          </motion.div>
        </div>

        {/* Hero Visual Mockup matching reference layout */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: "easeOut" }}
          className="mt-14 sm:mt-16 relative"
        >
          <div className="relative mx-auto max-w-5xl rounded-3xl p-3 sm:p-5 bg-gradient-to-b from-purple-200/50 via-purple-100/30 to-white/80 dark:from-purple-900/40 dark:via-purple-950/20 dark:to-purple-950/60 border border-purple-200/70 dark:border-purple-800/60 shadow-2xl shadow-purple-900/10">
            {/* Studio Product Display Canvas */}
            <div className="relative rounded-2xl bg-gradient-to-br from-white via-purple-50/40 to-pink-50/30 dark:from-purple-950 dark:via-purple-900/40 dark:to-neutral-950 border border-purple-100 dark:border-purple-900/50 p-6 sm:p-10 overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                {/* Left side visual summary */}
                <div className="md:col-span-5 space-y-5 text-left">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-100 text-purple-700 text-xs font-semibold">
                    <Sparkles className="w-3.5 h-3.5" />
                    FineFeel Flagship Series
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-neutral-100 leading-tight">
                    Engineered For Modern Comfort & Sensitive Skin
                  </h3>
                  <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                    Designed with Japanese SAP super-absorbent core technology, feather-soft organic cotton top-sheets, and 360-degree leakage-lock barriers.
                  </p>
                  
                  <div className="space-y-2.5 pt-2">
                    {[
                      "Anion Chip Anti-bacterial Protection",
                      "Breathable Micro-perforated Back-sheet",
                      "Hypoallergenic & Dermatologically Tested",
                      "Feather-Light Ultra-Thin Profile",
                    ].map((item, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs sm:text-sm text-neutral-700 dark:text-neutral-200">
                        <CheckCircle2 className="w-4 h-4 text-purple-600 flex-shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right side studio composition mockups */}
                <div className="md:col-span-7 grid grid-cols-2 gap-4">
                  {/* Card 1: Sanitary Pad */}
                  <div className="group relative rounded-2xl bg-white dark:bg-purple-900/30 p-5 border border-purple-100 dark:border-purple-800/60 shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                    <div className="w-full aspect-square rounded-xl bg-gradient-to-br from-purple-100/70 via-purple-50 to-pink-50 flex flex-col items-center justify-center p-4 relative overflow-hidden border border-purple-100">
                      {/* Product Representation Graphic */}
                      <div className="w-20 h-32 rounded-full bg-gradient-to-b from-white via-purple-50 to-purple-100 border-2 border-purple-200 shadow-inner flex flex-col items-center justify-between py-3 relative">
                        <div className="w-12 h-2 rounded-full bg-purple-300/60" />
                        <div className="w-14 h-12 rounded-xl bg-purple-500/10 border border-purple-300/40 flex items-center justify-center text-[9px] font-bold text-purple-700 tracking-wider">
                          SAP LOCK
                        </div>
                        <div className="w-12 h-2 rounded-full bg-purple-300/60" />
                        {/* Wings */}
                        <div className="absolute top-1/2 -left-2.5 -translate-y-1/2 w-3 h-10 rounded-l-full bg-purple-100 border-l border-y border-purple-200" />
                        <div className="absolute top-1/2 -right-2.5 -translate-y-1/2 w-3 h-10 rounded-r-full bg-purple-100 border-r border-y border-purple-200" />
                      </div>
                      <span className="absolute bottom-2 text-[10px] font-bold text-purple-600 uppercase tracking-wider">FineFeel Ultra-Thin</span>
                    </div>
                    <div className="mt-3">
                      <h4 className="font-semibold text-sm text-neutral-900 dark:text-neutral-100">Sanitary Napkins</h4>
                      <p className="text-xs text-neutral-500">280mm / 320mm XL Wings</p>
                    </div>
                  </div>

                  {/* Card 2: Baby Diaper */}
                  <div className="group relative rounded-2xl bg-white dark:bg-purple-900/30 p-5 border border-purple-100 dark:border-purple-800/60 shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                    <div className="w-full aspect-square rounded-xl bg-gradient-to-br from-pink-100/60 via-purple-50 to-purple-100/70 flex flex-col items-center justify-center p-4 relative overflow-hidden border border-purple-100">
                      {/* Diaper Representation Graphic */}
                      <div className="w-28 h-28 rounded-2xl bg-gradient-to-b from-white via-pink-50/50 to-purple-100 border-2 border-pink-200/80 shadow-inner flex flex-col items-center justify-between p-3 relative">
                        <div className="w-full flex justify-between px-1">
                          <span className="text-[8px] font-bold text-pink-600 bg-pink-100 px-1.5 py-0.5 rounded">FineFeel</span>
                          <span className="text-[8px] font-bold text-purple-600">Wetness Indicator</span>
                        </div>
                        <div className="w-1.5 h-12 bg-amber-400 rounded-full animate-pulse" />
                        <div className="text-[9px] font-semibold text-neutral-600">Feather-Touch Diaper Pants</div>
                      </div>
                      <span className="absolute bottom-2 text-[10px] font-bold text-pink-600 uppercase tracking-wider">FineFeel Baby Care</span>
                    </div>
                    <div className="mt-3">
                      <h4 className="font-semibold text-sm text-neutral-900 dark:text-neutral-100">Premium Baby Diapers</h4>
                      <p className="text-xs text-neutral-500">12hr Anti-Leak Elastic Waist</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
