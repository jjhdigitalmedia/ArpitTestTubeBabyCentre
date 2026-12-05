
import type { Metadata } from "next";
import EmbryoBankClient from "./EmbryoBankClient";

export const metadata: Metadata = {
  title:
    "Embryo Banking in Prayagraj | Embryo Freezing – Arpit IVF",

  description:
    "Learn about embryo banking and cryopreservation at Arpit Test Tube Baby Centre, Prayagraj. Explore the embryo freezing process and options for future fertility treatment.",

  keywords: [
    "Embryo Banking in Prayagraj",
    "Embryo Cryopreservation",
    "Embryo Freezing in Prayagraj",
    "Frozen Embryo Storage",
    "IVF Embryo Banking",
    "Embryo Preservation",
    "Arpit Test Tube Baby Centre",
  ],

  alternates: {
    canonical: "https://arpitivf.com/infertility-treatments/embryo-bank",
  },

  openGraph: {
    title:
      "Embryo Banking in Prayagraj | Embryo Freezing – Arpit IVF",

    description:
      "Explore embryo banking, cryopreservation and embryo freezing options at Arpit Test Tube Baby Centre, Prayagraj.",

    url: "https://arpitivf.com/infertility-treatments/embryo-bank",
    siteName: "Arpit Test Tube Baby Centre",
    type: "website",

    images: [
      {
        url: "https://arpitivf.com/images/og/embryo-banking.jpg",
        width: 1200,
        height: 630,
        alt: "Embryo Banking and Cryopreservation at Arpit IVF Centre",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "Embryo Banking in Prayagraj | Arpit IVF Centre",

    description:
      "Learn about embryo freezing, cryopreservation and future fertility treatment options.",

    // images: [
    //   "https://arpitivf.com/images/og/embryo-banking.jpg",
    // ],
  },

  robots: {
    index: true,
    follow: true,
  },
};


export default function EmbryoBanking() {
  return (
    <main className="overflow-hidden bg-white text-gray-800">
      {/* Hero */}
      <EmbryoBankClient/>
    </main>
  );
}
