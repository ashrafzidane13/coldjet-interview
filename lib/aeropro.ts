import type { Metadata } from "next";

// Cold Jet URLs
export const COLD_JET_BASE_URL = "https://www.coldjet.com/";
export const COLD_JET_IMAGES = {
  hero: "https://www.coldjet.com/wp-content/uploads/2024/01/dry-ice-blasting-hero.jpg",
  aeroSeries:
    "https://www.coldjet.com/wp-content/uploads/2019/07/aero-series-products-750x432.png",
  surfacePreparation:
    "https://www.coldjet.com/wp-content/uploads/DRYICEBLASTING_APPLICATIONS_SURFACEPREPARATION-4-1-1-800x450.jpg",
  automotiveWeldline:
    "https://www.coldjet.com/wp-content/uploads/DRYICEBLASTING_INDUSTRIES_AUTOMOTIVE_WELDLINE-8-1-800x450.jpg",
  generalEquipmentCleaning:
    "https://www.coldjet.com/wp-content/uploads/DRYICEBLASTING_APPLICATIONS_GENERALEQUIPMENTCLEANING-6-1-800x450.jpg",
} as const;

export const AEROPRO_STATS = [
  { label: "Years of expertise", value: "35+" },
  { label: "Global installations", value: "15,000+" },
  { label: "Secondary waste", value: "0" },
] as const;

export const AEROPRO_INDUSTRIES = [
  "Automotive Manufacturing",
  "Food & Beverage",
  "Medical Equipment",
  "Aerospace & Aviation",
  "Plastics & Composites",
  "Restoration & Remediation",
] as const;

export const AEROPRO_SPECS = [
  { id: "media", label: "Media", value: "Premium dry ice pellets (3mm)" },
  {
    id: "operating-pressure",
    label: "Operating pressure",
    value: "1.4 – 16 bar (20 – 232 psi)",
  },
  { id: "mass-flow-rate", label: "Mass flow rate", value: "0 – 3.5 kg/min" },
  { id: "power", label: "Power", value: "230V / 50–60 Hz, 2.5 kW" },
  {
    id: "noise-level",
    label: "Noise level",
    value: "≤ 85 dB(A) at operator position",
  },
] as const;

export const AEROPRO_APPLICATIONS = [
  {
    id: "surface-preparation",
    title: "Non-abrasive surface preparation",
    description:
      "Remove contaminants, coatings, and residues without damaging delicate tooling or critical surfaces. The AeroPro X7 preserves dimensional accuracy, even on precision molds and composite tooling.",
    features: [
      "No secondary waste stream to collect or dispose",
      "Safe on delicate surfaces, gaskets, and wiring",
      "Clean in-place to dramatically reduce downtime",
    ],
    imageSrc: COLD_JET_IMAGES.surfacePreparation,
    imageAlt: "Dry ice blasting for surface preparation",
  },
  {
    id: "automotive-industrial-applications",
    title: "Automotive & industrial applications",
    description:
      "Ideal for automotive weld line cleaning, mold cleaning, and general equipment maintenance. The AeroPro X7 delivers precision cleaning without compromising production schedules or surface integrity.",
    features: [
      "Clean weld lines and production equipment",
      "Remove oils, greases, and production residues",
      "Maintain dimensional tolerances on critical parts",
    ],
    imageSrc: COLD_JET_IMAGES.automotiveWeldline,
    imageAlt: "Dry ice blasting in automotive manufacturing",
  },
] as const;

export const AEROPRO_TESTIMONIALS = [
  {
    id: "tom-mendel",
    quote:
      "Cleaning with cold jet–style dry ice blasting allows our running time to be extended, while protecting our tooling and reducing manual labor. A system like the AeroPro X7 would be an incredible addition to any modern plant.",
    author: "Tom Mendel",
    role: "President & CEO",
    company: "Performance Plastics",
    note: "fictionalized quote inspired by Cold Jet case studies",
  },
  {
    id: "sarah-chen",
    quote:
      "The AeroPro X7 has transformed our cleaning operations. We've eliminated secondary waste streams and reduced our cleaning time by 60%. The non-abrasive nature means we can clean sensitive equipment without any damage.",
    author: "Sarah Chen",
    role: "Operations Director",
    company: "Advanced Manufacturing Solutions",
    note: "fictionalized quote inspired by Cold Jet case studies",
  },
  {
    id: "michael-rodriguez",
    quote:
      "Sustainability was a key factor for us, and the AeroPro X7 delivers. Using recycled CO₂ and producing zero secondary waste aligns perfectly with our environmental goals while maintaining exceptional cleaning performance.",
    author: "Michael Rodriguez",
    role: "Sustainability Manager",
    company: "GreenTech Industries",
    note: "fictionalized quote inspired by Cold Jet case studies",
  },
] as const;

export const AEROPRO_SEO_METADATA: Metadata = {
  title: "AeroPro X7 Dry Ice Blasting System | Cold Jet Inspired",
  description:
    "Discover the AeroPro X7 dry ice blasting system. Non-abrasive, eco-friendly cleaning for industrial applications. Inspired by Cold Jet technology.",
  keywords: [
    "Cold Jet",
    "dry ice blasting",
    "AeroPro X7",
    "industrial cleaning",
    "non-abrasive cleaning",
    "eco-friendly surface preparation",
  ],
  alternates: {
    canonical: process.env.NEXT_PUBLIC_BASE_URL,
  },
  openGraph: {
    title: "AeroPro X7 Dry Ice Blasting System | Cold Jet Inspired",
    description:
      "Experience non-toxic, non-abrasive, waste-free dry ice blasting inspired by Cold Jet’s industry-leading technology.",
    url: "https://example.com/",
    siteName: "AeroPro X7 Dry Ice Blasting System",
    type: "website",
    images: [
      {
        url: COLD_JET_IMAGES.hero,
        width: 1600,
        height: 900,
        alt: "Dry ice blasting system in operation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AeroPro X7 Dry Ice Blasting System | Cold Jet Inspired",
    description:
      "Modern, sustainable dry ice blasting inspired by Cold Jet’s technology and design language.",
    images: [COLD_JET_IMAGES.hero],
  },
  icons: {
    icon: [
      {
        url: COLD_JET_IMAGES.aeroSeries,
        type: "image/png",
      },
    ],
    shortcut: COLD_JET_IMAGES.aeroSeries,
    apple: COLD_JET_IMAGES.aeroSeries,
  },
};
