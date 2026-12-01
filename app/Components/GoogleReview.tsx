"use client";

// import "aos/dist/aos.css";
// import "../Style/Style.css";

// const GoogleReview = () => {
//   return (
//     <div className="my-8 w-full md:px-32 py- mx-auto">
//       <script src="https://elfsightcdn.com/platform.js" async></script>
//       <div class="elfsight-app-2cc578f8-6153-4917-87c6-234fdb1e61a3" data-elfsight-app-lazy></div>
//     </div>
//   );
// };
// export default GoogleReview;

import { useEffect, useRef } from "react";

interface Review {
  id: number;
  name: string;
  initial: string;
  color: string;
  date: string;
  review: string;
  rating: number;
}

interface StarRatingProps {
  rating?: number;
}

// Reviews Data
const reviews: Review[] = [
  { id: 1, name: "Satyam Mishra", initial: "S", color: "bg-violet-300", date: "1 month ago", review: "Main Katyayani hospital aur Nishi mam ki jitni tareef karu kum hai.. unhone mujhe vo khushi di hai jiska main kabse intezar kar rahi thi... Aaj mera 9 month chal r", rating: 5 },
  { id: 2, name: "Sanjeet Kumar", initial: "S", color: "bg-pink-500", date: "1 month ago", review: "I have great experience with Dr vandana she done opretion of my wife now she is fine now iam discharge from hospital tx to mam", rating: 5 },
  { id: 3, name: "Jay Yadav", initial: "K", color: "bg-teal-900", date: "10 weeks ago", review: "I visit to jeevan jyoti hospital and Dr. Vandana Bansal has treated very well and outstanding. I highly recommend to as per my experience outstanding", rating: 5 },
  { id: 4, name: "Poonal Suri", initial: "A", color: "bg-orange-400", date: "1 month ago", review: "My delivery done by Dr vandana bansal now I and my baby is very 👍 good and also tx to madam and all staff very competitive and best service tx again", rating: 5 },
  { id: 5, name: "Sandeep Kumar", initial: "M", color: "bg-pink-700", date: "1 month ago", review: "Dr vandna mam given medicine for my sister in law now she is best I am belong from karchana and many patients are cae for there treatment minimum cost and best security services", rating: 5 },
  { id: 6, name: "Dharmraj Bhartiya", initial: "P", color: "bg-sky-700", date: "2 months ago", review: "My wife taking medicine for thyroid by dr vandana mam and she is feeling better she is suffering by headache and abdomen pain now she is fine tx to madam for all", rating: 5 },
];

function StarRating({ rating = 5 }: StarRatingProps) {
  return (
    <div className="flex items-center gap-1" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, index) => (
        <span key={index} aria-hidden="true" className={`text-xl leading-none ${index < rating ? "text-amber-500" : "text-gray-200"}`}>
          ★
        </span>
      ))}
    </div>
  );
}

export default function GoogleReviews() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const animationRef = useRef<number | null>(null);
  const positionRef = useRef(0);
  const pausedRef = useRef(false);

  // Continuous infinite slider
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    // Respect the user's reduced-motion preference.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let lastTime = 0;

    // Slider speed in pixels per second
    const speed = 35;

    const animate = (time: number) => {
      if (!lastTime) lastTime = time;
      const delta = time - lastTime;
      lastTime = time;

      if (!pausedRef.current) {
        positionRef.current += (speed * delta) / 1000;

        // Original reviews width (one set)
        const halfWidth = track.scrollWidth / 2;
        if (halfWidth > 0 && positionRef.current >= halfWidth) {
          positionRef.current -= halfWidth;
        }

        track.style.transform = `translate3d(-${positionRef.current}px, 0, 0)`;
      }

      animationRef.current = window.requestAnimationFrame(animate);
    };

    animationRef.current = window.requestAnimationFrame(animate);
    return () => {
      if (animationRef.current !== null) {
        window.cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  const googleReviewsLink = "YOUR_GOOGLE_REVIEWS_LINK";
  const writeReviewLink = "YOUR_GOOGLE_WRITE_REVIEW_LINK";

  return (
    <section className="w-full overflow-hidden bg-white py-16 md:py-20">
      {/* Header */}
      <div className="mx-auto mb-12 max-w-6xl px-5 md:px-8">
        <div className="grid items-center gap-8 md:grid-cols-[1fr_auto]">
          {/* Heading and Buttons */}
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-7 bg-orange-600" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-700">Patient Reviews</span>
            </div>
            <h2 className="font-serif text-3xl leading-tight text-purple-950 md:text-4xl lg:text-[44px]">
              What patients say <span className="italic text-rose-900">on Google</span>
            </h2>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a href={googleReviewsLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-full bg-rose-900 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-900/20 transition duration-300 hover:-translate-y-0.5 hover:bg-purple-900">
                Read all reviews
              </a>
              <a href={writeReviewLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-full border border-gray-200 px-6 py-3 text-sm font-semibold text-rose-900 transition duration-300 hover:bg-purple-50">
                Write a review
              </a>
            </div>
          </div>

          {/* Google Rating */}
          <div className="flex items-center justify-center md:justify-end">
            <div className="flex items-center gap-4 rounded-3xl border border-purple-100 px-5 py-4 shadow-md">
              <span className="font-serif text-4xl text-purple-950 md:text-5xl">4.9</span>
              <div>
                <StarRating rating={5} />
                <p className="mt-2 whitespace-nowrap text-xs font-semibold text-gray-500">out of 5 · Google (113+ reviews)</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Continuous Reviews Carousel */}
      <div
        className="w-full overflow-hidden"
        onMouseEnter={() => { pausedRef.current = true; }}
        onMouseLeave={() => { pausedRef.current = false; }}
        onTouchStart={() => { pausedRef.current = true; }}
        onTouchEnd={() => { pausedRef.current = false; }}
        onFocusCapture={() => { pausedRef.current = true; }}
        onBlurCapture={() => { pausedRef.current = false; }}
      >
        <div ref={trackRef} className="flex w-max gap-5 px-5" style={{ willChange: "transform" }}>
          {/* Duplicate list for seamless loop */}
          {[...reviews, ...reviews].map((review, index) => (
            <article
              key={`${review.id}-${index}`}
              aria-hidden={index >= reviews.length ? true : undefined}
              className="flex min-h-[310px] w-[300px] shrink-0 flex-col rounded-3xl border border-purple-100 bg-white p-6 transition-shadow duration-300 hover:shadow-xl hover:shadow-purple-900/5 md:w-[340px]"
            >
              {/* Stars and Quote */}
              <div className="mb-5 flex items-center justify-between">
                <StarRating rating={review.rating} />
                <span className="font-serif text-4xl leading-none text-purple-300">“</span>
              </div>

              {/* Review Text */}
              <p className="line-clamp-6 flex-grow text-sm leading-6 text-gray-600">{review.review}</p>

              {/* Reviewer Info */}
              <div className="mt-5 border-t border-purple-100 pt-4">
                <div className="flex items-center gap-3">
                  <div className={`flex size-10 shrink-0 items-center justify-center rounded-full text-lg font-medium text-white ${review.color}`}>
                    {review.initial}
                  </div>
                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-bold text-purple-950">{review.name}</h3>
                    <p className="mt-1 text-xs text-gray-500">{review.date} · Google review</p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
