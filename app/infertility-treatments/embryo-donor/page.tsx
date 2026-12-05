

import type { Metadata } from "next";
import EmbryoDonorClient from "./EmbryoDonorClient";

export const metadata: Metadata = {
  title:
    "Donor Embryo IVF Treatment in Prayagraj | Arpit IVF",

  description:
    "Explore donor embryo IVF treatment at Arpit Test Tube Baby Centre, Prayagraj. Learn about the treatment process, eligibility, medical evaluation and assisted reproduction options.",

  keywords: [
    "Donor Embryo IVF Treatment in Prayagraj",
    "Embryo Donation Treatment",
    "Donor Embryo IVF",
    "Embryo Donation Process",
    "Donor Embryo Treatment in Prayagraj",
    "Arpit Test Tube Baby Centre",
  ],

  alternates: {
    canonical: "https://arpitivf.com/infertility-treatments/embryo-donor",
  },

  openGraph: {
    title:
      "Donor Embryo IVF Treatment in Prayagraj | Arpit IVF",
    description:
      "Learn about donor embryo IVF treatment, eligibility and the treatment process at Arpit Test Tube Baby Centre, Prayagraj.",
    url: "https://arpitivf.com/infertility-treatments/embryo-donor",
    siteName: "Arpit Test Tube Baby Centre",
    type: "website",
    images: [
      {
        url: "https://arpitivf.com/images/og/embryo-donor.jpg",
        width: 1200,
        height: 630,
        alt: "Donor Embryo IVF Treatment at Arpit Test Tube Baby Centre",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "Donor Embryo IVF Treatment in Prayagraj | Arpit IVF",
    description:
      "Explore donor embryo IVF treatment and assisted reproduction options in Prayagraj.",
    images: [
      "https://arpitivf.com/images/og/embryo-donor.jpg",
    ],
  },

  robots: {
    index: true,
    follow: true,
  },
};

const EmbryoDonation = () => {

  return (
    <>
      <main className="overflow-hidden bg-white text-gray-800">
        <EmbryoDonorClient/>
      </main>
    </>
  );
};

export default EmbryoDonation;
