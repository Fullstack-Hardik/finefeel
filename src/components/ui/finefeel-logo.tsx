import React from "react";

export const FineFeelLogo = ({ className = "w-8 h-8", light = false }: { className?: string; light?: boolean }) => {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient id="finefeelGrad" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop stopColor="#059669" />
          <stop offset="0.5" stopColor="#0284c7" />
          <stop offset="1" stopColor="#f16221" />
        </linearGradient>
        <linearGradient id="leafGrad" x1="12" y1="12" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop stopColor="#10b981" />
          <stop offset="1" stopColor="#059669" />
        </linearGradient>
      </defs>

      {/* Gentle Protection Shield Outline */}
      <path
        d="M24 4C14 4 6 7.5 6 15C6 28 17 40 24 44C31 40 42 28 42 15C42 7.5 34 4 24 4Z"
        fill={light ? "rgba(255,255,255,0.15)" : "#eaf5ef"}
        stroke="url(#finefeelGrad)"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />

      {/* Organic Protection Leaf / Feather motif */}
      <path
        d="M24 12C20 18 16 23 16 29C16 33.4 19.6 37 24 37C28.4 37 32 33.4 32 29C32 23 28 18 24 12Z"
        fill="url(#leafGrad)"
        opacity="0.85"
      />

      {/* Central Freshness Droplet & Care Arc */}
      <path
        d="M24 18C23 21 21 23 21 26C21 27.7 22.3 29 24 29C25.7 29 27 27.7 27 26C27 23 25 21 24 18Z"
        fill="#ffffff"
      />

      {/* Dynamic Swirl Wing / Anion Spark */}
      <circle cx="34" cy="14" r="3" fill="#f16221" />
      <circle cx="14" cy="14" r="2" fill="#0284c7" />
    </svg>
  );
};
