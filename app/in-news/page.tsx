
import type { Metadata } from "next";
import InNewsClient from "./InNewsClient";

export const metadata: Metadata = {
  title:
    "Arpit Test Tube Baby Centre in News | Media Coverage Prayagraj",

  description:
    "Explore the latest news, media coverage, newspaper features and press releases about Arpit Test Tube Baby Centre and its healthcare initiatives in Prayagraj.",

  keywords: [
    "Arpit Test Tube Baby Centre in News",
    "Arpit IVF Centre News",
    "Arpit Test Tube Baby Centre Media Coverage",
    "IVF Centre News in Prayagraj",
    "Arpit IVF Press Releases",
    "Dr. Vandana Bansal News",
  ],

  alternates: {
    canonical: "https://arpitivf.com/in-news",
  },

  openGraph: {
    title:
      "Arpit Test Tube Baby Centre in News | Media Coverage Prayagraj",

    description:
      "Explore newspaper coverage, media features and press releases about Arpit Test Tube Baby Centre, Prayagraj.",

    url: "https://arpitivf.com/in-news",
    siteName: "Arpit Test Tube Baby Centre",
    type: "website",

    images: [
      {
        url: "https://arpitivf.com/images/og/in-news.jpg",
        width: 1200,
        height: 630,
        alt: "Arpit Test Tube Baby Centre - In News",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "Arpit Test Tube Baby Centre in News | Media Coverage",
    description:
      "Read news coverage, media features and press releases about Arpit Test Tube Baby Centre.",
    images: [
      "https://arpitivf.com/images/og/in-news.jpg",
    ],
  },

  robots: {
    index: true,
    follow: true,
  },
};


export default function page() {
  return (
    <main className="min-h-screen bg-[#faf9f8]">
      <InNewsClient />
    </main>
  );
}
