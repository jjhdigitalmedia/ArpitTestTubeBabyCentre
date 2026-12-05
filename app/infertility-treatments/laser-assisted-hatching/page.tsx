

import type { Metadata } from "next";
import LAHClient from "./LAHClient";

export const metadata: Metadata = {
  title:
    "Laser Assisted Hatching in Prayagraj | Arpit IVF Centre",

  description:
    "Learn about Laser Assisted Hatching at Arpit Test Tube Baby Centre, Prayagraj. Understand this advanced IVF laboratory technique, its procedure and role in assisted reproduction.",

  keywords: [
    "Laser Assisted Hatching in Prayagraj",
    "Laser Assisted Hatching Procedure",
    "Assisted Hatching in IVF",
    "Embryo Hatching Technique",
    "Laser Hatching IVF Treatment",
    "IVF Treatment in Prayagraj",
    "Arpit Test Tube Baby Centre",
  ],

  alternates: {
    canonical: "https://arpitivf.com/infertility-treatments/laser-assisted-hatching",
  },

  openGraph: {
    title:
      "Laser Assisted Hatching in Prayagraj | Arpit IVF Centre",

    description:
      "Explore the Laser Assisted Hatching technique and its role in IVF treatment at Arpit Test Tube Baby Centre, Prayagraj.",

    url: "https://arpitivf.com/infertility-treatments/laser-assisted-hatching",
    siteName: "Arpit Test Tube Baby Centre",
    type: "website",

    images: [
      {
        url: "https://arpitivf.com/images/og/laser-assisted-hatching.jpg",
        width: 1200,
        height: 630,
        alt: "Laser Assisted Hatching at Arpit Test Tube Baby Centre",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "Laser Assisted Hatching in Prayagraj | Arpit IVF Centre",

    description:
      "Learn about laser-assisted embryo hatching and its role in assisted reproduction.",

    images: [
      "https://arpitivf.com/images/og/laser-assisted-hatching.jpg",
    ],
  },

  robots: {
    index: true,
    follow: true,
  },
};


const LaserAssistedTreatment = () => {
 
  return (
    <>
      <main className="overflow-hidden bg-white text-gray-800">

       <LAHClient/>

      </main>
    </>
  );
};

export default LaserAssistedTreatment;
