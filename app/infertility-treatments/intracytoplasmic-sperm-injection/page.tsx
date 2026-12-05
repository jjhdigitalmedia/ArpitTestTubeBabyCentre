import ICSIClient from "./ICSIClient";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "ICSI Treatment in Prayagraj | Advanced IVF Care – Arpit IVF",

  description:
    "Learn about ICSI treatment at Arpit Test Tube Baby Centre, Prayagraj. Explore the Intracytoplasmic Sperm Injection procedure, its benefits and role in treating male infertility.",

  keywords: [
    "ICSI Treatment in Prayagraj",
    "ICSI Procedure",
    "Intracytoplasmic Sperm Injection",
    "ICSI Treatment for Male Infertility",
    "ICSI IVF Treatment",
    "Male Infertility Treatment in Prayagraj",
    "Arpit Test Tube Baby Centre",
  ],

  alternates: {
    canonical: "https://arpitivf.com/infertility-treatments/intracytoplasmic-sperm-injection",
  },

  openGraph: {
    title:
      "ICSI Treatment in Prayagraj | Advanced IVF Care – Arpit IVF",

    description:
      "Explore the ICSI procedure and its role in fertility treatment at Arpit Test Tube Baby Centre, Prayagraj.",

    url: "https://arpitivf.com/infertility-treatments/intracytoplasmic-sperm-injection",
    siteName: "Arpit Test Tube Baby Centre",
    type: "website",

   
  },

  twitter: {
    card: "summary_large_image",
    title:
      "ICSI Treatment in Prayagraj | Arpit IVF Centre",

    description:
      "Learn about Intracytoplasmic Sperm Injection and its role in male infertility treatment.",

    images: [
      "https://arpitivf.com/images/og/icsi-treatment.jpg",
    ],
  },

  robots: {
    index: true,
    follow: true,
  },
};


const IcsiTreatment: React.FC = () => {



  return (
    <>
      <main className="bg-white text-gray-700">


        <ICSIClient />
      </main>
    </>
  );
};

export default IcsiTreatment;
