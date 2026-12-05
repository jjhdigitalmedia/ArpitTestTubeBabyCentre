

import type { Metadata } from "next";
import BlastocystClient from "./BlastocystClient";

export const metadata: Metadata = {
  title:
    "Blastocyst Transfer in Prayagraj | Arpit IVF Centre",

  description:
    "Learn about blastocyst transfer, an advanced IVF technique involving the transfer of embryos at the blastocyst stage, at Arpit Test Tube Baby Centre, Prayagraj.",

  keywords: [
    "Blastocyst Transfer in Prayagraj",
    "Blastocyst Embryo Transfer",
    "Blastocyst Transfer IVF",
    "Day 5 Embryo Transfer",
    "IVF Treatment in Prayagraj",
    "Arpit Test Tube Baby Centre",
    "Blastocyst Transfer Procedure",
  ],

  alternates: {
    canonical: "https://arpitivf.com/infertility-treatments/blastocyst-transfer",
  },

  openGraph: {
    title:
      "Blastocyst Transfer in Prayagraj | Arpit IVF Centre",

    description:
      "Explore the blastocyst transfer procedure and learn about this IVF embryo transfer technique at Arpit Test Tube Baby Centre, Prayagraj.",

    url: "https://arpitivf.com/infertility-treatments/blastocyst-transfer",
    siteName: "Arpit Test Tube Baby Centre",
    type: "website",

    images: [
      {
        url: "https://arpitivf.com/infertility-treatments/blastocyst-transfer",
        width: 1200,
        height: 630,
        alt: "Blastocyst Transfer IVF Treatment at Arpit Test Tube Baby Centre",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "Blastocyst Transfer in Prayagraj | Arpit IVF Centre",
    description:
      "Learn about blastocyst embryo transfer and its role in IVF treatment.",
    // images: [
    //   "https://arpitivf.com/images/og/blastocyst-transfer.jpg",
    // ],
  },

  robots: {
    index: true,
    follow: true,
  },
};

const BlastocystTreatment = () => {

  return (
    <>
      <main className="overflow-hidden bg-white text-gray-800">
        {/* Hero Section */}
      <BlastocystClient/>
      </main>
    </>
  );
};

export default BlastocystTreatment;
