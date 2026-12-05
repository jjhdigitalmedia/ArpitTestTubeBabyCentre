
import type { Metadata } from "next";
import OurSpiritualJourneyClient from "./OurSpiritualJourneyClient";

export const metadata: Metadata = {
  title:
    "Our Spiritual Journey | Arpit Test Tube Baby Centre Prayagraj",

  description:
    "Discover the spiritual journey of Arpit Test Tube Baby Centre, Prayagraj, reflecting its values, beliefs and commitment to compassionate fertility care and the journey of parenthood.",

  keywords: [
    "Arpit Test Tube Baby Centre Spiritual Journey",
    "Arpit IVF Centre Prayagraj",
    "Fertility Care in Prayagraj",
    "Compassionate Infertility Care",
    "IVF and Parenthood Journey",
    "Arpit Test Tube Baby Centre",
  ],

  alternates: {
    canonical: "https://arpitivf.com/our-spiritual-journey",
  },

  openGraph: {
    title:
      "Our Spiritual Journey | Arpit Test Tube Baby Centre Prayagraj",

    description:
      "Discover the values, beliefs and spiritual journey of Arpit Test Tube Baby Centre, Prayagraj.",

    url: "https://arpitivf.com/our-spiritual-journey",
    siteName: "Arpit Test Tube Baby Centre",
    type: "website",

    images: [
      {
        url: "https://arpitivf.com/images/og/spiritual-journey.jpg",
        width: 1200,
        height: 630,
        alt: "Our Spiritual Journey - Arpit Test Tube Baby Centre",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "Our Spiritual Journey | Arpit Test Tube Baby Centre",
    description:
      "Explore our values, beliefs and commitment to compassionate fertility care.",
    images: [
      "https://arpitivf.com/images/og/spiritual-journey.jpg",
    ],
  },

  robots: {
    index: true,
    follow: true,
  },
};


export default function SpiritualJourney() {
  return (
    <>
      <main className="spiritual-page overflow-hidden bg-white text-gray-700">
        {/* Hero Section */}
        <OurSpiritualJourneyClient />
      </main>
    </>
  );
};
