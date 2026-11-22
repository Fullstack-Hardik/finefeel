"use client";

import React, { useState } from "react";
import { ArrowRight, Sparkles, Send, ShieldCheck, Mail, MapPin, Phone } from "lucide-react";

export const FinalCTA = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 sm:py-28 relative overflow-hidden">
      {/* Background radial gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-50/50 to-purple-100/40 dark:from-transparent dark:via-purple-950/20 dark:to-purple-950/40 -z-10" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="rounded-3xl bg-gradient-to-br from-purple-800 via-purple-900 to-indigo-950 text-white p-8 sm:p-14 lg:p-16 relative overflow-hidden shadow-2xl">
          {/* Subtle ambient lighting inside banner */}
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
            {/* Left Column Copy */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-purple-200 text-xs font-semibold backdrop-blur-md">
                <Sparkles className="w-3.5 h-3.5 text-pink-300" />
                FineFeel Secure Pvt. Ltd.
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-white">
                Choose Comfort. <br />
                Choose Confidence. <br />
                <span className="italic font-serif text-pink-300">Choose FineFeel.</span>
              </h2>

              <p className="text-purple-200 text-sm sm:text-base leading-relaxed max-w-lg">
                Discover everyday hygiene and baby-care essentials designed around uncompromising comfort, skin protection, and trusted manufacturing standards.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="flex items-center gap-3 text-xs sm:text-sm text-purple-200">
                  <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-pink-300 flex-shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] text-purple-300 uppercase tracking-wider">Business Email</div>
                    <div className="font-semibold text-white">info@finefeel.com</div>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-xs sm:text-sm text-purple-200">
                  <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-pink-300 flex-shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] text-purple-300 uppercase tracking-wider">Distributor Helpline</div>
                    <div className="font-semibold text-white">+91 (Inquiry Desk)</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column Inquiry Form */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 p-6 sm:p-8 shadow-xl">
                <h3 className="text-lg font-bold text-white mb-1">Send An Inquiry</h3>
                <p className="text-xs text-purple-200 mb-6">
                  For distributor partnerships, bulk stock, or consumer inquiries.
                </p>

                {submitted ? (
                  <div className="py-8 text-center space-y-3">
                    <div className="w-12 h-12 rounded-full bg-pink-500/20 text-pink-300 flex items-center justify-center mx-auto">
                      <ShieldCheck className="w-6 h-6" />
                    </div>
                    <h4 className="text-base font-bold text-white">Inquiry Received</h4>
                    <p className="text-xs text-purple-200">
                      Thank you for contacting FineFeel Secure Pvt. Ltd. Our team will get back to you shortly.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="block text-[11px] font-semibold text-purple-200 uppercase tracking-wider mb-1">
                        Your Name / Organization
                      </label>
                      <input
                        required
                        type="text"
                        placeholder="e.g. Rahul Sharma / Retail Meds"
                        className="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white placeholder-purple-300 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-pink-400"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-purple-200 uppercase tracking-wider mb-1">
                        Email Address
                      </label>
                      <input
                        required
                        type="email"
                        placeholder="name@company.com"
                        className="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white placeholder-purple-300 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-pink-400"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-purple-200 uppercase tracking-wider mb-1">
                        Category of Interest
                      </label>
                      <select className="w-full px-4 py-2.5 rounded-xl bg-purple-900 border border-white/20 text-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-pink-400">
                        <option value="sanitary-pads">Sanitary Pads & Napkins</option>
                        <option value="ultra-thin">Ultra-Thin Series</option>
                        <option value="baby-diapers">Baby Diaper Pants</option>
                        <option value="distributorship">Distributor Partnership</option>
                        <option value="other">General Inquiry</option>
                      </select>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-pink-500/25 transition-all mt-2"
                    >
                      <span>Submit Inquiry</span>
                      <Send className="w-4 h-4" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
