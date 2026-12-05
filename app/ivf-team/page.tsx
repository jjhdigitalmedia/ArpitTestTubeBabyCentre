
import type { Metadata } from "next";
import IVFTeamClient from "./IVFTeamClient";

export const metadata: Metadata = {
  title:
    "Our IVF Team | Experienced Fertility Doctors in Prayagraj",

  description:
    "Meet the IVF team at Arpit Test Tube Baby Centre, Prayagraj, including Dr. Vandana Bansal and experienced medical professionals dedicated to fertility care and infertility treatment.",

  keywords: [
    "IVF Doctors in Prayagraj",
    "IVF Team in Prayagraj",
    "Fertility Specialists in Prayagraj",
    "Infertility Doctors in Prayagraj",
    "Arpit Test Tube Baby Centre Doctors",
    "Dr. Vandana Bansal IVF Specialist",
  ],

  alternates: {
    canonical: "https://arpitivf.com/our-ivf-team",
  },

  openGraph: {
    title:
      "Our IVF Team | Experienced Fertility Doctors in Prayagraj",

    description:
      "Meet the doctors and medical professionals at Arpit Test Tube Baby Centre, Prayagraj, dedicated to fertility care and infertility treatment.",

    url: "https://arpitivf.com/our-ivf-team",
    siteName: "Arpit Test Tube Baby Centre",
    type: "website",

    images: [
      {
        url: "https://arpitivf.com/images/og/our-ivf-team.jpg",
        width: 1200,
        height: 630,
        alt: "IVF Doctors and Medical Team at Arpit Test Tube Baby Centre",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "Our IVF Team | Fertility Doctors in Prayagraj",
    description:
      "Meet the medical team at Arpit Test Tube Baby Centre, Prayagraj.",
    images: [
      "https://arpitivf.com/images/og/our-ivf-team.jpg",
    ],
  },

  robots: {
    index: true,
    follow: true,
  },
};



export default function OurTeam() {
  return (
    <main className="overflow-hidden bg-white text-gray-800">

      <IVFTeamClient />
    </main>
  );
}
