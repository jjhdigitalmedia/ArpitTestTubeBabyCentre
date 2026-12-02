"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";

import type { Metadata } from "next";

const SITE_URL = "https://YOUR-DOMAIN.in";



// import A from "/images/gallery/AwardsPhotos/A.jpg";
// import B from "/images/gallery/AwardsPhotos/B.jpg";
// import C from "/images/gallery/AwardsPhotos/C.jpg";
// import D from "/images/gallery/AwardsPhotos/D.jpg";
// import E from "/images/gallery/AwardsPhotos/E.jpg";
// import F from "/images/gallery/AwardsPhotos/F.jpg";
// import H from "/images/gallery/AwardsPhotos/H.jpeg";
// import I from "/images/gallery/AwardsPhotos/I.jpeg";
// import J from "/images/gallery/AwardsPhotos/J.jpg";
// import K from "/images/gallery/AwardsPhotos/K.jpg";

// import G from "/images/gallery/AwardsPhotos/G.jpg";

// import OldA from "/images/gallery/Old/OldA.jpg";
// import OldB from "/images/gallery/Old/OldB.jpg";
// import OldC from "/images/gallery/Old/OldC.jpeg";
// import OldD from "/images/gallery/Old/OldD.jpeg";

// import OTA from "/images/gallery/OT/OTA.jpg";
// import OTB from "/images/gallery/OT/OTB.png";
// import OTC from "/images/gallery/OT/OTC.jpeg";

// import ConferenceA from "/images/gallery/EventsConferences/ConferenceA.jpg";
// import ConferenceB from "/images/gallery/EventsConferences/ConferenceB.jpg";
// import ConferenceC from "/images/gallery/EventsConferences/ConferenceC.jpg";
// import ConferenceD from "/images/gallery/EventsConferences/ConferenceD.jpg";
// import ConferenceE from "/images/gallery/EventsConferences/ConferenceE.png";
// import ConferenceF from "/images/gallery/EventsConferences/ConferenceF.jpg";
// import ConferenceG from "/images/gallery/EventsConferences/ConferenceG.jpg";
// import ConferenceH from "/images/gallery/EventsConferences/ConferenceH.jpeg";
// import ConferenceI from "/images/gallery/EventsConferences/ConferenceI.jpeg";
// import ConferenceJ from "/images/gallery/EventsConferences/ConferenceJ.jpg";

const IVFLabA = "/images/gallery/IVFLab/IVFLabA.jpg";
const IVFLabB = "/images/gallery/IVFLab/IVFLabB.jpg";
const IVFLabC = "/images/gallery/IVFLab/IVFLabC.png";
const IVFLabD = "/images/gallery/IVFLab/IVFLabD.jpg";
const IVFLabE = "/images/gallery/IVFLab/IVFLabE.jpg";
const IVFLabF = "/images/gallery/IVFLab/IVFLabF.jpg";
const IVFLabG = "/images/gallery/IVFLab/IVFLabG.jpg";
const IVFLabH = "/images/gallery/IVFLab/IVFLabH.png";
const IVFLabI = "/images/gallery/IVFLab/IVFLabI.jpg";

// import HospitalA from "/images/gallery/HospitalClinic/HospitalA.jpeg";
// import HospitalB from "/images/gallery/HospitalClinic/HospitalB.jpeg";
// import HospitalC from "/images/gallery/HospitalClinic/HospitalC.jpg";
// import HospitalD from "/images/gallery/HospitalClinic/HospitalD.jpg";
// import HospitalE from "/images/gallery/HospitalClinic/HospitalE.jpg";

// import SocialActA from "/images/gallery/SocialActivities/SocialActA.jpg";
// import SocialActB from "/images/gallery/SocialActivities/SocialActB.jpg";

// import DrVandanaCollage from "/images/gallery/DrVandanaCollage.png";


type GalleryItem = {
  id: number;
  src: string;
  category: string;
  title: string;
};

