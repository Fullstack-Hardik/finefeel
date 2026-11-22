"use client";

import React from "react";
import { PackageCheck, Shield, Users, Layers, Award, Sparkles } from "lucide-react";

export const CompanyStats = () => {
  const stats = [
    {
      value: "5+",
      label: "Specialized Categories",
      sub: "Sanitary Pads, Ultra-Thins, Baby Diapers & Wipes",
      icon: PackageCheck,
    },
    {
      value: "100%",
      label: "Hygienic Sterilization",
      sub: "Touch-free automated high-speed conversion",
      icon: Shield,
    },
    {
      value: "12hr+",
      label: "Active Leak-Proof Lock",
      sub: "Continuous daytime & overnight comfort",
      icon: Sparkles,
    },
    {
      value: "ISO",
      label: "Quality Compliance",
      sub: "Strict GMP adherence & certified sourcing",
      icon: Award,
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-gradient-to-b from-purple-900 via-purple-950 to-neutral-950 text-white relative overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-purple-700/20 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs uppercase font-bold tracking-widest text-purple-300">
            Manufacturing & Standards
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight mt-2 text-white">
            Built On Trust, Certified Precision & Pure Care
          </h2>
          <p className="mt-3 text-sm text-purple-200">
            Every batch produced at FineFeel Secure Pvt. Ltd. undergoes multi-tier physical and microbial testing before dispatch.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div
                key={idx}
                className="group relative rounded-3xl bg-white/5 border border-white/10 p-7 hover:bg-white/10 hover:border-purple-400/40 transition-all duration-300 backdrop-blur-md"
              >
                <div className="w-10 h-10 rounded-xl bg-purple-600/30 border border-purple-400/30 flex items-center justify-center text-purple-300 mb-4 group-hover:scale-110 transition-transform">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="text-3xl sm:text-4xl font-black text-white tracking-tight mb-1">
                  {stat.value}
                </div>
                <div className="font-semibold text-sm text-purple-200 mb-1">
                  {stat.label}
                </div>
                <div className="text-xs text-purple-300/70">
                  {stat.sub}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
