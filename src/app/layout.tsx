import type { Metadata } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://finefeelsecure.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Fine Feel (FineFeel) Official | Fine Feel Secure Sanitary Pads & Hygiene India",
    template: "%s | Fine Feel (FineFeel Secure)",
  },
  description:
    "Official website of Fine Feel (FineFeel Secure Pvt. Ltd., India). Shop and distribute Fine Feel sanitary pads, anion period care, feminine hygiene, and baby & adult diapers.",
  keywords: [
    "Fine Feel",
    "FineFeel",
    "Fine Feel Official",
    "Fine Feel Website",
    "Fine Feel India",
    "Fine Feel Secure",
    "Fine Feel Sanitary Pads",
    "Fine Feel Period Care",
    "Fine Feel Feminine Hygiene",
    "Fine Feel Personal Care",
    "Fine Feel Products",
    "sanitary napkins manufacturer India",
    "Japanese SAP gel sanitary pads",
  ],
  authors: [{ name: "FineFeel Secure Pvt. Ltd." }],
  creator: "FineFeel Secure Pvt. Ltd.",
  publisher: "FineFeel Secure Pvt. Ltd.",
  alternates: {
    canonical: "/",
  },
  verification: {
    google: "G-MCfspvx9O7zZA50yCn9vyam-q_GCguhEWLJwNp9vw",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "FineFeel Secure Pvt. Ltd.",
    title: "FineFeel Secure Pvt. Ltd. | Engineered Absolute Protection",
    description:
      "Automated clean-room manufacturing of ultra-thin anion sanitary napkins, cottony soft 280mm XL pads, and feather-touch baby & adult diapers.",
    images: [
      {
        url: "/products/finefeel-pink-cotton.webp",
        width: 1200,
        height: 630,
        alt: "FineFeel Secure Cottony Soft 280mm XL Sanitary Napkins",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "FineFeel Secure Pvt. Ltd. | Engineered Absolute Protection",
    description:
      "Automated clean-room manufacturing of ultra-thin anion sanitary napkins and feather-touch baby & adult diapers.",
    images: ["/products/finefeel-pink-cotton.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased scroll-smooth">
      <body className="min-h-full flex flex-col selection:bg-[#F16221] selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": "Organization",
                name: "Fine Feel Secure Pvt. Ltd.",
                alternateName: [
                  "Fine Feel",
                  "FineFeel",
                  "Fine Feel Official",
                  "FineFeel Secure",
                  "Secure Feel",
                ],
                url: siteUrl,
                logo: `${siteUrl}/products/finefeel-pink-cotton.webp`,
                telephone: "+91-79-7348-8163",
                email: "infofinefeelsecurecompany@gmail.com",
                foundingDate: "2021-06-01",
                identifier: "U17299UP2021PTC146722",
                address: {
                  "@type": "PostalAddress",
                  streetAddress: "169, Village Jhunjhuni, Post Bashuma, Tehsil Mawana",
                  addressLocality: "Meerut",
                  addressRegion: "Uttar Pradesh",
                  postalCode: "250001",
                  addressCountry: "IN",
                },
                sameAs: [
                  "https://www.youtube.com/@Finefeelsecure-nh1yf/",
                  "https://www.facebook.com/p/Finefeel-Secure-Pvt-Ltd-100083066122060/",
                  "https://www.tofler.in/finefeel-secure-private-limited/company/U17299UP2021PTC146722",
                ],
                description:
                  "Official manufacturer of Fine Feel (FineFeel) sanitary pads, anion period care, feminine hygiene, and breathable baby & adult diapers in India.",
              },
              {
                "@context": "https://schema.org",
                "@type": "WebSite",
                name: "Fine Feel Official Website",
                alternateName: ["FineFeel", "Fine Feel Secure", "Fine Feel India"],
                url: siteUrl,
              },
            ]),
          }}
        />
        {children}
      </body>
    </html>
  );
}
