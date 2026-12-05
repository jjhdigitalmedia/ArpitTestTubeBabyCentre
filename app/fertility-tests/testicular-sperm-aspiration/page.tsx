
import TESAClient from "./TESAClient";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "TESA Treatment in Prayagraj | Testicular Sperm Aspiration – Arpit IVF",

  description:
    "Learn about Testicular Sperm Aspiration (TESA) at Arpit Test Tube Baby Centre, Prayagraj. Explore the sperm retrieval procedure and its role in managing certain types of male infertility.",

  keywords: [
    "TESA Treatment in Prayagraj",
    "Testicular Sperm Aspiration",
    "TESA Procedure",
    "Surgical Sperm Retrieval",
    "TESA for Male Infertility",
    "TESA for IVF and ICSI",
    "Male Infertility Treatment in Prayagraj",
    "Arpit Test Tube Baby Centre",
  ],

  alternates: {
    canonical:
      "https://arpitivf.com/fertility-tests/testicular-sperm-aspiration",
  },

  openGraph: {
    title:
      "TESA Treatment in Prayagraj | Testicular Sperm Aspiration – Arpit IVF",

    description:
      "Explore Testicular Sperm Aspiration (TESA), its procedure and role in male infertility treatment at Arpit Test Tube Baby Centre, Prayagraj.",

    url:
      "https://arpitivf.com/fertility-tests/testicular-sperm-aspiration",

    siteName: "Arpit Test Tube Baby Centre",
    type: "website",

    images: [
      {
        url: "https://arpitivf.com/images/og/tesa-treatment.jpg",
        width: 1200,
        height: 630,
        alt: "TESA Treatment at Arpit Test Tube Baby Centre, Prayagraj",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "TESA Treatment in Prayagraj | Arpit IVF Centre",

    description:
      "Learn about Testicular Sperm Aspiration and surgical sperm retrieval for male infertility.",

    images: [
      "https://arpitivf.com/images/og/tesa-treatment.jpg",
    ],
  },

  robots: {
    index: true,
    follow: true,
  },
};

const TESA = () => {
  return (
    <div className="flex mx-auto flex-wrap p-10 pl-28 my-20 justify-between md:w-11/12 items-cente">
    <TESAClient/>
    </div>
  );
};

export default TESA;
