
import type { Metadata } from "next";
import Ultrasound3D4DClient from "./Ultrasound3D4DClient";

export const metadata: Metadata = {
  title:
    "3D & 4D Ultrasound with Colour Doppler in Prayagraj | Arpit IVF",

  description:
    "Explore 3D and 4D ultrasound with Colour Doppler at Arpit Test Tube Baby Centre, Prayagraj. Learn about advanced ultrasound imaging, fetal assessment and blood flow evaluation.",

  keywords: [
    "3D 4D Ultrasound with Colour Doppler in Prayagraj",
    "3D Ultrasound in Prayagraj",
    "4D Ultrasound Scan",
    "Colour Doppler Ultrasound",
    "Pregnancy Ultrasound Scan",
    "Fetal Ultrasound Imaging",
    "Arpit Test Tube Baby Centre",
  ],

  alternates: {
    canonical:
      "https://arpitivf.com/fertility-tests/3d-4d-ultrasound-and-colour-doppler",
  },

  openGraph: {
    title:
      "3D & 4D Ultrasound with Colour Doppler in Prayagraj | Arpit IVF",

    description:
      "Discover 3D and 4D ultrasound imaging and Colour Doppler services at Arpit Test Tube Baby Centre, Prayagraj.",

    url:
      "https://arpitivf.com/fertility-tests/3d-4d-ultrasound-and-colour-doppler",

    siteName: "Arpit Test Tube Baby Centre",
    type: "website",

    images: [
      {
        url: "https://arpitivf.com/images/og/3d-4d-ultrasound.jpg",
        width: 1200,
        height: 630,
        alt: "3D 4D Ultrasound and Colour Doppler at Arpit IVF Centre",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "3D & 4D Ultrasound with Colour Doppler | Arpit IVF",

    description:
      "Learn about advanced ultrasound imaging and Colour Doppler services in Prayagraj.",

    images: [
      "https://arpitivf.com/images/og/3d-4d-ultrasound.jpg",
    ],
  },

  robots: {
    index: true,
    follow: true,
  },
};


const UltrasoundColourDoppler3D4D = () => {


  return (
    <>
<div className="bg-white text-gray-800">
        <Ultrasound3D4DClient/>
      </div>
    </>
  );
};

export default UltrasoundColourDoppler3D4D;
