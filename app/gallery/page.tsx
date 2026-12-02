import type { Metadata } from "next";
import GalleryClient from "./GalleryClient";

const SITE_URL = "https://YOUR-DOMAIN.in";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title:
    "IVF Centre Gallery in Prayagraj | Arpit Test Tube Baby Centre",

  description:
    "Explore the gallery of Arpit Test Tube Baby Centre, Prayagraj, featuring our medical team, IVF facilities, laboratory, infrastructure and healthcare activities.",

  keywords: [
    "IVF Centre Gallery in Prayagraj",
    "Arpit Test Tube Baby Centre Photos",
    "IVF Centre Photos Prayagraj",
    "IVF Lab in Prayagraj",
    "IVF Centre Infrastructure",
    "IVF Medical Team Photos",
    "Fertility Centre Gallery",
    "Best IVF Centre in Prayagraj",
    "Infertility Specialist in Prayagraj",
  ],

  authors: [
    { name: "Arpit Test Tube Baby Centre" },
  ],

  publisher: "Arpit Test Tube Baby Centre",

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },

  alternates: {
    canonical: "/gallery",
  },

  openGraph: {
    title:
      "Gallery | Arpit Test Tube Baby Centre, Prayagraj",

    description:
      "Take a look inside Arpit Test Tube Baby Centre through photographs of our doctors, medical team, IVF facilities and healthcare activities.",

    url: `${SITE_URL}/gallery`,
    siteName: "Arpit Test Tube Baby Centre",
    locale: "en_IN",
    type: "website",

    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Arpit Test Tube Baby Centre Gallery",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "Gallery | Arpit Test Tube Baby Centre",
    description:
      "Explore our IVF centre, medical facilities, doctors and healthcare gallery in Prayagraj.",
    images: ["/og-image.jpg"],
  },
};



const gallerySchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${SITE_URL}/gallery#webpage`,
      url: `${SITE_URL}/gallery`,
      name: "Gallery | Arpit Test Tube Baby Centre",
      description:
        "Explore photographs of the medical team, IVF facilities, infrastructure and healthcare activities at Arpit Test Tube Baby Centre, Prayagraj.",

      isPartOf: {
        "@id": `${SITE_URL}/#website`,
      },

      mainEntity: {
        "@id": `${SITE_URL}/gallery#imagegallery`,
      },

      inLanguage: "en-IN",
    },

    {
      "@type": "ImageGallery",
      "@id": `${SITE_URL}/gallery#imagegallery`,
      name: "Arpit Test Tube Baby Centre Photo Gallery",
      description:
        "A collection of photographs showcasing the doctors, medical team, IVF facilities and activities at Arpit Test Tube Baby Centre.",

      url: `${SITE_URL}/gallery`,

      about: {
        "@id": `${SITE_URL}/#clinic`,
      },

      provider: {
        "@id": `${SITE_URL}/#clinic`,
      },
    },
  ],
};


export default function Gallery() {

  return (
    <main className="min-h-screen bg-[#f1f1f1] text-slate-900">

       <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(gallerySchema).replace(/</g, "\\u003c"),
        }}
      />
      <GalleryClient/>
    </main>
  );
}
