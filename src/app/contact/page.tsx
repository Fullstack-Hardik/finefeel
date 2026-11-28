import type { Metadata } from "next";
import Link from "next/link";
import { StickyNav } from "@/components/StickyNav";
import { CloudAtlas } from "@/components/CloudAtlas";
import { ContactForm } from "@/components/ContactForm";
import { DoodleCrewFooter } from "@/components/ui/doodle-crew-footer";
import { ChevronRight, Mail, MapPin, Phone, Clock, Building2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Connect with FineFeel Secure Pvt. Ltd. for wholesale distribution, OEM private-label hygiene manufacturing, and product inquiries.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact FineFeel Secure Pvt. Ltd.",
    description:
      "Get in touch for regional distributorships, bulk orders, and OEM sanitary napkin & baby diaper manufacturing.",
    url: "/contact",
  },
};

export default function ContactPage() {
  return (
    <div className="relative flex flex-col min-h-screen text-[#162a22]">
      <CloudAtlas speed={0.9} interactive={true} />
      <StickyNav />

      <main className="flex-1 relative z-10 pt-20 sm:pt-24 pb-20">
        {/* Breadcrumb */}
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
              Contact
            </li>
          </ol>
        </nav>

        <section className="py-12 sm:py-16">
          <div className="max-w-[1248px] mx-auto px-4 sm:px-6">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="font-mono-kicker text-xs uppercase font-bold tracking-[0.14em] text-emerald-800 px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 inline-flex items-center gap-2 mb-3">
                <Building2 className="w-3.5 h-3.5 text-emerald-600" />
                [ PARTNER &amp; CUSTOMER DESK ]
              </span>
              <h1 className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-6xl tracking-[-0.04em] text-[#162a22] uppercase">
                Contact FineFeel Secure
              </h1>
              <p className="font-body text-sm sm:text-base text-[#40564d] mt-3">
                Whether you are seeking regional pharmacy distribution, OEM private-label manufacturing, or product support, our team is ready to assist.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left: Contact Information Cards */}
              <div className="lg:col-span-5 space-y-4">
                <div className="p-6 rounded-[28px] bg-[#fbfcf9]/90 backdrop-blur-[14px] border border-emerald-100 shadow-md">
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700 shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="font-heading font-bold text-base text-[#162a22] uppercase">
                        Manufacturing &amp; Corporate Office
                      </h2>
                      <p className="font-body text-sm text-[#40564d] mt-1 leading-relaxed">
                        FineFeel Secure Pvt. Ltd.<br />
                        169, Village Jhunjhuni, Post Bashuma, Tehsil Mawana,<br />
                        Meerut, Uttar Pradesh – 250001
                      </p>
                      <p className="font-mono-kicker text-[11px] text-emerald-800 mt-2 font-bold">
                        CIN: U17299UP2021PTC146722 • Est. June 1, 2021
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-6 rounded-[28px] bg-[#fbfcf9]/90 backdrop-blur-[14px] border border-emerald-100 shadow-md">
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700 shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="font-heading font-bold text-base text-[#162a22] uppercase">
                        Email Inquiries
                      </h2>
                      <a
                        href="mailto:infofinefeelsecurecompany@gmail.com"
                        className="font-body text-sm text-emerald-800 hover:text-[#f16221] font-semibold mt-1 inline-block break-all"
                      >
                        infofinefeelsecurecompany@gmail.com
                      </a>
                      <p className="font-body text-xs text-emerald-700 mt-1">
                        Distribution, OEM &amp; Retail Partnerships
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-6 rounded-[28px] bg-[#fbfcf9]/90 backdrop-blur-[14px] border border-emerald-100 shadow-md">
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700 shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="font-heading font-bold text-base text-[#162a22] uppercase">
                        Phone &amp; Business Hours
                      </h2>
                      <a
                        href="tel:+917973488163"
                        className="font-heading font-bold text-base text-emerald-800 hover:text-[#f16221] transition-colors mt-1 inline-block"
                      >
                        +91 79 7348 8163
                      </a>
                      <p className="font-body text-sm text-[#40564d] mt-1 flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-emerald-600" />
                        Monday – Saturday, 9:30 AM – 6:30 PM IST
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: Contact Form */}
              <div className="lg:col-span-7 p-6 sm:p-10 rounded-[36px] bg-[#fbfcf9]/92 backdrop-blur-[16px] border border-emerald-100 shadow-xl">
                <h2 className="font-heading font-extrabold text-2xl text-[#162a22] uppercase mb-2">
                  Send Us a Message
                </h2>
                <p className="font-body text-sm text-[#40564d] mb-6">
                  Fill out the form below and our supply-chain or customer care desk will get back to you promptly.
                </p>
                <ContactForm />
              </div>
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
