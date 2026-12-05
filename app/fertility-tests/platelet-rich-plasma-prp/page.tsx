
import type { Metadata } from "next";
import PRPClient from "./PRPClient";

export const metadata: Metadata = {
  title:
    "PRP Treatment in Prayagraj | Platelet-Rich Plasma Therapy – Arpit IVF",

  description:
    "Explore Platelet-Rich Plasma (PRP) treatment at Arpit Test Tube Baby Centre, Prayagraj. Learn about ovarian PRP, endometrial PRP, the procedure and its role in fertility care.",

  keywords: [
    "PRP Treatment in Prayagraj",
    "Platelet-Rich Plasma Therapy",
    "Ovarian PRP Treatment",
    "Endometrial PRP Treatment",
    "PRP Therapy for Fertility",
    "PRP Procedure in Prayagraj",
    "Arpit Test Tube Baby Centre",
  ],

  alternates: {
    canonical:
      "https://arpitivf.com/fertility-tests/platelet-rich-plasma-prp",
  },

  openGraph: {
    title:
      "PRP Treatment in Prayagraj | Platelet-Rich Plasma Therapy – Arpit IVF",

    description:
      "Learn about ovarian PRP, endometrial PRP and Platelet-Rich Plasma treatment at Arpit Test Tube Baby Centre, Prayagraj.",

    url:
      "https://arpitivf.com/fertility-tests/platelet-rich-plasma-prp",

    siteName: "Arpit Test Tube Baby Centre",
    type: "website",

    images: [
      {
        url: "https://arpitivf.com/images/og/prp-treatment.jpg",
        width: 1200,
        height: 630,
        alt: "PRP Treatment at Arpit Test Tube Baby Centre, Prayagraj",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "PRP Treatment in Prayagraj | Arpit IVF Centre",

    description:
      "Explore ovarian PRP, endometrial PRP and fertility-related PRP procedures.",

    images: [
      "https://arpitivf.com/images/og/prp-treatment.jpg",
    ],
  },

  robots: {
    index: true,
    follow: true,
  },
};


export default function PRPTreatment() {
  return (
    <main className="overflow-hidden bg-white text-gray-800">
      <PRPClient />
    </main>
  );
}
