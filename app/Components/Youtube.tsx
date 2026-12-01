"use client";

import { useState } from "react";

interface Video {
  id: number;
  title: string;
  description: string;
  youtubeUrl: string;
  thumbnail: string;
}

// Video Data
const videos: Video[] = [
  {
    id: 1,
    title: "Women's Health: Understanding Your Body",
    description: "Learn important insights about women's health, preventive care and maintaining overall well-being.",
    youtubeUrl: "https://youtu.be/FG1jOYQpkR0?si=qCji_HP8C2kGUYOa",
    thumbnail: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=500",
  },
  {
    id: 2,
    title: "Understanding PCOS and Its Symptoms",
    description: "Understand PCOS, its common symptoms and the importance of timely diagnosis.",
    youtubeUrl: "https://youtu.be/Y918ZpY4nVM?si=FNYnzkEB5bS1Vc9m",
    thumbnail: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=500",
  },
  {
    id: 3,
    title: "IVF: Myths and Facts",
    description: "Get a better understanding of IVF treatment and common fertility-related misconceptions.",
    youtubeUrl: "https://youtu.be/Zi14Ih6TVSI?si=QTIdczk2seS7-b9Y",
    thumbnail: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=500",
  },
  {
    id: 4,
    title: "A Guide to Healthy Pregnancy",
    description: "Important tips and guidance for a healthy pregnancy and better maternal care.",
    youtubeUrl: "https://youtu.be/xLqGsBhaqlA?si=qLFW_Dj8w_rtiIVW",
    thumbnail: "https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?w=500",
  },
];

// Extract YouTube Video ID
const getYoutubeEmbedUrl = (url: string): string => {
  try {
    const parsedUrl = new URL(url);
    let videoId = "";

    if (parsedUrl.hostname === "youtu.be" || parsedUrl.hostname === "www.youtu.be") {
      videoId = parsedUrl.pathname.split("/").filter(Boolean)[0] ?? "";
    } else if ([
      "youtube.com",
      "www.youtube.com",
      "m.youtube.com",
      "youtube-nocookie.com",
      "www.youtube-nocookie.com",
    ].includes(parsedUrl.hostname)) {
      videoId =
        parsedUrl.searchParams.get("v") ||
        parsedUrl.pathname.split("/").filter(Boolean).pop() ||
        "";
    }

    if (!/^[a-zA-Z0-9_-]{11}$/.test(videoId)) return "";
    return `https://www.youtube.com/embed/${videoId}`;
  } catch {
    return "";
  }
};

export default function Youtube() {
  const [activeVideo, setActiveVideo] = useState<Video>(videos[0]);
  const embedUrl = getYoutubeEmbedUrl(activeVideo.youtubeUrl);

  return (
    <section className="w-full bg-white py-12 md:py-16">
      <div className="mx-auto max-w-[1450px] px-4 md:px-6">
        {/* Section Heading */}
        <div className="mb-10 text-center md:mb-14">
          <h2 className="text-3xl font-extrabold uppercase tracking-tight text-[#9d174d] sm:text-4xl md:text-5xl">
            Women's Health &amp; Wellness
          </h2>
          <p className="mx-auto mt-4 max-w-4xl text-sm leading-relaxed text-gray-600 md:text-base">
            Explore expert insights, women's health awareness, fertility guidance and informative videos with Dr. Vandana Bansal. Watch and learn about your health at every stage of life.
          </p>
        </div>

        {/* Main Video & Playlist */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.65fr_1fr] lg:gap-7">
          {/* Left: Main Video */}
          <div className="min-w-0">
            <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-black shadow-sm">
              {embedUrl ? (
                <iframe
                  key={activeVideo.id}
                  className="absolute inset-0 h-full w-full"
                  src={embedUrl}
                  title={activeVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center p-5 text-center text-white">
                  Invalid YouTube URL. Please check the video link.
                </div>
              )}
            </div>

            {/* Video Details */}
            <div className="mt-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div className="flex-1">
                <h3 className="text-lg font-bold text-gray-900 md:text-xl">{activeVideo.title}</h3>
                <p className="mt-2 text-sm text-gray-500">Dr. Vandana Bansal</p>
              </div>
              <a
                href={activeVideo.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-sm font-semibold text-[#9d174d] hover:text-[#831843]"
              >
                Watch on YouTube <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          {/* Right: Video Playlist */}
          <div className="flex flex-col gap-3">
            {videos.map((video, index) => (
              <button
                key={video.id}
                type="button"
                onClick={() => setActiveVideo(video)}
                aria-pressed={activeVideo.id === video.id}
                className={`group flex w-full gap-3 rounded-lg border p-2.5 text-left transition-all duration-200 ${
                  activeVideo.id === video.id
                    ? "border-[#9d174d] bg-pink-50/50 shadow-sm"
                    : "border-gray-200 hover:border-[#9d174d]/50 hover:bg-gray-50"
                }`}
              >
                {/* Thumbnail */}
                <div className="relative aspect-video w-[110px] shrink-0 overflow-hidden rounded-md bg-gray-100 sm:w-[125px]">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                    <span className="flex size-9 items-center justify-center rounded-full bg-white/90 text-sm text-[#9d174d] shadow">▶</span>
                  </div>
                </div>

                {/* Video Information */}
                <div className="min-w-0 flex-1 py-0.5">
                  <div className="flex items-start gap-2">
                    <span className="shrink-0 text-sm font-bold text-[#9d174d]">{String(index + 1).padStart(2, "0")}</span>
                    <h4 className="line-clamp-2 text-sm font-bold leading-snug text-gray-900">{video.title}</h4>
                  </div>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-gray-600 sm:text-sm">{video.description}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