const galleryItems: GalleryItem[] = [
  //   { id: 1, src: A, category: "Awards & Felicitations", title: "" },
  //   { id: 2, src: B, category: "Awards & Felicitations", title: "" },
  //   { id: 3, src: C, category: "Awards & Felicitations", title: "" },
  //   { id: 4, src: D, category: "Awards & Felicitations", title: "" },
  //   { id: 5, src: E, category: "Awards & Felicitations", title: "" },
  //   { id: 6, src: F, category: "Awards & Felicitations", title: "" },
  //   { id: 8, src: H, category: "Awards & Felicitations", title: "" },
  //   { id: 9, src: I, category: "Awards & Felicitations", title: "" },
  //   { id: 10, src: J, category: "Awards & Felicitations", title: "" },
  //   { id: 11, src: K, category: "Awards & Felicitations", title: "" },
  //   // { id: 7, src: G, category: "Awards & Felicitations", title: "" },

  { id: 12, src: IVFLabA, category: "IVF Lab", title: "" },
  { id: 13, src: IVFLabB, category: "IVF Lab", title: "" },
  { id: 14, src: IVFLabC, category: "IVF Lab", title: "" },
  { id: 15, src: IVFLabD, category: "IVF Lab", title: "" },
  { id: 16, src: IVFLabE, category: "IVF Lab", title: "" },
  { id: 17, src: IVFLabF, category: "IVF Lab", title: "" },
  { id: 18, src: IVFLabG, category: "IVF Lab", title: "" },
  { id: 19, src: IVFLabH, category: "IVF Lab", title: "" },
  { id: 20, src: IVFLabI, category: "IVF Lab", title: "" },

  //   { id: 21, src: OTA, category: "OT", title: "" },
  //   { id: 22, src: OTB, category: "OT", title: "" },
  //   { id: 23, src: OTC, category: "OT", title: "" },

  //   { id: 24, src: ConferenceA, category: "Events & Conferences", title: "" },
  //   { id: 25, src: ConferenceB, category: "Events & Conferences", title: "" },
  //   { id: 26, src: ConferenceC, category: "Events & Conferences", title: "" },
  //   { id: 27, src: ConferenceD, category: "Events & Conferences", title: "" },
  //   { id: 28, src: ConferenceE, category: "Events & Conferences", title: "" },
  //   { id: 29, src: ConferenceF, category: "Events & Conferences", title: "" },
  //   { id: 30, src: ConferenceG, category: "Events & Conferences", title: "" },
  //   { id: 31, src: ConferenceH, category: "Events & Conferences", title: "" },
  //   { id: 32, src: ConferenceI, category: "Events & Conferences", title: "" },
  //   { id: 33, src: ConferenceJ, category: "Events & Conferences", title: "" },

  //   { id: 34, src: HospitalA, category: "Hospital", title: "" },
  //   { id: 35, src: HospitalB, category: "Hospital", title: "" },
  //   { id: 36, src: HospitalC, category: "Hospital", title: "" },
  //   { id: 37, src: HospitalD, category: "Hospital", title: "" },
  //   { id: 38, src: HospitalE, category: "Hospital", title: "" },

  //   { id: 39, src: OldA, category: "Old", title: "" },
  //   { id: 40, src: OldB, category: "Old", title: "" },
  //   { id: 41, src: OldC, category: "Old", title: "" },
  //   { id: 42, src: OldD, category: "Old", title: "" },

  //   { id: 43, src: SocialActB, category: "Social Activities", title: "" },
  //   { id: 44, src: SocialActA, category: "Social Activities", title: "" },
];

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


