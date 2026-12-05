import SemenCryoClient from "./SemenCryoClient";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Semen Freezing in Prayagraj | Semen Cryopreservation – Arpit IVF",

  description:
    "Learn about semen cryopreservation at Arpit Test Tube Baby Centre, Prayagraj. Explore the semen freezing process, sperm storage and options for future fertility treatment.",

  keywords: [
    "Semen Freezing in Prayagraj",
    "Semen Cryopreservation",
    "Semen Freezing Procedure",
    "Semen Preservation",
    "Sperm Storage",
    "Male Fertility Preservation",
    "Semen Banking in Prayagraj",
  ],

  alternates: {
    canonical: "https://arpit-test-tube-baby-centre.vercel.app/infertility-treatments/semen-cryopreservation-sperm-freezing",
  },

  openGraph: {
    title:
      "Semen Freezing in Prayagraj | Semen Cryopreservation – Arpit IVF",

    description:
      "Explore semen freezing, semen preservation and sperm storage options at Arpit Test Tube Baby Centre, Prayagraj.",

    url: "https://arpit-test-tube-baby-centre.vercel.app/infertility-treatments/semen-cryopreservation-sperm-freezing",
    siteName: "Arpit Test Tube Baby Centre",
    type: "website",

    images: [
      {
        url: "https://arpitivf.com/images/og/semen-cryopreservation.jpg",
        width: 1200,
        height: 630,
        alt: "Semen Cryopreservation at Arpit Test Tube Baby Centre",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "Semen Freezing in Prayagraj | Arpit IVF Centre",

    description:
      "Learn about semen cryopreservation, semen freezing and future fertility preservation options.",

    images: [
      "https://arpitivf.com/images/og/semen-cryopreservation.jpg",
    ],
  },

  robots: {
    index: true,
    follow: true,
  },
};

const SemenCryopreservation = () => {


  return (
    <>
      <div className="bg-white text-gray-800">
        {/* Hero Section */}
        <SemenCryoClient />
      </div>
    </>
  );
};

export default SemenCryopreservation;
