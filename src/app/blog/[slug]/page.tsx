import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { StickyNav } from "@/components/StickyNav";
import { CloudAtlas } from "@/components/CloudAtlas";
import { DoodleCrewFooter } from "@/components/ui/doodle-crew-footer";
import { blogArticles } from "@/data/blogs";
import { ChevronRight, Calendar, Clock, User, ArrowLeft, ArrowUpRight } from "lucide-react";

export async function generateStaticParams() {
  return blogArticles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = blogArticles.find((a) => a.slug === slug);
  if (!article) {
    return { title: "Article Not Found" };
  }

  return {
    title: article.metaTitle,
    description: article.metaDescription,
    alternates: {
      canonical: `/blog/${article.slug}`,
    },
    openGraph: {
      type: "article",
      title: article.metaTitle,
      description: article.metaDescription,
      url: `/blog/${article.slug}`,
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      authors: [article.author.name],
      images: [{ url: article.image, alt: article.imageAlt }],
    },
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = blogArticles.find((a) => a.slug === slug);
  if (!article) notFound();

  const related = blogArticles.filter((a) => a.slug !== article.slug);

  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.metaDescription,
    image: article.image,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    author: {
      "@type": "Person",
      name: article.author.name,
    },
    publisher: {
      "@type": "Organization",
      name: "FineFeel Secure Pvt. Ltd.",
    },
  };

  return (
    <div className="relative flex flex-col min-h-screen text-[#162a22]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
      />
      <CloudAtlas speed={0.9} interactive={true} />
      <StickyNav />

      <main className="flex-1 relative z-10 pt-20 sm:pt-24 pb-20">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="max-w-4xl mx-auto px-4 sm:px-6 pt-4">
          <ol className="inline-flex flex-wrap items-center gap-1.5 text-xs font-mono-kicker text-emerald-800 bg-[#fbfcf9]/85 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-emerald-100">
            <li>
              <Link href="/" className="hover:text-[#f16221] font-bold">
                Home
              </Link>
            </li>
            <li>
              <ChevronRight className="w-3.5 h-3.5" />
            </li>
            <li>
              <Link href="/blog" className="hover:text-[#f16221] font-bold">
                Blog
              </Link>
            </li>
            <li>
              <ChevronRight className="w-3.5 h-3.5" />
            </li>
            <li aria-current="page" className="font-bold text-[#162a22] truncate max-w-[200px] sm:max-w-none">
              {article.category}
            </li>
          </ol>
        </nav>

        <article className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
          <div className="rounded-[36px] bg-[#fbfcf9]/92 backdrop-blur-[16px] border border-emerald-100 shadow-xl p-6 sm:p-12">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-xs font-mono-kicker font-bold uppercase tracking-wider text-emerald-800 hover:text-[#f16221] mb-6"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to All Articles
            </Link>

            <div className="flex flex-wrap items-center gap-3 text-xs text-[#40564d] font-mono-kicker mb-4">
              <span className="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 font-bold uppercase">
                {article.category}
              </span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" /> Published {article.publishedAt}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" /> {article.readTime}
              </span>
            </div>

            <h1 className="font-heading font-extrabold text-2xl sm:text-4xl lg:text-5xl tracking-[-0.03em] text-[#162a22] leading-tight">
              {article.title}
            </h1>

            <div className="flex items-center gap-3 mt-5 pb-6 border-b border-emerald-100">
              <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center">
                <User className="w-5 h-5" />
              </div>
              <div>
                <div className="font-heading font-bold text-sm text-[#162a22]">
                  {article.author.name}
                </div>
                <div className="text-xs text-[#55695f] font-mono-kicker">
                  {article.author.role}
                </div>
              </div>
            </div>

            <div className="my-8 rounded-3xl overflow-hidden border border-emerald-100 shadow-md max-h-[420px]">
              <img
                src={article.image}
                alt={article.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>

            <p className="font-body text-base sm:text-lg text-[#162a22] font-medium leading-relaxed mb-8">
              {article.excerpt}
            </p>

            <div className="space-y-8">
              {article.sections.map((sec, idx) => (
                <section key={idx} className="space-y-3">
                  <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[#162a22]">
                    {sec.heading}
                  </h2>
                  {sec.paragraphs.map((p, pIdx) => (
                    <p
                      key={pIdx}
                      className="font-body text-sm sm:text-base text-[#40564d] leading-relaxed"
                    >
                      {p}
                    </p>
                  ))}
                </section>
              ))}
            </div>

            <div className="mt-10 p-6 rounded-2xl bg-emerald-50/80 border border-emerald-200">
              <h3 className="font-heading font-bold text-base text-[#162a22] uppercase mb-2">
                Key Takeaway
              </h3>
              <p className="font-body text-sm sm:text-base text-[#2d453a] leading-relaxed">
                {article.conclusion}
              </p>
            </div>

            {/* Internal Links & CTA */}
            <div className="mt-10 pt-8 border-t border-emerald-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex flex-wrap gap-3 text-xs font-mono-kicker font-bold">
                <Link href="/#products" className="text-emerald-800 hover:text-[#f16221] underline">
                  Explore FineFeel Products
                </Link>
                <Link href="/gallery" className="text-emerald-800 hover:text-[#f16221] underline">
                  View Product Gallery
                </Link>
                <Link href="/faq" className="text-emerald-800 hover:text-[#f16221] underline">
                  Read Technical FAQs
                </Link>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#f16221] text-white text-xs font-bold uppercase tracking-wider hover:scale-[1.02] transition-transform shrink-0"
              >
                <span>Partner With Us</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Related Articles */}
          <div className="mt-14">
            <h2 className="font-heading font-extrabold text-2xl text-[#162a22] uppercase mb-6">
              Related Articles
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/blog/${item.slug}`}
                  className="p-6 rounded-[24px] bg-[#fbfcf9]/90 backdrop-blur-md border border-emerald-100 hover:border-emerald-300 shadow-sm hover:shadow-lg transition-all group"
                >
                  <span className="font-mono-kicker text-[10px] uppercase font-bold tracking-wider text-emerald-700">
                    {item.category} • {item.readTime}
                  </span>
                  <h3 className="font-heading font-bold text-lg text-[#162a22] group-hover:text-[#f16221] transition-colors mt-1.5">
                    {item.title}
                  </h3>
                  <p className="font-body text-xs text-[#40564d] mt-2 line-clamp-2">
                    {item.excerpt}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </article>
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
