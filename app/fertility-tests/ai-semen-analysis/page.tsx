
import type { Metadata } from "next";
import AISemenClient from "./AISemenClient";

export const metadata: Metadata = {
  title:
    "AI Semen Analysis in Prayagraj | Male Fertility Testing – Arpit IVF",

  description:
    "Learn about AI-based semen analysis at Arpit Test Tube Baby Centre, Prayagraj. Explore semen evaluation, sperm motility assessment and advanced male fertility testing.",

  keywords: [
    "AI Semen Analysis in Prayagraj",
    "AI-Based Semen Analysis",
    "Computer-Assisted Semen Analysis",
    "Semen Analysis Test in Prayagraj",
    "Sperm Motility Test",
    "Male Fertility Testing",
    "Sperm Quality Assessment",
    "Arpit Test Tube Baby Centre",
  ],

  alternates: {
    canonical: "https://arpitivf.com/fertility-tests/ai-semen-analysis",
  },

  openGraph: {
    title:
      "AI Semen Analysis in Prayagraj | Male Fertility Testing – Arpit IVF",

    description:
      "Explore AI-based semen evaluation, sperm motility assessment and male fertility testing at Arpit Test Tube Baby Centre, Prayagraj.",

    url: "https://arpitivf.com/fertility-tests/ai-semen-analysis",
    siteName: "Arpit Test Tube Baby Centre",
    type: "website",

    images: [
      {
        url: "https://arpitivf.com/images/og/ai-semen-analysis.jpg",
        width: 1200,
        height: 630,
        alt: "AI Semen Analysis at Arpit Test Tube Baby Centre, Prayagraj",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "AI Semen Analysis in Prayagraj | Arpit IVF Centre",

    description:
      "Learn about AI-based semen evaluation and male fertility testing.",

    images: [
      "https://arpitivf.com/images/og/ai-semen-analysis.jpg",
    ],
  },

  robots: {
    index: true,
    follow: true,
  },
};


const AISemenAnalysis = () => {  

  return (
    <>
      <div className="bg-white text-gray-800">
<AISemenClient/>
      </div>
    </>
  );
};

export default AISemenAnalysis;
