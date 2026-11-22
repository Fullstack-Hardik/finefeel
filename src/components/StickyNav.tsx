"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Menu,
  X,
  ArrowUpRight,
  Home,
  Info,
  Package,
  Images,
  HelpCircle,
  BookOpen,
  Star,
  Mail,
} from "lucide-react";
import { FineFeelLogo } from "@/components/ui/finefeel-logo";

export const StickyNav = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  // Exact requested links with corresponding modern lucide icons
  const links = [
    { label: "Home", href: "#hero", icon: Home },
    { label: "About", href: "#about", icon: Info },
    { label: "Products", href: "#products", icon: Package },
    { label: "Gallery", href: "#gallery", icon: Images },
    { label: "FAQs", href: "#faqs", icon: HelpCircle },
    { label: "Blogs", href: "#blogs", icon: BookOpen },
    { label: "Reviews", href: "#reviews", icon: Star },
    { label: "Contact", href: "#contact", icon: Mail },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#fbfcf9]/92 backdrop-blur-[14px] border-b border-[#e2ece6]/80 px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between transition-all duration-300">
      {/* Left: Brand Logo + Symbol + Pulsing Red Dot */}
      <Link href="#hero" className="flex items-center gap-2.5 group shrink-0">
        <FineFeelLogo className="w-7 h-7 sm:w-8 sm:h-8 group-hover:scale-105 transition-transform" />
        <div className="relative flex items-center justify-center">
          <div className="w-2 h-2 rounded-full bg-[#ef4444] animate-pulse-dot" />
        </div>
        <div className="flex items-baseline gap-1">
          <span className="font-extrabold text-base sm:text-lg tracking-tight text-[#162a22] uppercase font-heading">
            FineFeel
          </span>
          <span className="text-[10px] font-bold text-emerald-800 tracking-widest font-mono-kicker">
            SECURE
          </span>
        </div>
      </Link>

      {/* Center: Thin, crisp, balanced navigation links with subtle clean icons */}
      <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1.5">
        {links.map((link) => {
          const Icon = link.icon;
          return (
            <Link
              key={link.label}
              href={link.href}
              className="inline-flex items-center gap-1.5 px-2.5 xl:px-3 py-1.5 rounded-full text-[13px] font-semibold text-[#162a22]/85 hover:text-[#f16221] hover:bg-emerald-50/70 transition-all duration-150 tracking-tight group"
            >
              <Icon className="w-3.5 h-3.5 text-emerald-700/80 group-hover:text-[#f16221] transition-colors" />
              <span>{link.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Right: Thin pill CTA with icon */}
      <div className="hidden sm:flex items-center gap-3 shrink-0">
        <Link
          href="#contact"
          className="inline-flex items-center justify-center gap-1.5 px-4 sm:px-5 py-1.5 sm:py-2 rounded-full bg-[#f16221] text-white text-[12px] sm:text-[13px] font-bold uppercase tracking-wider hover:scale-[1.02] active:scale-100 transition-transform duration-150 shadow-sm"
        >
          <span>Inquire</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Mobile Menu Button */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="lg:hidden p-1.5 text-[#162a22] rounded-lg hover:bg-emerald-50 transition-colors"
        aria-label="Toggle menu"
      >
        {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="absolute top-14 sm:top-16 left-0 right-0 bg-[#fbfcf9]/95 backdrop-blur-xl border-b border-[#e2ece6] px-6 py-5 flex flex-col gap-2.5 shadow-2xl lg:hidden">
          <div className="grid grid-cols-2 gap-2 pb-2">
            {links.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-xl text-[14px] font-semibold text-[#162a22] hover:text-[#f16221] hover:bg-emerald-50/80 transition-colors"
                >
                  <Icon className="w-4 h-4 text-emerald-700" />
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </div>
          <Link
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="w-full text-center py-2.5 rounded-full bg-[#f16221] text-white text-[13px] font-bold uppercase tracking-wider"
          >
            Inquire / Initialize Supply
          </Link>
        </div>
      )}
    </header>
  );
};
