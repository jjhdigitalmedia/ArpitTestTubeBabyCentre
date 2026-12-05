
import type { Metadata } from "next";
import MESAClient from "./MESAClient";

export const metadata: Metadata = {
  title:
    "MESA Treatment in Prayagraj | Microsurgical Sperm Retrieval – Arpit IVF",

  description:
    "Learn about Microsurgical Epididymal Sperm Aspiration (MESA) at Arpit Test Tube Baby Centre, Prayagraj. Explore the sperm retrieval procedure and its role in treating certain types of male infertility.",

  keywords: [
    "MESA Treatment in Prayagraj",
    "Microsurgical Epididymal Sperm Aspiration",
    "MESA Procedure",
    "Surgical Sperm Retrieval",
    "Epididymal Sperm Aspiration",
    "Male Infertility Treatment in Prayagraj",
    "MESA for IVF and ICSI",
    "Arpit Test Tube Baby Centre",
  ],

  alternates: {
    canonical:
      "https://arpitivf.com/fertility-tests/microsurgical-epididymal-sperm-aspiration",
  },

  openGraph: {
    title:
      "MESA Treatment in Prayagraj | Microsurgical Sperm Retrieval – Arpit IVF",

    description:
      "Explore Microsurgical Epididymal Sperm Aspiration (MESA), its procedure and role in male infertility treatment at Arpit Test Tube Baby Centre, Prayagraj.",

    url:
      "https://arpitivf.com/fertility-tests/microsurgical-epididymal-sperm-aspiration",

    siteName: "Arpit Test Tube Baby Centre",
    type: "website",

    images: [
      {
        url: "https://arpitivf.com/images/og/mesa-treatment.jpg",
        width: 1200,
        height: 630,
        alt: "MESA Treatment at Arpit Test Tube Baby Centre, Prayagraj",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "MESA Treatment in Prayagraj | Arpit IVF Centre",

    description:
      "Learn about MESA and surgical sperm retrieval for male infertility treatment.",

    images: [
      "https://arpitivf.com/images/og/mesa-treatment.jpg",
    ],
  },

  robots: {
    index: true,
    follow: true,
  },
};

const MESA = () => {


  return (
    <>
      <div className="bg-white text-gray-800">
        <MESAClient />
      </div>
    </>
  );
};

export default MESA;
