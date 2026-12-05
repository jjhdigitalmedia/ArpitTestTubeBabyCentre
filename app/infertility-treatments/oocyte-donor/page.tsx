

import type { Metadata } from "next";
import OoctyDonorClient from "./OoctyDonorClient";

export const metadata: Metadata = {
  title:
    "Egg Donation Treatment in Prayagraj | Oocyte Donor – Arpit IVF",

  description:
    "Learn about egg donation and donor egg IVF treatment at Arpit Test Tube Baby Centre, Prayagraj. Explore the donor egg process, eligibility, medical screening and assisted reproduction options.",

  keywords: [
    "Egg Donation Treatment in Prayagraj",
    "Oocyte Donor Treatment",
    "Donor Egg IVF Treatment",
    "Egg Donation Process",
    "IVF with Donor Eggs",
    "Egg Donor Programme in Prayagraj",
    "Arpit Test Tube Baby Centre",
  ],

  alternates: {
    canonical: "https://arpitivf.com/infertility-treatments/oocyte-donor",
  },

  openGraph: {
    title:
      "Egg Donation Treatment in Prayagraj | Oocyte Donor – Arpit IVF",

    description:
      "Explore egg donation, donor egg IVF treatment and the medical screening process at Arpit Test Tube Baby Centre, Prayagraj.",

    url: "https://arpitivf.com/infertility-treatments/oocyte-donor",
    siteName: "Arpit Test Tube Baby Centre",
    type: "website",

    images: [
      {
        url: "https://arpitivf.com/images/og/oocyte-donor.jpg",
        width: 1200,
        height: 630,
        alt: "Oocyte Donor and Egg Donation Treatment at Arpit IVF Centre",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "Egg Donation Treatment in Prayagraj | Arpit IVF Centre",

    description:
      "Learn about donor egg IVF treatment, egg donation and medical screening.",

    images: [
      "https://arpitivf.com/images/og/oocyte-donor.jpg",
    ],
  },

  robots: {
    index: true,
    follow: true,
  },
};

const OocyteDonation = () => {


  return (
    <>
      <main className="overflow-hidden bg-white text-gray-800">

        <OoctyDonorClient />

      </main>
    </>
  );
};

export default OocyteDonation;
