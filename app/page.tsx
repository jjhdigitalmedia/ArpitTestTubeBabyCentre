import Image from "next/image";
import Hero from "./Components/Hero";
import About from "./Components/About";
import IVFTeamHome from "./Components/IVFTeamHome";
import Treatements from "./Components/Treatments";
import BookAppointmentHome from "./Components/BookAppointmentHome";
import Faq from "./Components/Faq";
import Youtube from "./Components/Youtube";
import GoogleReviews from "./Components/GoogleReview";



import type { Metadata } from "next";

const SITE_URL = "https://YOUR-DOMAIN.in";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title:
    "Best IVF Centre in Prayagraj | Infertility Specialist",

  description:
    "Looking for the best IVF centre in Prayagraj? Consult Dr. Vandana Bansal at Arpit Test Tube Baby Centre for IVF, ICSI, IUI and advanced infertility treatments.",

  keywords: [
    "Best IVF Centre in Prayagraj",
    "Infertility Specialist in Prayagraj",
    "IVF Treatment in Prayagraj",
    "Test Tube Baby Centre in Prayagraj",
    "IVF Doctor in Prayagraj",
    "Infertility Treatment in Prayagraj",
    "ICSI Treatment",
    "IUI Treatment",
    "Female Infertility Treatment",
    "Male Infertility Treatment",
    "Fertility Centre in Prayagraj",
  ],

  authors: [
    { name: "Dr. Vandana Bansal" },
  ],

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  publisher: "Arpit Test Tube Baby Centre",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title:
      "Best IVF Centre in Prayagraj | Arpit Test Tube Baby Centre",

    description:
      "Get expert IVF and infertility care in Prayagraj with Dr. Vandana Bansal. Explore IVF, ICSI, IUI and advanced fertility treatments.",

    url: SITE_URL,
    siteName: "Arpit Test Tube Baby Centre",
    locale: "en_IN",
    type: "website",

    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Arpit Test Tube Baby Centre - IVF and Infertility Treatment",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "Best IVF Centre in Prayagraj | Arpit Test Tube Baby Centre",
    description:
      "Consult Dr. Vandana Bansal for IVF and advanced infertility treatments in Prayagraj.",
    images: ["/og-image.jpg"],
  },
};



export const homeSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "MedicalClinic",
      "@id": `${SITE_URL}/#clinic`,
      name: "Arpit Test Tube Baby Centre",
      alternateName: "Jeevan Jyoti Hospital, Arpit Test Tube Baby Centre",
      url: SITE_URL,
      description:
        "Arpit Test Tube Baby Centre provides IVF, ICSI, IUI and advanced infertility diagnosis and treatment in Prayagraj, Uttar Pradesh.",

      address: {
        "@type": "PostalAddress",
        addressLocality: "Prayagraj",
        addressRegion: "Uttar Pradesh",
        addressCountry: "IN",
      },

      areaServed: {
        "@type": "City",
        name: "Prayagraj",
      },

      availableService: [
        {
          "@type": "MedicalProcedure",
          name: "In Vitro Fertilization (IVF)",
          url: `${SITE_URL}/infertility-treatments/in-vitro-fertilization-ivf-treatment`,
        },
        {
          "@type": "MedicalProcedure",
          name: "Intracytoplasmic Sperm Injection (ICSI)",
          url: `${SITE_URL}/infertility-treatments/intracytoplasmic-sperm-injection`,
        },
        {
          "@type": "MedicalProcedure",
          name: "Intrauterine Insemination (IUI)",
          url: `${SITE_URL}/infertility-treatments/intrauterine-insemination`,
        },
        {
          "@type": "MedicalProcedure",
          name: "Ovulation Induction",
          url: `${SITE_URL}/infertility-treatments/ovulation-induction`,
        },
        {
          "@type": "MedicalProcedure",
          name: "Blastocyst Transfer",
          url: `${SITE_URL}/infertility-treatments/blastocyst-transfer`,
        },
        {
          "@type": "MedicalProcedure",
          name: "Laser Assisted Hatching",
          url: `${SITE_URL}/infertility-treatments/laser-assisted-hatching`,
        },
        {
          "@type": "MedicalProcedure",
          name: "IMSI Treatment",
          url: `${SITE_URL}/infertility-treatments/intracytoplasmic-morphologically-selected-sperm-Injection`,
        },
        {
          "@type": "MedicalProcedure",
          name: "Hormonal Analysis",
          url: `${SITE_URL}/fertility-tests/hormonal-analysis`,
        },
        {
          "@type": "MedicalProcedure",
          name: "3D & 4D Ultrasound and Colour Doppler",
          url: `${SITE_URL}/fertility-tests/3d-4d-ultrasound-and-colour-doppler`,
        },
        {
          "@type": "MedicalProcedure",
          name: "HSG & Sono Salpinography",
          url: `${SITE_URL}/fertility-tests/hysterosalpingography-sonosalpingography`,
        },
        {
          "@type": "MedicalProcedure",
          name: "AI Assisted Semen Analysis",
          url: `${SITE_URL}/fertility-tests/ai-semen-analysis`,
        },
        {
          "@type": "MedicalProcedure",
          name: "MESA",
          url: `${SITE_URL}/fertility-tests/microsurgical-epididymal-sperm-aspiration`,
        },
        {
          "@type": "MedicalProcedure",
          name: "TESA",
          url: `${SITE_URL}/fertility-tests/testicular-sperm-aspiration`,
        },
        {
          "@type": "MedicalProcedure",
          name: "Semen Cryopreservation",
          url: `${SITE_URL}/infertility-treatments/semen-cryopreservation-sperm-freezing`,
        },
        {
          "@type": "MedicalProcedure",
          name: "Oocyte Cryopreservation",
          url: `${SITE_URL}/infertility-treatments/oocyte-cryopreservation-egg-freezing`,
        },
        {
          "@type": "MedicalProcedure",
          name: "Embryo Banking",
          url: `${SITE_URL}/infertility-treatments/embryo-bank`,
        },
        {
          "@type": "MedicalProcedure",
          name: "Embryo Donation",
          url: `${SITE_URL}/infertility-treatments/embryo-donor`,
        },
        {
          "@type": "MedicalProcedure",
          name: "Oocyte Donation",
          url: `${SITE_URL}/infertility-treatments/oocyte-donor`,
        },
        {
          "@type": "MedicalProcedure",
          name: "PRP Treatment for Endometrium & Ovary",
          url: `${SITE_URL}/fertility-tests/platelet-rich-plasma-prp`,
        },
      ],

      employee: {
        "@id": `${SITE_URL}/#doctor`,
      },
    },

    {
      "@type": "Person",
      "@id": `${SITE_URL}/#doctor`,
      name: "Dr. Vandana Bansal",
      jobTitle: "IVF & Infertility Specialist",
      worksFor: {
        "@id": `${SITE_URL}/#clinic`,
      },
    },

    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Arpit Test Tube Baby Centre",
      publisher: {
        "@id": `${SITE_URL}/#clinic`,
      },
      inLanguage: "en-IN",
    },
  ],
};



export default function Home() {


  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <Hero/>
      <Treatements/>
      <About/>
      <IVFTeamHome/>
      <Youtube/>
      <GoogleReviews/>
      <BookAppointmentHome/>
      <Faq/>

    </div>
  );
}
