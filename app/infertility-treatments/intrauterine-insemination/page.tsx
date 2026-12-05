
import type { Metadata } from "next";
import IUIClient from "./IUIClient";

export const metadata: Metadata = {
  title:
    "IUI Treatment in Prayagraj | Fertility Care – Arpit IVF Centre",

  description:
    "Learn about IUI treatment at Arpit Test Tube Baby Centre, Prayagraj. Explore the Intrauterine Insemination procedure, treatment process and its role in managing infertility.",

  keywords: [
    "IUI Treatment in Prayagraj",
    "IUI Procedure",
    "Intrauterine Insemination",
    "IUI Treatment for Infertility",
    "IUI Fertility Treatment",
    "IUI Centre in Prayagraj",
    "Arpit Test Tube Baby Centre",
  ],

  alternates: {
    canonical: "https://arpitivf.com/infertility-treatments/intrauterine-insemination",
  },

  openGraph: {
    title:
      "IUI Treatment in Prayagraj | Fertility Care – Arpit IVF Centre",

    description:
      "Explore the IUI procedure, treatment process and fertility care at Arpit Test Tube Baby Centre, Prayagraj.",

    url: "https://arpitivf.com/infertility-treatments/intrauterine-insemination",
    siteName: "Arpit Test Tube Baby Centre",
    type: "website",

    images: [
      {
        url: "https://arpitivf.com/images/og/iui-treatment.jpg",
        width: 1200,
        height: 630,
        alt: "IUI Treatment at Arpit Test Tube Baby Centre, Prayagraj",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "IUI Treatment in Prayagraj | Arpit IVF Centre",

    description:
      "Learn about Intrauterine Insemination and its role in infertility treatment.",

    images: [
      "https://arpitivf.com/images/og/iui-treatment.jpg",
    ],
  },

  robots: {
    index: true,
    follow: true,
  },
};

const IuiTreatment = () => {


  return (
    <>
      <main className="overflow-hidden bg-white text-gray-700">

        <IUIClient />
      </main>
    </>
  );
};

export default IuiTreatment;
