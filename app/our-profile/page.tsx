

import type { Metadata } from "next";
import OurProfileClient from "./OurProfileClient";

export const metadata: Metadata = {
  title:
    "About Arpit Test Tube Baby Centre | IVF Centre in Prayagraj",

  description:
    "Learn about Arpit Test Tube Baby Centre in Prayagraj, its fertility care services, IVF facilities, medical team and approach to infertility treatment.",

  keywords: [
    "Arpit Test Tube Baby Centre",
    "IVF Centre in Prayagraj",
    "Fertility Centre in Prayagraj",
    "Infertility Treatment in Prayagraj",
    "IVF and Fertility Services",
    "About Arpit IVF Centre",
  ],

  alternates: {
    canonical: "https://arpitivf.com/our-profile",
  },

  openGraph: {
    title:
      "About Arpit Test Tube Baby Centre | IVF Centre in Prayagraj",
    description:
      "Discover Arpit Test Tube Baby Centre, its fertility services, medical team and approach to infertility care in Prayagraj.",
    url: "https://arpitivf.com/our-profile",
    siteName: "Arpit Test Tube Baby Centre",
    type: "website",
    images: [
      {
        url: "https://arpitivf.com/images/og/our-profile.jpg",
        width: 1200,
        height: 630,
        alt: "Arpit Test Tube Baby Centre, Prayagraj",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "About Arpit Test Tube Baby Centre | IVF Centre in Prayagraj",
    description:
      "Learn about our fertility services, medical team and approach to infertility care.",
    images: [
      "https://arpitivf.com/images/og/our-profile.jpg",
    ],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function OurProfiles() {
  return (
    <>
      <main className="arpit-profile-page">
        <OurProfileClient />
      </main>
    </>
  );
};
