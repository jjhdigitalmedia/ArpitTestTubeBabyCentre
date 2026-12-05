import OurVisionMissionClients from "./OurVisionMissionClient";



import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
  "Our Vision & Mission | Arpit Test Tube Baby Centre Prayagraj",
  
  description:
  "Explore the vision and mission of Arpit Test Tube Baby Centre, Prayagraj, focused on compassionate fertility care, infertility treatment and helping couples on their parenthood journey.",
  
  keywords: [
    "Arpit Test Tube Baby Centre Vision and Mission",
    "IVF Centre in Prayagraj",
    "Fertility Care in Prayagraj",
    "Infertility Treatment in Prayagraj",
    "Patient Centred Fertility Care",
    "Arpit IVF Centre Prayagraj",
  ],
  
  alternates: {
    canonical: "https://arpitivf.com/our-vision-mission",
  },
  
  openGraph: {
    title:
    "Our Vision & Mission | Arpit Test Tube Baby Centre Prayagraj",
    description:
    "Discover our vision and mission towards compassionate fertility care and supporting couples on their parenthood journey.",
    url: "https://arpitivf.com/our-vision-mission",
    siteName: "Arpit Test Tube Baby Centre",
    type: "website",
    images: [
      {
        url: "https://arpitivf.com/images/og/vision-mission.jpg",
        width: 1200,
        height: 630,
        alt: "Our Vision and Mission - Arpit Test Tube Baby Centre",
      },
    ],
  },
  
  twitter: {
    card: "summary_large_image",
    title:
    "Our Vision & Mission | Arpit Test Tube Baby Centre",
    description:
    "Our commitment to compassionate fertility care and supporting couples on their parenthood journey.",
    images: [
      "https://arpitivf.com/images/og/vision-mission.jpg",
    ],
  },
  
  robots: {
    index: true,
    follow: true,
  },
};

export default function OurVisionMissions() {
return (
  <>
      <main className="arpit-vision-page">
        <OurVisionMissionClients />
      </main>
    </>
  );
};
