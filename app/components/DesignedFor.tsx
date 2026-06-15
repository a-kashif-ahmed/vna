"use client";
import { useEffect, useRef } from "react";
import KeenSlider from "keen-slider";
import "keen-slider/keen-slider.min.css";
import { ChevronLeft, ChevronRight, SquareArrowOutDownLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const categories = [
  { title: "Real Estate Developers & Asset Owners", img: "/img1.webp", num: "01" },
  { title: "Proptech Startups & Technology Companies", img: "/img2.webp", num: "02" },
  { title: "Investors, VCs & Private Equity Firms", img: "/img3.webp", num: "03" },
  { title: "Smart City Planners & Innovators", img: "/img4.webp", num: "04" },
  { title: "Govt. Bodies & Policy Leaders", img: "/img5.webp", num: "05" },
  { title: "Facility Management & Property Professionals", img: "/img6.webp", num: "06" },
];

export default function DesignedFor() {
  const sliderRef = useRef<HTMLDivElement>(null);
  const instanceRef = useRef<any>(null);

  useEffect(() => {
    if (sliderRef.current) {
      instanceRef.current = new KeenSlider(sliderRef.current, {
        loop: true,
        mode: "free-snap",
        slides: { perView: "auto", spacing: 15 },
        breakpoints: {
          "(min-width: 768px)": { slides: { perView: 3, spacing: 20 } },
          "(min-width: 1024px)": { slides: { perView: 4, spacing: 25 } },
        },
      });
    }
    return () => instanceRef.current?.destroy();
  }, []);

  return (
    <section className="py-8 container mx-auto px-4">
      <h2 className="mb-10 text-2xl sm:text-4xl md:text-5xl font-semibold text-center">
        Summit Is Designed For
      </h2>
      
      <div ref={sliderRef} className="keen-slider pb-6">
        {categories.map((cat, idx) => (
          <Link 
            key={idx}
            href="/register"
            className="keen-slider__slide relative min-w-[260px] sm:min-w-[300px] h-[430px] sm:h-[380px] overflow-hidden rounded-xl group"
          >
            <Image src={cat.img} alt={cat.title} fill className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-blue-900/90 via-blue-900/40 to-blue-900/20"></div>
            <SquareArrowOutDownLeft className="absolute top-5 right-5 text-white w-6 h-6" />
            <span 
              style={{ WebkitTextStroke: "3px #FFFFFF" }}
              className="absolute bottom-6 right-4 text-9xl font-bold text-transparent opacity-20 select-none pointer-events-none"
            >
              {cat.num}
            </span>
            <div className="absolute bottom-6 px-5 z-10 text-left w-full">
              <p className="text-white text-sm sm:text-lg md:text-xl font-bold leading-snug">
                {cat.title}
              </p>
            </div>
          </Link>
        ))}
      </div>
      
      <div className="flex justify-center gap-4 mt-6">
        <button 
          onClick={() => instanceRef.current?.prev()}
          className="w-11 h-11 rounded-full border border-primary flex items-center justify-center hover:bg-muted transition"
        >
          <ChevronLeft className="text-primary" />
        </button>
        <button 
          onClick={() => instanceRef.current?.next()}
          className="w-11 h-11 rounded-full border border-primary flex items-center justify-center hover:bg-muted transition"
        >
          <ChevronRight className="text-primary" />
        </button>
      </div>
      
      <p className="text-center font-semibold text-base mt-6 text-secondary-foreground max-w-3xl mx-auto">
        If you are involved in Real Estate Technology or Investment, <br />
        this is where future-ready conversations happen.
      </p>
    </section>
  );
}