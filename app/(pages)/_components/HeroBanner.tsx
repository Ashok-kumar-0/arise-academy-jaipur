"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const images = [
  "/images/slide1.jpg",  
  "/images/classroom2.jpg",
  "/images/slide2.jpg",
  "/images/classroom1.jpg",
  "/images/slide3.jpg",
];

export default function BackgroundSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-[600px] w-full max-w-[1440px] mx-auto overflow-hidden">
      
      {/* Background Images */}
      {images.map((img, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === current ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={img}
            alt="Background"
            fill
            priority={index === 0}
            className="object-cover"
          />
        </div>
      ))}

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-green-500/60 via-violet-600/60 to-cyan-400/60" />

      {/* Content */}
      <div className="relative z-10 flex items-center justify-center h-full text-center px-4">
        <div className="max-w-4xl">
          <h1 className="text-xl md:text-3xl text-yellow-400 mb-4">
            Best FMGE Coaching Institute in India
          </h1>
          <p className="text-3xl md:text-5xl font-bold text-white">
            ARISE KERALA – INDIA&apos;S HIDDEN FMGE VILLAGE
          </p>
        </div>
      </div>
    </section>
  );
}
