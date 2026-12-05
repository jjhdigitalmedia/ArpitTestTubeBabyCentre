'use client'
import Image from "next/image";

const newspaperImages = [
  "/images/NewsPapers/A.jpg",
  "/images/NewsPapers/B.jpg",
  "/images/NewsPapers/C.jpg",
  "/images/NewsPapers/D.jpg",
  "/images/NewsPapers/E.jpg",
  "/images/NewsPapers/F.jpg",
  "/images/NewsPapers/G.jpg",
  "/images/NewsPapers/H.jpg",
  "/images/NewsPapers/I.jpg",
  "/images/NewsPapers/J.jpg",
  "/images/NewsPapers/K.jpg",
  "/images/NewsPapers/L.jpg",
  "/images/NewsPapers/M.jpg",
  "/images/NewsPapers/N.jpg",
  "/images/NewsPapers/O.jpg",
];

export default function InNewsClient() {
  return (
    <main className="min-h-screen bg-[#faf9f8]">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-rose-100 bg-white">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-rose-100/50 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-amber-100/40 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 py-16 text-center sm:px-8 sm:py-20 md:py-24">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-rose-200 bg-rose-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-rose-700">
            Our Achievements
          </span>

          <h1 className="text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl md:text-5xl">
            Recognition &{" "}
            <span className="text-rose-700">Media Coverage</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-600 sm:text-base">
            A collection of newspaper features and media coverage
            highlighting our journey, achievements, and contributions
            to healthcare.
          </p>

          <div className="mx-auto mt-8 h-1 w-16 rounded-full bg-rose-600" />
        </div>
      </section>

      {/* Newspaper Gallery */}
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-rose-700">
              In The News
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-gray-900 sm:text-3xl">
              Press & Publications
            </h2>
          </div>

          <p className="text-sm text-gray-500">
            {newspaperImages.length} media features
          </p>
        </div>

        <div className="columns-1 gap-6 sm:columns-2 lg:columns-3">
          {newspaperImages.map((image, index) => (
            <figure
              key={image}
              className="mb-6 break-inside-avoid overflow-hidden rounded-xl border border-gray-200 bg-white p-2 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative overflow-hidden rounded-lg bg-gray-50">
                <Image
                  src={image}
                  alt={`Arpit Test Tube Baby Centre newspaper coverage ${index + 1}`}
                  width={1200}
                  height={1600}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="h-auto w-full object-contain transition duration-500 hover:scale-[1.02]"
                />
              </div>

              <figcaption className="flex items-center justify-between px-2 py-3">
                <span className="text-xs font-medium tracking-wide text-gray-500">
                  PRESS COVERAGE
                </span>
                <span className="text-xs font-semibold text-rose-700">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </main>
  );
}
