"use client";

import { RevealText } from "@/components/ui/reveal-text";

export default function DemoPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#162a22]">
      <RevealText
        text="FINEFEEL"
        textColor="text-white"
        overlayColor="text-[#f16221]"
        fontSize="text-[60px] sm:text-[100px] lg:text-[140px]"
        letterDelay={0.08}
        overlayDelay={0.05}
        overlayDuration={0.4}
        springDuration={600}
      />
      <p className="mt-8 text-emerald-200/80 font-mono text-sm">Hover over the letters to inspect texture reveal</p>
    </div>
  );
}
