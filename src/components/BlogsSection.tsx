"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Calendar, Clock } from "lucide-react";

export const BlogsSection = () => {
  const posts = [
    {
      title: "The Science of 0.8mm: How Japanese SAP Absorbers Eliminate Wetback",
      category: "Material Science",
      readTime: "4 min read",
      date: "Nov 2026",
      desc: "An engineering breakdown of modern superabsorbent polymers and micro-perforated film dispersion systems.",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Why Touch-Free Manufacturing Is Crucial for Intimate Hygiene Products",
      category: "Manufacturing",
      readTime: "5 min read",
      date: "Nov 2026",
      desc: "How automated Class-100k clean-rooms prevent micro-bacterial contamination before packaging seals.",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Debunking Chlorine Bleaching: The Push for Pure Cotton Top-Sheets",
      category: "Wellness & Health",
      readTime: "3 min read",
      date: "Oct 2026",
      desc: "Understanding elemental chlorine-free (ECF) processing and hypoallergenic care for delicate skin.",
      image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=800&q=80",
    },
  ];

  return (
    <section id="blogs" className="py-24 sm:py-28 relative">
      <div className="max-w-[1248px] mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="font-mono-kicker text-xs uppercase font-bold tracking-[0.12em] text-emerald-800 px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 inline-block mb-3">
              [ RESEARCH &amp; INDUSTRY INSIGHTS ]
            </span>
            <h2 className="font-heading font-extrabold text-3xl sm:text-5xl tracking-[-0.04em] text-[#162a22] uppercase">
              Hygiene Tech Journal
            </h2>
          </div>
          <p className="font-body text-sm sm:text-base text-[#40564d] max-w-md">
            Authoritative articles on dermatological safety, absorbent polymer breakthroughs, and sustainable packaging.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((post, idx) => (
            <article
              key={idx}
              className="rounded-[32px] overflow-hidden border border-emerald-100 bg-[#fbfcf9]/90 backdrop-blur-[12px] shadow-sm hover:border-emerald-300 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col group"
            >
              <div className="h-48 w-full overflow-hidden relative">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-bold text-emerald-800 font-mono-kicker uppercase">
                  {post.category}
                </div>
              </div>

              <div className="p-7 flex flex-col flex-1 justify-between">
                <div>
                  <div className="flex items-center gap-3 text-xs text-[#55695f] font-mono-kicker mb-3">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {post.date}
                    </span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {post.readTime}
                    </span>
                  </div>

                  <h3 className="font-heading font-bold text-lg sm:text-xl text-[#162a22] group-hover:text-emerald-800 transition-colors line-clamp-2">
                    {post.title}
                  </h3>

                  <p className="font-body text-xs sm:text-sm text-[#40564d] mt-2.5 line-clamp-3 leading-relaxed">
                    {post.desc}
                  </p>
                </div>

                <div className="pt-5 mt-5 border-t border-emerald-100 flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#f16221] group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                    Read Article <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
