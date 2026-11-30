
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
// import "aos/dist/aos.css";

// import FirstBanner from "../../assets/Heros/FirstBanner.webp";
// import "../../Style/Style.css";

const Hero = () => {
  const images = ["/FirstBanner.webp"];

  const [currentIndex, setCurrentIndex] = useState(0);

  // Function to go to the next image
  const nextImage = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  // Auto slide
  useEffect(() => {
    const interval = setInterval(() => {
      nextImage();
    }, 40000);

    return () => clearInterval(interval);
  }, [images.length]);

  // Function to go to the previous image
  const prevImage = () => {
    setCurrentIndex(
      (prevIndex) => (prevIndex - 1 + images.length) % images.length
    );
  };

  return (
    <div className="relative h-auto mx-auto overflow-hidden">
      {/* Left Arrow Button */}
      <button
        type="button"
        aria-label="Previous slide"
        className="absolute left-2 top-1/2 transform -translate-y-1/2 text-white bg-black z-10 bg-opacity-50 p-2 rounded-full text-xl"
        onClick={prevImage}
      >
        ‹
      </button>

      {/* Image Container with Sliding Effect */}
      <div
        className="flex transition-transform duration-1000 ease-in-out"
        style={{
          transform: `translateX(-${currentIndex * 100}%)`,
        }}
      >
        {images.map((image, index) => (
          <div key={index} className="flex-shrink-0 w-full">
            <Image
              src={image}
              alt={`Arpit Test Tube Baby Centre banner ${index + 1}`}
              className="w-full h-auto"
              priority={index === 0}
              sizes="100vw"
              width={100}
              height={100}
            />
          </div>
        ))}
      </div>

      {/* Right Arrow Button */}
      <button
        type="button"
        aria-label="Next slide"
        className="absolute right-2 top-1/2 transform -translate-y-1/2 text-white bg-black bg-opacity-50 p-2 rounded-full text-xl"
        onClick={nextImage}
      >
        ›
      </button>

      {/* Dot Indicators */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {images.map((_, index) => (
          <button
            key={index}
            type="button"
            aria-label={`Go to slide ${index + 1}`}
            aria-current={currentIndex === index ? "true" : undefined}
            className={`w-2 h-2 rounded-full ${
              currentIndex === index ? "bg-rose-700" : "bg-gray-50"
            }`}
            onClick={() => setCurrentIndex(index)}
          />
        ))}
      </div>
    </div>
  );
};

export default Hero;
