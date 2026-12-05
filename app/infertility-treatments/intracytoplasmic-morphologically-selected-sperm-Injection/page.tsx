
import type { Metadata } from "next";
import IMSIClient from "./IMSIClient";

export const metadata: Metadata = {
  title:
    "IMSI Treatment in Prayagraj | Advanced Fertility Care – Arpit IVF",

  description:
    "Learn about IMSI treatment at Arpit Test Tube Baby Centre, Prayagraj. Explore the advanced sperm selection technique, its procedure and role in assisted reproductive treatment.",

  keywords: [
    "IMSI Treatment in Prayagraj",
    "IMSI Procedure",
    "Intracytoplasmic Morphologically Selected Sperm Injection",
    "Advanced Sperm Selection",
    "IMSI IVF Treatment",
    "Male Infertility Treatment in Prayagraj",
    "Arpit Test Tube Baby Centre",
  ],

  alternates: {
    canonical: "https://arpitivf.com/imsi-treatment",
  },

  openGraph: {
    title:
      "IMSI Treatment in Prayagraj | Advanced Fertility Care – Arpit IVF",

    description:
      "Explore IMSI, an advanced sperm selection technique, and learn about its role in assisted reproductive treatment at Arpit Test Tube Baby Centre, Prayagraj.",

    url: "https://arpitivf.com/infertility-treatments/intracytoplasmic-morphologically-selected-sperm-Injection",
    siteName: "Arpit Test Tube Baby Centre",
    type: "website",

    images: [
      {
        url: "https://arpitivf.com/infertility-treatments/intracytoplasmic-morphologically-selected-sperm-Injection",
        width: 1200,
        height: 630,
        alt: "IMSI Treatment at Arpit Test Tube Baby Centre, Prayagraj",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "IMSI Treatment in Prayagraj | Arpit IVF Centre",

    description:
      "Learn about the IMSI procedure and advanced sperm selection in fertility treatment.",

    images: [
      "https://arpitivf.com/images/og/imsi-treatment.jpg",
    ],
  },

  robots: {
    index: true,
    follow: true,
  },
};


const ImsiTreatment = () => {


  return (
    <>
      <main className="overflow-hidden bg-white text-gray-800">

        {/* Hero Section */}
        <IMSIClient />

      </main>
    </>
  );
};

export default ImsiTreatment;