const categories = [
  "All",
  "Hospital",
  "Awards & Felicitations",
  "IVF Lab",
  "Old",
  "Events & Conferences",
  "Annual Function Arpit IVF",
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  const filteredItems = useMemo(
    () =>
      activeCategory === "All"
        ? galleryItems
        : galleryItems.filter((item) => item.category === activeCategory),
    [activeCategory],
  );

  const sortedItems = [...filteredItems].sort((a, b) => b.id - a.id);

  const openNext = (direction: number) => {
    if (!selected || filteredItems.length === 0) return;
    const currentIndex = filteredItems.findIndex(
      (item) => item.id === selected.id,
    );
    const nextIndex =
      (currentIndex + direction + filteredItems.length) % filteredItems.length;
    setSelected(filteredItems[nextIndex]);
  };

  return (
    <main className="min-h-screen bg-[#f1f1f1] text-slate-900">

      {/* Hero */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(gallerySchema).replace(/</g, "\\u003c"),
        }}
      />

      <section className="relative overflow-hidden bg-white">
        <div className="mx-auto flex w-11/12 flex-wrap px-5 py-20 sm:px-8 md:w-4/5 lg:px-12 lg:py-28">
          <div className="mx-w my-10 text-center md:my-40 md:mr-20">
            <p className="mx-auto mb-3 flex w-fit items-center gap-3 text-sm font-semibold uppercase tracking-[0.28em] text-pink-950">
              {/* <span className="h-px w-10 bg-pink-800" /> */}
              Dr. Vandana Bansal
              {/* <span className="h-px w-10 bg-pink-800" /> */}
            </p>
            <h1 className="text-center text-4xl font-semibold leading-tight tracking-tight text-gray-800 sm:text-5xl lg:text-6xl">
              A glimpse into our
              <span className="block text-pink-800">journey of care</span>
            </h1>
            <p className="mt-6 text-center text-base leading-7 text-pink-900 sm:text-lg">
              Explore moments from clinical practice, professional events,
              conferences and achievements.
            </p>
          </div>
          {/* <div className="mx-auto">
            <img src={DrVandanaCollage} className="w-96 rounded-xl" alt="" />
          </div> */}
        </div>
      </section>

      {/* Gallery */}
      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
        {/* Filters */}
        <div className="mb-10 flex flex-wrap items-center gap-2">
          {categories.map((category) => {
            const active = activeCategory === category;

            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full border-[1px] border-pink-800 px-5 py-2.5 text-sm font-medium transition-all duration-300 ${active
                  ? "border-pink-800 bg-pink-800 text-white shadow-lg shadow-pink-900/15"
                  : "border-slate-300 bg-white text-slate-600 hover:border-pink-200 hover:text-pink-800"
                  }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Responsive masonry-style grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {sortedItems.map((item, index) => (
            <button
              key={item.id}
              onClick={() => setSelected(item)}
              className="group relative mb-5 block w-full overflow-hidden rounded-2xl border-[1px] border-gray-300 bg-white text-left shadow-md ring-1 ring-slate-200/70 transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl"
              style={{ animationDelay: `${index * 70}ms` }}
            >
              <Image
                src={item.src}
                alt={item.title || item.category}
                width={1200}
                height={900}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="h-auto w-full object-contain transition duration-700 ease-out group-hover:scale-[1.035]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-pink-950/85 via-pink-950/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              <div className="absolute inset-x-0 bottom-0 translate-y-3 p-5 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-pink-200">
                  {item.category}
                </span>
                <h2 className="mt-1 text-lg font-medium text-white">
                  {item.title}
                </h2>
              </div>
              <span className="absolute right-4 top-4 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-white/90 text-pink-900 opacity-0 shadow-lg transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path d="m15 3 6 6m0-6-6 6M21 3l-9 9" />
                  <path d="M13 5H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6" />
                </svg>
              </span>
            </button>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="rounded-2xl bg-white px-6 py-16 text-center shadow-sm">
            <p className="text-slate-500">
              No images found in this category.
            </p>
          </div>
        )}
      </section>

      {/* Lightbox */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/95 p-4 backdrop-blur-sm"
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Gallery image preview"
        >
          <button
            onClick={() => setSelected(null)}
            className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
            aria-label="Close"
          >
            <span className="text-2xl leading-none">×</span>
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              openNext(-1);
            }}
            className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 sm:left-6"
            aria-label="Previous image"
          >
            ←
          </button>

          <div
            className="relative max-h-[90vh] max-w-6xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={selected.src}
              alt={selected.title || selected.category}
              width={1600}
              height={1200}
              sizes="(max-width: 768px) 95vw, 80vw"
              className="max-h-[78vh] w-auto max-w-full rounded-xl object-contain shadow-2xl"
            />
            <div className="mt-4 text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-pink-300">
                {selected.category}
              </p>
              <p className="mt-1 text-lg font-medium text-white">
                {selected.title}
              </p>
            </div>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              openNext(1);
            }}
            className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 sm:right-6"
            aria-label="Next image"
          >
            →
          </button>
        </div>
      )}
    </main>
  );
}
