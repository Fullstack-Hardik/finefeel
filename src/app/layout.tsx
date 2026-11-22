import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FineFeel Secure Pvt. Ltd. | Cinematic Momentum",
  description:
    "Extreme typographic scale & depth layering. High-velocity manufacturing and distribution for premium feminine hygiene and baby-care essentials.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased scroll-smooth">
      <body className="min-h-full flex flex-col selection:bg-[#F16221] selection:text-white">
        {children}
      </body>
    </html>
  );
}
