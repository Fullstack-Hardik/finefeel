"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";

export const Testimonials = () => {
  const testimonials = [
    {
      quote:
        "Switching to FineFeel Ultra-Thin napkins was the best decision for my active workdays. They are truly feather-light, completely leak-proof, and gentle on sensitive skin. Zero irritation even after long 10-hour shifts.",
      name: "Placeholder: Verified Consumer",
      role: "Bengaluru, India",
      rating: 5,
      product: "FineFeel Ultra-Thin Pads",
    },
    {
      quote:
        "As parents of a 6-month-old, finding diapers that prevent rashes and hold up overnight was exhausting until we tried FineFeel Baby Pants. The bubble waistband leaves no marks and the wetness indicator makes life so easy.",
      name: "Placeholder: Young Parents",
      role: "Mumbai, India",
      rating: 5,
      product: "FineFeel Feather-Touch Diapers",
    },
    {
      quote:
        "We stock FineFeel products across our regional pharmacy chain. The packaging finish, consistent quality, and responsive manufacturer support make FineFeel one of our fastest-moving personal hygiene brands.",
      name: "Placeholder: Regional Retail Partner",
      role: "Healthcare & Pharmacy Distribution",
      rating: 5,
      product: "Retail Distribution Partner",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const prev = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const next = () => {
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="py-20 sm:py-28 bg-purple-50/50 dark:bg-purple-950/20 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-purple-100 dark:bg-purple-900/40 text-purple-800 dark:text-purple-300 border border-purple-200">
            Consumer & Partner Voices
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-neutral-900 dark:text-neutral-50 tracking-tight mt-3">
            Trusted In Everyday{" "}
            <span className="italic font-serif bg-gradient-to-r from-purple-700 to-pink-600 bg-clip-text text-transparent">
              Moments.
            </span>
          </h2>
          <p className="mt-3 text-sm text-neutral-500">
            *Placeholder feedback displayed while collecting real verified customer surveys and testimonials.
          </p>
        </div>

        {/* Testimonial Card */}
        <div className="max-w-3xl mx-auto">
          <div className="relative rounded-3xl bg-white dark:bg-purple-950/60 p-8 sm:p-12 border border-purple-100 dark:border-purple-800/60 shadow-lg">
            <Quote className="w-12 h-12 text-purple-200 dark:text-purple-900/50 absolute top-6 right-8 pointer-events-none" />

            <div className="flex items-center gap-1 mb-6 text-amber-400">
              {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-current" />
              ))}
            </div>

            <p className="text-base sm:text-xl text-neutral-800 dark:text-neutral-100 leading-relaxed italic mb-8 font-serif">
              "{testimonials[currentIndex].quote}"
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-purple-100 dark:border-purple-800/40">
              <div>
                <h4 className="font-bold text-neutral-900 dark:text-neutral-100 text-base">
                  {testimonials[currentIndex].name}
                </h4>
                <p className="text-xs text-neutral-500 dark:text-neutral-400">
                  {testimonials[currentIndex].role} •{" "}
                  <span className="text-purple-600 dark:text-purple-400 font-medium">
                    {testimonials[currentIndex].product}
                  </span>
                </p>
              </div>

              {/* Slider Controls */}
              <div className="flex items-center gap-2">
                <button
                  onClick={prev}
                  className="w-10 h-10 rounded-full border border-purple-200 dark:border-purple-800 flex items-center justify-center text-neutral-700 dark:text-neutral-200 hover:bg-purple-50 dark:hover:bg-purple-900/40 transition-colors"
                  aria-label="Previous Testimonial"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={next}
                  className="w-10 h-10 rounded-full bg-purple-700 text-white flex items-center justify-center hover:bg-purple-800 transition-colors shadow-sm"
                  aria-label="Next Testimonial"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
