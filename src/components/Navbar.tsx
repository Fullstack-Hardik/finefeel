"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight, ShieldCheck, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "#" },
    { label: "About Us", href: "#about" },
    { label: "Products", href: "#products" },
    { label: "Quality & Safety", href: "#quality" },
    { label: "Why FineFeel", href: "#why-us" },
    { label: "Process", href: "#process" },
    { label: "FAQ", href: "#faq" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-4 sm:px-8 py-3 sm:py-4">
      <div
        className={`max-w-6xl mx-auto rounded-2xl px-5 sm:px-6 py-3 transition-all duration-300 flex items-center justify-between ${
          isScrolled
            ? "bg-white/85 dark:bg-purple-950/85 backdrop-blur-md shadow-lg shadow-purple-950/5 border border-purple-100 dark:border-purple-900/50"
            : "bg-white/60 dark:bg-purple-950/40 backdrop-blur-sm border border-purple-100/50 dark:border-purple-900/20"
        }`}
      >
        {/* Brand Logo */}
        <Link href="#" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-purple-700 via-purple-600 to-pink-500 flex items-center justify-center text-white shadow-md shadow-purple-600/20 group-hover:scale-105 transition-transform duration-300">
            <Sparkles className="w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-lg tracking-tight text-neutral-900 dark:text-neutral-50 leading-tight">
              FineFeel<span className="text-purple-600 dark:text-purple-400">.</span>
            </span>
            <span className="text-[10px] uppercase tracking-widest text-neutral-500 dark:text-neutral-400 font-medium">
              Secure Pvt. Ltd.
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1.5 lg:gap-2">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="px-3 py-1.5 text-xs lg:text-sm font-medium text-neutral-600 hover:text-purple-700 dark:text-neutral-300 dark:hover:text-purple-300 rounded-lg hover:bg-purple-50/80 dark:hover:bg-purple-900/30 transition-all duration-200"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right CTA Actions */}
        <div className="hidden sm:flex items-center gap-3">
          <Link
            href="#contact"
            className="text-xs lg:text-sm font-medium text-neutral-700 dark:text-neutral-200 hover:text-purple-700 dark:hover:text-purple-300 transition-colors"
          >
            Distributor Inquiry
          </Link>
          <Link
            href="#products"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs lg:text-sm font-semibold text-white bg-gradient-to-r from-purple-700 to-purple-600 hover:from-purple-800 hover:to-purple-700 rounded-xl shadow-md shadow-purple-600/20 hover:shadow-purple-600/30 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
          >
            <span>Explore Products</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl text-neutral-700 dark:text-neutral-200 hover:bg-purple-100/60 dark:hover:bg-purple-900/40 transition-colors"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden mt-2 max-w-6xl mx-auto bg-white/95 dark:bg-purple-950/95 backdrop-blur-xl rounded-2xl p-5 border border-purple-100 dark:border-purple-900/50 shadow-xl"
          >
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-2.5 text-sm font-medium text-neutral-700 hover:text-purple-700 dark:text-neutral-200 dark:hover:text-purple-300 rounded-xl hover:bg-purple-50 dark:hover:bg-purple-900/30 transition-all"
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-3 mt-2 border-t border-purple-100 dark:border-purple-900/40 flex flex-col gap-2.5">
                <Link
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center py-2.5 text-sm font-semibold text-neutral-800 dark:text-neutral-200 bg-purple-50 dark:bg-purple-900/40 rounded-xl"
                >
                  Distributor Inquiry
                </Link>
                <Link
                  href="#products"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center py-2.5 text-sm font-semibold text-white bg-purple-700 rounded-xl shadow-md"
                >
                  Explore Products
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
