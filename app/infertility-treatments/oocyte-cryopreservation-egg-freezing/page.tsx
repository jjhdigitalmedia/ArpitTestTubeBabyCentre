
import type { Metadata } from "next";
import OocyteCryoClient from "./OocyteCryoClient";

export const metadata: Metadata = {
  title:
    "Egg Freezing in Prayagraj | Oocyte Cryopreservation – Arpit IVF",

  description:
    "Learn about egg freezing (oocyte cryopreservation) at Arpit Test Tube Baby Centre, Prayagraj. Explore the procedure, fertility preservation options and the egg freezing process.",

  keywords: [
    "Egg Freezing in Prayagraj",
    "Oocyte Cryopreservation",
    "Egg Freezing Procedure",
    "Fertility Preservation in Prayagraj",
    "Oocyte Freezing",
    "Egg Preservation Treatment",
    "Arpit Test Tube Baby Centre",
  ],

  alternates: {
    canonical: "https://arpitivf.com/infertility-treatments/oocyte-cryopreservation-egg-freezing",
  },

  openGraph: {
    title:
      "Egg Freezing in Prayagraj | Oocyte Cryopreservation – Arpit IVF",

    description:
      "Explore egg freezing, oocyte cryopreservation and fertility preservation options at Arpit Test Tube Baby Centre, Prayagraj.",

    url: "https://arpitivf.com/infertility-treatments/oocyte-cryopreservation-egg-freezing",
    siteName: "Arpit Test Tube Baby Centre",
    type: "website",

    images: [
      {
        url: "https://arpitivf.com/images/og/oocyte-cryopreservation.jpg",
        width: 1200,
        height: 630,
        alt: "Egg Freezing and Oocyte Cryopreservation at Arpit IVF Centre",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "Egg Freezing in Prayagraj | Arpit IVF Centre",

    description:
      "Learn about oocyte cryopreservation and fertility preservation options.",

    images: [
      "https://arpitivf.com/images/og/oocyte-cryopreservation.jpg",
    ],
  },

  robots: {
    index: true,
    follow: true,
  },
};


export default function OocyteCryopreservation() {
  return (
    <main className="overflow-hidden bg-white text-gray-800">
      {/* Hero */}
      <OocyteCryoClient />
    </main>
  );
}
