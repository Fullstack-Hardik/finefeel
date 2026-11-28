import type { Metadata } from "next";
import Link from "next/link";
import { StickyNav } from "@/components/StickyNav";
import { CloudAtlas } from "@/components/CloudAtlas";
import { FAQPageClient } from "@/components/FAQPageClient";
import { DoodleCrewFooter } from "@/components/ui/doodle-crew-footer";
import { faqItems } from "@/data/faqs";
import { ChevronRight, ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about FineFeel Secure sanitary napkins, Japanese SAP gel cores, anion strips, baby diapers, and wholesale distribution.",
  alternates: {
    canonical: "/faq",
  },
  openGraph: {
    title: "Frequently Asked Questions | FineFeel Secure Pvt. Ltd.",
    description:
      "Technical specifications, skin-safety standards, and distributor details for FineFeel Secure hygiene products.",
    url: "/faq",
  },
};

export default function FAQPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <div className="relative flex flex-col min-h-screen text-[#162a22]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <CloudAtlas speed={0.9} interactive={true} />
      <StickyNav />

      <main className="flex-1 relative z-10 pt-20 sm:pt-24 pb-16">
        <nav aria-label="Breadcrumb" className="max-w-[1040px] mx-auto px-4 sm:px-6 pt-4">
          <ol className="inline-flex items-center gap-1.5 text-xs font-mono-kicker text-emerald-800 bg-[#fbfcf9]/85 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-emerald-100">
            <li>
              <Link href="/" className="hover:text-[#f16221] font-bold">
                Home
              </Link>
            </li>
            <li>
              <ChevronRight className="w-3.5 h-3.5" />
            </li>
            <li aria-current="page" className="font-bold text-[#162a22]">
              FAQs
            </li>
          </ol>
        </nav>

        <FAQPageClient />

        {/* CTA Banner */}
        <div className="max-w-[1040px] mx-auto px-4 sm:px-6 mt-6">
          <div className="rounded-[32px] bg-[#fbfcf9]/90 backdrop-blur-md border border-emerald-100 p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-md">
            <div>
              <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[#162a22] uppercase">
                Still have a specific question?
              </h2>
              <p className="font-body text-sm text-[#40564d] mt-1">
                Reach out to our quality assurance or wholesale distribution desk directly.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#f16221] text-white text-sm font-bold uppercase tracking-wider hover:scale-[1.02] transition-transform shrink-0"
            >
              <span>Contact Us</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </main>

      <DoodleCrewFooter
        wordmark="FINEFEEL"
        brand="FineFeel Secure"
        tagline="Comfort you trust. Protection you deserve."
        blurb="Manufacturing premium feminine hygiene and baby-care essentials with automated clean-room precision."
        preset="paper"
        palette={{
          background: "#fbfcf9",
          ink: "#162a22",
          accent: "#f16221",
        }}
      />
    </div>
  );
}
