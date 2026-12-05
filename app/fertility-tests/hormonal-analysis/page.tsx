
import type { Metadata } from "next";
import HormonalAnalysisClient from "./HormonalAnalysisClient";

export const metadata: Metadata = {
  title:
    "Hormonal Testing in Prayagraj | Fertility Hormone Analysis – Arpit IVF",

  description:
    "Explore hormonal analysis at Arpit Test Tube Baby Centre, Prayagraj. Learn about fertility hormone testing, reproductive hormone evaluation and its role in assessing infertility.",

  keywords: [
    "Hormonal Testing in Prayagraj",
    "Hormonal Analysis for Fertility",
    "Fertility Hormone Test",
    "Female Hormone Testing",
    "Reproductive Hormone Profile",
    "Infertility Hormone Testing",
    "Arpit Test Tube Baby Centre",
  ],

  alternates: {
    canonical: "https://arpitivf.com/fertility-tests/hormonal-analysis",
  },

  openGraph: {
    title:
      "Hormonal Testing in Prayagraj | Fertility Hormone Analysis – Arpit IVF",

    description:
      "Learn about fertility hormone testing and reproductive hormone evaluation at Arpit Test Tube Baby Centre, Prayagraj.",

    url: "https://arpitivf.com/fertility-tests/hormonal-analysis",
    siteName: "Arpit Test Tube Baby Centre",
    type: "website",

    images: [
      {
        url: "https://arpitivf.com/images/og/hormonal-analysis.jpg",
        width: 1200,
        height: 630,
        alt: "Hormonal Analysis and Fertility Testing at Arpit IVF Centre",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "Hormonal Testing in Prayagraj | Arpit IVF Centre",

    description:
      "Explore fertility hormone testing and reproductive health assessment.",

    images: [
      "https://arpitivf.com/images/og/hormonal-analysis.jpg",
    ],
  },

  robots: {
    index: true,
    follow: true,
  },
};


const HormonalAnalysis = () => {
  return (
    <>
      <div className="bg-white text-gray-800">
     <HormonalAnalysisClient/>
      </div>
    </>
  );
};

export default HormonalAnalysis;
