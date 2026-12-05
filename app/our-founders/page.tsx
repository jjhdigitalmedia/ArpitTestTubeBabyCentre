import type { Metadata } from "next";
import AboutDrVandanaClient from "./AboutDrVandanaClient";

export const metadata: Metadata = {
  title:
    "Dr. Vandana Bansal | IVF & Infertility Specialist in Prayagraj",

  description:
    "Meet Dr. Vandana Bansal, IVF and infertility specialist at Arpit Test Tube Baby Centre, Prayagraj. Explore her qualifications, experience and professional journey.",

  keywords: [
    "Dr. Vandana Bansal",
    "IVF Specialist in Prayagraj",
    "Infertility Specialist in Prayagraj",
    "Female Infertility Doctor in Prayagraj",
    "Arpit Test Tube Baby Centre",
    "Dr Vandana Bansal Qualifications",
  ],

  alternates: {
    canonical: "https://arpitivf.com/our-founders",
  },

  openGraph: {
    title:
      "Dr. Vandana Bansal | IVF & Infertility Specialist in Prayagraj",
    description:
      "Discover the professional journey, qualifications and expertise of Dr. Vandana Bansal at Arpit Test Tube Baby Centre, Prayagraj.",
    url: "https://arpitivf.com/our-founders",
    siteName: "Arpit Test Tube Baby Centre",
    type: "profile",
    images: [
      {
        url: "https://arpitivf.com/images/IVFTeamPic/DrVandanaPic.jpg",
        width: 1200,
        height: 630,
        alt: "Dr. Vandana Bansal - IVF and Infertility Specialist",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "Dr. Vandana Bansal | IVF & Infertility Specialist in Prayagraj",
    description:
      "Explore the qualifications and professional journey of Dr. Vandana Bansal.",
    images: [
      "https://arpitivf.com/images/IVFTeamPic/DrVandanaPic.jpg",
    ],
  },

  robots: {
    index: true,
    follow: true,
  },
};

const OurFounders = () => {
  return (
    <main className="min-h-screen bg-[#f8f7f8] pb-16">
     <AboutDrVandanaClient/>
    </main>
  );
};

export default OurFounders;
