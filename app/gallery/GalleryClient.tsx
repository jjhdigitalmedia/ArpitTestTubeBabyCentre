"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";

// import A from "/images/Gallery/AwardsPhotos/A.jpg";
const A = "/images/Gallery/AwardsPhotos/A.jpg"
const B ="/images/Gallery/AwardsPhotos/B.jpg";
const C ="/images/Gallery/AwardsPhotos/C.jpg";
const D ="/images/Gallery/AwardsPhotos/D.jpg";
const E ="/images/Gallery/AwardsPhotos/E.jpg";
const F ="/images/Gallery/AwardsPhotos/F.jpg";
const G ="/images/Gallery/AwardsPhotos/G.jpg";
const H ="/images/Gallery/AwardsPhotos/H.jpeg";
const I ="/images/Gallery/AwardsPhotos/I.jpeg";
const J ="/images/Gallery/AwardsPhotos/J.jpg";
const K ="/images/Gallery/AwardsPhotos/K.jpg";

const OldA = "/images/gallery/Old/OldA.jpg";
const OldB = "/images/gallery/Old/OldB.jpg";
const OldC = "/images/gallery/Old/OldC.jpeg";
const OldD = "/images/gallery/Old/OldD.jpeg";

const IVFFoundationA = "/images/gallery/IVFFoundationDay/IVFFoundationA.jpg";
const IVFFoundationB = "/images/gallery/IVFFoundationDay/IVFFoundationB.jpg";
const IVFFoundationC = "/images/gallery/IVFFoundationDay/IVFFoundationC.jpg";
const IVFFoundationD = "/images/gallery/IVFFoundationDay/IVFFoundationD.jpg";
const IVFFoundationE = "/images/gallery/IVFFoundationDay/IVFFoundationE.jpg";
const IVFFoundationF = "/images/gallery/IVFFoundationDay/IVFFoundationF.jpg";
const IVFFoundationG = "/images/gallery/IVFFoundationDay/IVFFoundationG.jpg";
const IVFFoundationH = "/images/gallery/IVFFoundationDay/IVFFoundationH.jpg";
const IVFFoundationI = "/images/gallery/IVFFoundationDay/IVFFoundationI.jpg";
const IVFFoundationJ = "/images/gallery/IVFFoundationDay/IVFFoundationJ.jpg";
const IVFFoundationK = "/images/gallery/IVFFoundationDay/IVFFoundationK.jpg";
const IVFFoundationL = "/images/gallery/IVFFoundationDay/IVFFoundationL.jpg";
const IVFFoundationM = "/images/gallery/IVFFoundationDay/IVFFoundationM.jpg";
const IVFFoundationN = "/images/gallery/IVFFoundationDay/IVFFoundationN.jpg";
const IVFFoundationO = "/images/gallery/IVFFoundationDay/IVFFoundationO.jpg";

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

const IVFLabA = "/images/Gallery/IVFLab/IVFLabA.JPG";
const IVFLabB = "/images/Gallery/IVFLab/IVFLabB.jpg";
const IVFLabC = "/images/Gallery/IVFLab/IVFLabC.png";
const IVFLabD = "/images/Gallery/IVFLab/IVFLabD.jpg";
const IVFLabE = "/images/Gallery/IVFLab/IVFLabE.jpg";
const IVFLabF = "/images/Gallery/IVFLab/IVFLabF.jpg";
const IVFLabG = "/images/Gallery/IVFLab/IVFLabG.jpg";
const IVFLabH = "/images/Gallery/IVFLab/IVFLabH.png";
const IVFLabI = "/images/Gallery/IVFLab/IVFLabI.jpg";


// import IVFLabA from "/images/Gallery/IVFLab/IVFLabA.JPG";
// const IVFLabB = "/images/Gallery/IVFLab/IVFLabB.jpg";
// const IVFLabC = "/images/Gallery/IVFLab/IVFLabC.png";
// const IVFLabD = "/images/Gallery/IVFLab/IVFLabD.jpg";
// const IVFLabE = "/images/Gallery/IVFLab/IVFLabE.jpg";
// const IVFLabF = "/images/Gallery/IVFLab/IVFLabF.jpg";
// const IVFLabG = "/images/Gallery/IVFLab/IVFLabG.jpg";
// const IVFLabH = "/images/Gallery/IVFLab/IVFLabH.png";
// const IVFLabI = "/images/Gallery/IVFLab/IVFLabI.jpg";



