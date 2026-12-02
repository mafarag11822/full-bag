"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const slides = [
  {
    eyebrow: "EVERYDAY TECH. EXTRAORDINARY POSSIBILITIES.",
    title: "A little upgrade. A big difference.",
    description:
      "Find tech that fits your life, from the first coffee to the final call.",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1600&q=85",
    imageAlt: "People browsing fashion together on a shopping trip",
    primaryLabel: "Shop all products",
    primaryHref: "/products",
    secondaryLabel: "Explore brands",
    secondaryHref: "/brands",
  },
  {
    eyebrow: "FOCUS ON WHAT MATTERS",
    title: "Find your quiet with Sony.",
    description:
      "Make room for your music, your ideas, and a little more focus in your day.",
    image:
      "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=1600&q=85",
    imageAlt: "Over-ear headphones for listening at home or on the go",
    primaryLabel: "Explore audio",
    primaryHref: "/#audio",
    secondaryLabel: "Browse categories",
    secondaryHref: "/categories",
  },
  {
    eyebrow: "YOUR SPACE. YOUR PACE.",
    title: "Build a setup that feels like you.",
    description:
      "Thoughtful laptops and accessories for work, play, and everything between.",
    image:
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1600&q=85",
    imageAlt: "Laptop open on a desk in a bright workspace",
    primaryLabel: "Discover laptops",
    primaryHref: "/#laptops",
    secondaryLabel: "Shop accessories",
    secondaryHref: "/#accessories",
  },
];

export default function Carusel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;

    const intervalId = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, 5000);

    return () => window.clearInterval(intervalId);
  }, [isPaused]);

  function showSlide(index: number) {
    setActiveIndex((index + slides.length) % slides.length);
  }

  return (
    <section
      aria-label="Featured products"
      aria-roledescription="carousel"
      className="relative overflow-hidden  bg-[#21342c] text-white"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsPaused(false);
        }
      }}
    >
      <div
        className="flex transition-transform duration-500 ease-out motion-reduce:transition-none"
        style={{ transform: `translateX(-${activeIndex * 100}%)` }}
      >
        {slides.map((slide, index) => (
          <article
            key={slide.title}
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${slides.length}`}
            aria-hidden={activeIndex !== index}
            className="relative flex h-105 w-full shrink-0 items-center sm:h-110"
          >
            <Image
              src={slide.image}
              alt={slide.imageAlt}
              fill
              sizes="100vw"
              unoptimized
              className="object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-r from-[#15261f]/95 via-[#21342c]/80 to-[#21342c]/20" />
            <div className="relative z-10 max-w-2xl px-7 py-12 sm:px-12 lg:px-20">
              <p className="mb-5 flex items-center gap-2 text-[10px] font-semibold tracking-[0.18em] text-[#d0ed98] sm:text-xs">
                <span className="size-1.5 rounded-full bg-[#d0ed98]" />
                {slide.eyebrow}
              </p>
              <h2 className="max-w-xl text-4xl leading-[1.04] font-semibold tracking-[-0.055em] sm:text-5xl lg:text-6xl">
                {slide.title}
              </h2>
              <p className="mt-5 max-w-md text-sm leading-7 text-[#e0e7df] sm:text-base">
                {slide.description}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href={slide.primaryHref}
                  tabIndex={activeIndex === index ? 0 : -1}
                  className="inline-flex items-center gap-5 rounded-full bg-[#d0ed98] px-5 py-3.5 text-sm font-semibold text-[#21342c] transition-colors hover:bg-[#e2f7bb]"
                >
                  {slide.primaryLabel}
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link
                  href={slide.secondaryHref}
                  tabIndex={activeIndex === index ? 0 : -1}
                  className="inline-flex items-center rounded-full border border-white/50 px-5 py-3.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
                >
                  {slide.secondaryLabel}
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2">
        {slides.map((slide, index) => (
          <button
            key={slide.title}
            type="button"
            aria-label={`Go to slide ${index + 1}`}
            aria-current={activeIndex === index ? "true" : undefined}
            onClick={() => showSlide(index)}
            className={`h-2 rounded-full transition-all ${
              activeIndex === index
                ? "w-7 bg-[#d0ed98]"
                : "w-2 bg-white/60 hover:bg-white"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
