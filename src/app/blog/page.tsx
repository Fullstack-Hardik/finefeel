import type { Metadata } from "next";
import Link from "next/link";
import { StickyNav } from "@/components/StickyNav";
import { CloudAtlas } from "@/components/CloudAtlas";
import { DoodleCrewFooter } from "@/components/ui/doodle-crew-footer";
import { blogArticles } from "@/data/blogs";
import { ChevronRight, BookOpen, Calendar, Clock, ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Hygiene & Wellness Blog",
  description:
    "Read research-backed articles from FineFeel Secure on Japanese SAP gel technology, touch-free clean-room manufacturing, and chlorine-free sensitive skin care.",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "Hygiene & Wellness Blog | FineFeel Secure Pvt. Ltd.",
    description:
      "Practical guides on feminine hygiene material science, clean-room manufacturing, and dermatological comfort.",
    url: "/blog",
    images: [{ url: "/products/finefeel-pink-cotton.webp" }],
  },
};

export default function BlogIndexPage() {
  return (
    <div className="relative flex flex-col min-h-screen text-[#162a22]">
      <CloudAtlas speed={0.9} interactive={true} />
      <StickyNav />

      <main className="flex-1 relative z-10 pt-20 sm:pt-24 pb-20">
        <nav aria-label="Breadcrumb" className="max-w-[1248px] mx-auto px-4 sm:px-6 pt-4">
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
              Blog
            </li>
          </ol>
        </nav>

        <section className="py-12 sm:py-16">
          <div className="max-w-[1248px] mx-auto px-4 sm:px-6">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <span className="font-mono-kicker text-xs uppercase font-bold tracking-[0.14em] text-emerald-800 px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 inline-flex items-center gap-2 mb-3">
                <BookOpen className="w-3.5 h-3.5 text-emerald-600" />
                [ HYGIENE SCIENCE &amp; MANUFACTURING JOURNAL ]
              </span>
              <h1 className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-6xl tracking-[-0.04em] text-[#162a22] uppercase">
                FineFeel Knowledge Hub
              </h1>
              <p className="font-body text-sm sm:text-base text-[#40564d] mt-3">
                In-depth guides on absorbent polymer engineering, sterile clean-room production, and skin-safe feminine hygiene.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {blogArticles.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="rounded-[32px] overflow-hidden border border-emerald-100 bg-[#fbfcf9]/90 backdrop-blur-[12px] shadow-sm hover:border-emerald-300 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col group"
                >
                  <div className="h-52 w-full overflow-hidden relative bg-emerald-50/40">
                    <img
                      src={post.image}
                      alt={post.imageAlt}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-bold text-emerald-800 font-mono-kicker uppercase">
                      {post.category}
                    </div>
                  </div>

                  <div className="p-7 flex flex-col flex-1 justify-between">
                    <div>
                      <div className="flex items-center gap-3 text-xs text-[#55695f] font-mono-kicker mb-3">
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" />
                          {post.publishedAt}
                        </span>
                        <span>•</span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          {post.readTime}
                        </span>
                      </div>

                      <h2 className="font-heading font-bold text-lg sm:text-xl text-[#162a22] group-hover:text-emerald-800 transition-colors">
                        {post.title}
                      </h2>

                      <p className="font-body text-xs sm:text-sm text-[#40564d] mt-2.5 line-clamp-3 leading-relaxed">
                        {post.excerpt}
                      </p>
                    </div>

                    <div className="pt-5 mt-5 border-t border-emerald-100 flex items-center justify-between">
                      <span className="text-xs font-bold text-[#162a22]">{post.author.name}</span>
                      <span className="text-xs font-bold uppercase tracking-wider text-[#f16221] group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                        Read Article <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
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