const HospitalA = "/images/gallery/HospitalClinic/HospitalA.jpeg";
const HospitalB = "/images/gallery/HospitalClinic/HospitalB.jpeg";
const HospitalC = "/images/gallery/HospitalClinic/HospitalC.jpg";
const HospitalD = "/images/gallery/HospitalClinic/HospitalD.jpg";
const HospitalE = "/images/gallery/HospitalClinic/HospitalE.jpg";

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
  { id: 1, src: A, category: "Awards & Felicitations", title: "" },
  { id: 2, src: B, category: "Awards & Felicitations", title: "" },
  { id: 3, src: C, category: "Awards & Felicitations", title: "" },
  { id: 4, src: D, category: "Awards & Felicitations", title: "" },
  { id: 5, src: E, category: "Awards & Felicitations", title: "" },
  { id: 6, src: F, category: "Awards & Felicitations", title: "" },
  { id: 7, src: G, category: "Awards & Felicitations", title: "" },
  { id: 8, src: H, category: "Awards & Felicitations", title: "" },
  { id: 9, src: I, category: "Awards & Felicitations", title: "" },
  { id: 10, src: J, category: "Awards & Felicitations", title: "" },
  { id: 11, src: K, category: "Awards & Felicitations", title: "" },

  { id: 12, src: IVFLabA, category: "IVF Lab", title: "" },
  { id: 13, src: IVFLabB, category: "IVF Lab", title: "" },
  { id: 14, src: IVFLabC, category: "IVF Lab", title: "" },
  { id: 15, src: IVFLabD, category: "IVF Lab", title: "" },
  { id: 16, src: IVFLabE, category: "IVF Lab", title: "" },
  { id: 17, src: IVFLabF, category: "IVF Lab", title: "" },
  { id: 18, src: IVFLabG, category: "IVF Lab", title: "" },
  { id: 19, src: IVFLabH, category: "IVF Lab", title: "" },
  { id: 20, src: IVFLabI, category: "IVF Lab", title: "" },

    { id: 34, src: HospitalA, category: "Hospital", title: "" },
    { id: 35, src: HospitalB, category: "Hospital", title: "" },
    { id: 36, src: HospitalC, category: "Hospital", title: "" },
    { id: 37, src: HospitalD, category: "Hospital", title: "" },
    { id: 38, src: HospitalE, category: "Hospital", title: "" },

    { id: 39, src: OldA, category: "Old", title: "" },
    { id: 40, src: OldB, category: "Old", title: "" },
    { id: 41, src: OldC, category: "Old", title: "" },
    { id: 42, src: OldD, category: "Old", title: "" },

    { id: 42, src: IVFFoundationA, category: "Arpit IVF Foundation Day 2026", title: "" },
    { id: 42, src: IVFFoundationB, category: "Arpit IVF Foundation Day 2026", title: "" },
    { id: 42, src: IVFFoundationC, category: "Arpit IVF Foundation Day 2026", title: "" },
    { id: 42, src: IVFFoundationD, category: "Arpit IVF Foundation Day 2026", title: "" },
    { id: 42, src: IVFFoundationE, category: "Arpit IVF Foundation Day 2026", title: "" },
    { id: 42, src: IVFFoundationF, category: "Arpit IVF Foundation Day 2026", title: "" },
    { id: 42, src: IVFFoundationG, category: "Arpit IVF Foundation Day 2026", title: "" },
    { id: 42, src: IVFFoundationH, category: "Arpit IVF Foundation Day 2026", title: "" },
    { id: 42, src: IVFFoundationI, category: "Arpit IVF Foundation Day 2026", title: "" },
    { id: 42, src: IVFFoundationJ, category: "Arpit IVF Foundation Day 2026", title: "" },
    { id: 42, src: IVFFoundationK, category: "Arpit IVF Foundation Day 2026", title: "" },
    { id: 42, src: IVFFoundationL, category: "Arpit IVF Foundation Day 2026", title: "" },
    { id: 42, src: IVFFoundationM, category: "Arpit IVF Foundation Day 2026", title: "" },
    { id: 42, src: IVFFoundationN, category: "Arpit IVF Foundation Day 2026", title: "" },
    { id: 42, src: IVFFoundationO, category: "Arpit IVF Foundation Day 2026", title: "" },

  //   { id: 43, src: SocialActB, category: "Social Activities", title: "" },
  //   { id: 44, src: SocialActA, category: "Social Activities", title: "" },
];



const categories = [
  "All",
  "Hospital",
  "Awards & Felicitations",
  "Arpit IVF Foundation Day 2026",
  "IVF Lab",
  "Old",
  "Annual Function Arpit IVF",
];

export default function GalleryClient() {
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
              key={index}
              onClick={() => setSelected(item)}
              className="group relative mb-5 block w-full overflow-hidden rounded-2xl border-[1px] border-gray-300 bg-white text-left shadow-md ring-1 ring-slate-200/70 transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl"
              style={{ animationDelay: `${index * 70}ms` }}
            >
              <Image
                // src="/DrVandanaPic.jpg"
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
