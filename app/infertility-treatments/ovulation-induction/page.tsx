
import type { Metadata } from "next";
import OvulationInductionClient from "./OvulationInductionClient";

export const metadata: Metadata = {
  title:
    "Ovulation Induction Treatment in Prayagraj | Arpit IVF",

  description:
    "Learn about ovulation induction treatment at Arpit Test Tube Baby Centre, Prayagraj. Explore the treatment process, ovulation monitoring and fertility care for women with ovulation difficulties.",

  keywords: [
    "Ovulation Induction Treatment in Prayagraj",
    "Ovulation Induction Procedure",
    "Ovulation Stimulation Treatment",
    "Ovulation Treatment for Infertility",
    "Irregular Ovulation Treatment",
    "Fertility Treatment in Prayagraj",
    "Arpit Test Tube Baby Centre",
  ],

  alternates: {
    canonical: "https://arpitivf.com/infertility-treatments/ovulation-induction",
  },

  openGraph: {
    title:
      "Ovulation Induction Treatment in Prayagraj | Arpit IVF",

    description:
      "Explore ovulation induction, treatment procedures and ovulation monitoring at Arpit Test Tube Baby Centre, Prayagraj.",

    url: "https://arpitivf.com/infertility-treatments/ovulation-induction",
    siteName: "Arpit Test Tube Baby Centre",
    type: "website",

    images: [
      {
        url: "https://arpitivf.com/images/og/ovulation-induction.jpg",
        width: 1200,
        height: 630,
        alt: "Ovulation Induction Treatment at Arpit Test Tube Baby Centre",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "Ovulation Induction Treatment in Prayagraj | Arpit IVF",

    description:
      "Learn about ovulation induction and fertility treatment options at Arpit IVF Centre.",

    images: [
      "https://arpitivf.com/images/og/ovulation-induction.jpg",
    ],
  },

  robots: {
    index: true,
    follow: true,
  },
};


const OvulationInduction = () => {
 

  return (
    <>

      <main className="overflow-hidden bg-white text-gray-700">

    <OvulationInductionClient/>
      </main>
    </>
  );
};

export default OvulationInduction;
