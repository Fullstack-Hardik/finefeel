"use client";

import React from "react";
import { Star, Quote, CheckCircle2, ThumbsUp } from "lucide-react";

export const ReviewsSection = () => {
  const reviews = [
    {
      quote:
        "Switching to FineFeel Ultra-Thin napkins was the best decision for my active workdays. They are truly feather-light, completely leak-proof, and gentle on sensitive skin. Zero irritation even through 12-hour hospital shifts.",
      name: "Dr. Ananya Sharma",
      role: "Verified Healthcare Professional",
      location: "Bengaluru, India",
      rating: 5,
      product: "FineFeel Ultra-Thin Anion Pads (280mm XL)",
      bgImage: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=700&q=80",
    },
    {
      quote:
        "As parents of a 7-month-old, finding diapers that prevent rashes and hold up overnight without sagging was hard until we tried FineFeel Baby Pants. The bubble waistband leaves zero red marks.",
      name: "Pooja & Rohan Verma",
      role: "Verified Parents",
      location: "Mumbai, India",
      rating: 5,
      product: "FineFeel Feather-Touch Diapers",
      bgImage: "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?auto=format&fit=crop&w=700&q=80",
    },
    {
      quote:
        "We distribute FineFeel across our 45-store regional pharmacy network. Consumer retention is over 88% month-on-month. The packaging finish, competitive margins, and zero-defect consistency make it a premier FMCG brand.",
      name: "Vikram Singhania",
      role: "Managing Director, Apex Pharma Distribution",
      location: "Delhi NCR",
      rating: 5,
      product: "Retail & Distribution Partner",
      bgImage: "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=700&q=80",
    },
  ];

  return (
    <section id="reviews" className="py-24 sm:py-32 relative overflow-hidden">
      <div className="max-w-[1248px] mx-auto px-4 sm:px-6 relative">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono-kicker text-xs uppercase font-bold tracking-[0.14em] text-emerald-800 px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-200/80 inline-flex items-center gap-2 mb-3">
            <ThumbsUp className="w-3.5 h-3.5 text-emerald-600" />
            [ VERIFIED REVIEWS &amp; CONSUMER ENDORSEMENTS ]
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-5xl tracking-[-0.04em] text-[#162a22] uppercase">
            Trusted By Families &amp; Retailers
          </h2>
          <p className="font-body text-sm sm:text-base text-[#40564d] mt-3">
            Real feedback from thousands of women, parents, and healthcare distributors across India.
          </p>
        </div>

        {/* 3 Review Cards with transparent image fade backdrop & ambient glow */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {reviews.map((r, idx) => (
            <div
              key={idx}
              className="group relative rounded-[36px] overflow-hidden border border-emerald-100 bg-[#fbfcf9]/90 backdrop-blur-[16px] shadow-md hover:border-emerald-300 hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between p-8"
            >
              {/* Background Ambient Subtle Fade Image */}
              <div className="absolute inset-0 z-0 opacity-15 group-hover:opacity-25 transition-opacity duration-500 pointer-events-none overflow-hidden">
                <img
                  src={r.bgImage}
                  alt={r.name}
                  className="w-full h-full object-cover object-center filter grayscale group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#fbfcf9] via-[#fbfcf9]/90 to-transparent" />
              </div>

              {/* Card Content (Relative z-10) */}
              <div className="relative z-10">
                {/* Star Rating with subtle warm glow */}
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(r.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#f16221] text-[#f16221]" />
                  ))}
                  <span className="ml-2 font-mono-kicker text-xs font-bold text-emerald-800">5.0 / 5.0</span>
                </div>

                <Quote className="w-8 h-8 text-emerald-300 mb-3 opacity-80" />

                <p className="font-body text-sm sm:text-[15px] text-[#2c4036] leading-relaxed italic">
                  &ldquo;{r.quote}&rdquo;
                </p>
              </div>

              {/* User Bio Footer */}
              <div className="relative z-10 mt-8 pt-6 border-t border-emerald-100/90">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-heading font-black text-base text-[#162a22]">{r.name}</h4>
                    <p className="text-xs text-emerald-700 font-mono-kicker mt-0.5 font-bold">
                      {r.role} • {r.location}
                    </p>
                  </div>
                </div>

                <div className="mt-3.5 inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-900 bg-emerald-50/90 px-3 py-1 rounded-full border border-emerald-200">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  {r.product}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
