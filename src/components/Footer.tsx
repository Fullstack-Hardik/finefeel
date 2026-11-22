"use client";

import React from "react";
import Link from "next/link";
import { Sparkles, Heart, Shield, ArrowUpRight } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-white dark:bg-purple-950/80 border-t border-purple-100 dark:border-purple-900/40 pt-16 pb-12 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="#" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-purple-700 via-purple-600 to-pink-500 flex items-center justify-center text-white shadow-sm">
                <Sparkles className="w-4 h-4" />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-lg tracking-tight text-neutral-900 dark:text-neutral-50 leading-tight">
                  FineFeel<span className="text-purple-600">.</span>
                </span>
                <span className="text-[10px] uppercase tracking-widest text-neutral-500 dark:text-neutral-400 font-medium">
                  Secure Pvt. Ltd.
                </span>
              </div>
            </Link>

            <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed max-w-sm">
              FineFeel Secure Pvt. Ltd. is an Indian personal hygiene & baby-care manufacturing company dedicated to premium, dermatologically conscious, and everyday affordable care products.
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-purple-50 dark:bg-purple-900/40 text-[11px] font-semibold text-purple-700 dark:text-purple-300 border border-purple-200/60 dark:border-purple-800/60">
              <Shield className="w-3.5 h-3.5" />
              ISO 9001:2015 & GMP Certified Production
            </div>
          </div>

          {/* Column: Products */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-900 dark:text-neutral-100 mb-4">
              Products
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-neutral-600 dark:text-neutral-300">
              <li>
                <a href="#products" className="hover:text-purple-700 dark:hover:text-purple-300 transition-colors">
                  Sanitary Pads
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-purple-700 dark:hover:text-purple-300 transition-colors">
                  Ultra-Thin Napkins
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-purple-700 dark:hover:text-purple-300 transition-colors">
                  Anion Chip Series
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-purple-700 dark:hover:text-purple-300 transition-colors">
                  Baby Diaper Pants
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-purple-700 dark:hover:text-purple-300 transition-colors">
                  Baby Care Wipes
                </a>
              </li>
            </ul>
          </div>

          {/* Column: Company */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-900 dark:text-neutral-100 mb-4">
              Company
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-neutral-600 dark:text-neutral-300">
              <li>
                <a href="#about" className="hover:text-purple-700 dark:hover:text-purple-300 transition-colors">
                  About FineFeel
                </a>
              </li>
              <li>
                <a href="#quality" className="hover:text-purple-700 dark:hover:text-purple-300 transition-colors">
                  Quality & Safety
                </a>
              </li>
              <li>
                <a href="#process" className="hover:text-purple-700 dark:hover:text-purple-300 transition-colors">
                  How We Work
                </a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-purple-700 dark:hover:text-purple-300 transition-colors">
                  Why Choose Us
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-purple-700 dark:hover:text-purple-300 transition-colors">
                  Distributor Network
                </a>
              </li>
            </ul>
          </div>

          {/* Column: Contact & Legal */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-900 dark:text-neutral-100 mb-4">
              Contact & Inquiry
            </h4>
            <div className="space-y-2.5 text-xs text-neutral-600 dark:text-neutral-300">
              <p>FineFeel Secure Pvt. Ltd.</p>
              <p>Corporate Office: [Editable Placeholder, India]</p>
              <p>Email: info@finefeel.com</p>
              <p>Tel: +91 (Sales & Distribution Desk)</p>
              <div className="pt-2 flex items-center gap-3">
                <span className="text-[11px] text-purple-600 font-semibold cursor-pointer hover:underline">
                  LinkedIn
                </span>
                <span className="text-[11px] text-purple-600 font-semibold cursor-pointer hover:underline">
                  Twitter
                </span>
                <span className="text-[11px] text-purple-600 font-semibold cursor-pointer hover:underline">
                  Facebook
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-purple-100 dark:border-purple-900/40 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <div>
            © 2026 FineFeel Secure Pvt. Ltd. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <span className="hover:underline cursor-pointer">Privacy Policy</span>
            <span className="hover:underline cursor-pointer">Terms & Conditions</span>
            <span className="hover:underline cursor-pointer">Distributor Policy</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
