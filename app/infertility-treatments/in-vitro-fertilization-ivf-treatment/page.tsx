import React from "react";
import IVFETClient from "./IVFETClient";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "IVF Embryo Transfer in Prayagraj | Arpit IVF Centre",

  description:
    "Learn about the IVF embryo transfer procedure at Arpit Test Tube Baby Centre, Prayagraj. Understand embryo transfer stages, preparation and what to expect during treatment.",

  keywords: [
    "IVF Embryo Transfer in Prayagraj",
    "Embryo Transfer Procedure",
    "IVF ET Treatment",
    "Embryo Transfer Process",
    "Frozen Embryo Transfer",
    "IVF Treatment in Prayagraj",
    "Arpit Test Tube Baby Centre",
  ],

  alternates: {
    canonical: "https://arpitivf.com/infertility-treatments/in-vitro-fertilization-ivf-treatment",
  },

  openGraph: {
    title:
      "IVF Embryo Transfer in Prayagraj | Arpit IVF Centre",
    description:
      "Explore the IVF embryo transfer procedure, preparation and treatment process at Arpit Test Tube Baby Centre, Prayagraj.",
    url: "https://arpitivf.com/infertility-treatments/in-vitro-fertilization-ivf-treatment",
    siteName: "Arpit Test Tube Baby Centre",
    type: "website",
    images: [
      {
        url: "https://arpitivf.com/images/og/ivf-et.jpg",
        width: 1200,
        height: 630,
        alt: "IVF Embryo Transfer at Arpit Test Tube Baby Centre",
      },
    ],
  },

  robots: {
    index: true,
    follow: true,
  },
};

const IvfEtTreatment: React.FC = () => {

  return (
    <>
      <main className="bg-white text-gray-700">

        <IVFETClient />

      </main>
    </>
  );
};

export default IvfEtTreatment;
