
import type { Metadata } from "next";
import HSGSSGClient from "./HSGSSGClient";

export const metadata: Metadata = {
  title:
    "HSG & SSG Test in Prayagraj | Fallopian Tube Evaluation – Arpit IVF",

  description:
    "Learn about Hysterosalpingography (HSG) and Sonosalpingography (SSG) at Arpit Test Tube Baby Centre, Prayagraj. Explore these diagnostic tests for evaluating fallopian tube patency and identifying possible causes of infertility.",

  keywords: [
    "HSG & SSG Test in Prayagraj",
    "Hysterosalpingography Test in Prayagraj",
    "Sonosalpingography Test in Prayagraj",
    "HSG Test for Infertility",
    "SSG Test for Fallopian Tubes",
    "Fallopian Tube Patency Test",
    "Infertility Diagnosis in Prayagraj",
    "Arpit Test Tube Baby Centre",
  ],

  alternates: {
    canonical:
      "https://arpitivf.com/fertility-tests/hysterosalpingography-sonosalpingography",
  },

  openGraph: {
    title:
      "HSG & SSG Test in Prayagraj | Fallopian Tube Evaluation – Arpit IVF",

    description:
      "Explore HSG and SSG diagnostic tests for evaluating fallopian tubes and investigating infertility at Arpit Test Tube Baby Centre, Prayagraj.",

    url:
      "https://arpitivf.com/fertility-tests/hysterosalpingography-sonosalpingography",

    siteName: "Arpit Test Tube Baby Centre",
    type: "website",

    images: [
      {
        url: "https://arpitivf.com/images/og/hsg-ssg.jpg",
        width: 1200,
        height: 630,
        alt: "HSG and SSG Tests at Arpit Test Tube Baby Centre, Prayagraj",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "HSG & SSG Test in Prayagraj | Arpit IVF Centre",

    description:
      "Learn about HSG and SSG tests for fallopian tube evaluation and infertility diagnosis.",

    images: [
      "https://arpitivf.com/images/og/hsg-ssg.jpg",
    ],
  },

  robots: {
    index: true,
    follow: true,
  },
};


const HSGSSG = () => {

  return (
    <>
      <div className="bg-white text-gray-800">
        <HSGSSGClient />
      </div>
    </>
  );
};

export default HSGSSG;
