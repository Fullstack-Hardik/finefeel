export interface FAQItem {
  id: string;
  category: "Product & Absorption" | "Skin Safety & Materials" | "Baby & Adult Care" | "Distribution & OEM";
  q: string;
  a: string;
}

export const faqItems: FAQItem[] = [
  {
    id: "sap-core",
    category: "Product & Absorption",
    q: "How does Japanese SAP gel technology prevent wet-back during heavy flow?",
    a: "Japanese Super Absorbent Polymer (SAP) consists of micro-granules that rapidly draw liquid away from the top sheet and lock it into a stable gel matrix. Even under sitting or sleeping pressure, the fluid remains bound inside the core rather than seeping back to the surface.",
  },
  {
    id: "pad-length",
    category: "Product & Absorption",
    q: "What sizes are available in FineFeel Secure sanitary napkins?",
    a: "Our core retail lineup includes 280mm Extra Large (XL) wings pads in both 6-pad Magic Gel and 7-pad Anion variants, as well as 320mm XXL overnight options for extended nighttime coverage.",
  },
  {
    id: "anion-strip",
    category: "Product & Absorption",
    q: "What is the purpose of the green anion strip inside FineFeel Anion napkins?",
    a: "The embedded anion strip releases negative ions upon contact with warmth and moisture. This helps inhibit odor-causing anaerobic bacteria naturally without relying on heavy synthetic perfumes.",
  },
  {
    id: "chlorine-free",
    category: "Skin Safety & Materials",
    q: "Are FineFeel sanitary napkins free from chlorine bleaching and harsh fragrances?",
    a: "Yes. We use elemental chlorine-free (ECF) processing and soft cottony non-woven top sheets. Our Anion series is formulated without harsh chemical binders or irritating artificial dyes, making it suitable for sensitive skin.",
  },
  {
    id: "clean-room",
    category: "Skin Safety & Materials",
    q: "How are FineFeel products kept hygienic during manufacturing?",
    a: "All napkins and diaper pants are produced on automated, touch-free lines inside Class-100k filtered clean-room environments. Optical camera inspection systems verify each unit before individual sealing.",
  },
  {
    id: "baby-diapers",
    category: "Baby & Adult Care",
    q: "What sizes and features do FineFeel Feather-Touch baby diaper pants offer?",
    a: "We manufacture baby diaper pants in S (4-8 kg), M (7-12 kg), L (9-14 kg), and XL (12-17 kg). Each pant features a 360-degree bubble-soft elastic waistband to prevent red marks, dual leg leak guards, and a color-changing wetness indicator.",
  },
  {
    id: "adult-diapers",
    category: "Baby & Adult Care",
    q: "Does FineFeel Secure also manufacture adult diapers?",
    a: "Yes. Alongside feminine hygiene and baby care, our facility produces high-absorbency adult diapers designed for overnight comfort, odor control, and reliable leak protection for seniors and post-operative care.",
  },
  {
    id: "distributor-moq",
    category: "Distribution & OEM",
    q: "What is the minimum order quantity for regional distributors and pharmacies?",
    a: "Regional distributorships start at 25 master cartons. Partners receive batch Certificates of Analysis (COA), retail display support, and dispatch within 48 to 72 business hours.",
  },
  {
    id: "oem-private-label",
    category: "Distribution & OEM",
    q: "Do you offer OEM or private-label manufacturing?",
    a: "Yes. FineFeel Secure Pvt. Ltd. supports OEM and private-label partnerships with customizable pad lengths, packaging counts, and anion chip configurations backed by ISO 9001 quality systems.",
  },
];
