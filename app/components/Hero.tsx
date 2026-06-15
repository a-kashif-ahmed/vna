"use client";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen lg:h-[950px] max-h-screen items-center overflow-hidden text-white">
      <video 
        autoPlay 
        loop 
        muted 
        playsInline 
        preload="auto"
        poster="/image/landingPage/poster.webp"
        className="absolute inset-0 z-0 h-full w-full object-cover"
      >
        <source 
          src="https://maxpo-storage.blr1.digitaloceanspaces.com/manual-uploads/fps/FPS%20event%20Video%20(1)%20(1).mp4" 
          type="video/mp4" 
        />
      </video>
      
      <div className="absolute inset-0 z-10 bg-secondary-foreground/50"></div>
      
      <div className="animate-fadeInContent relative z-30 w-full container mx-auto px-4">
        <div className="text-left">
          <p className="text-sm sm:text-lg md:text-xl font-medium italic">3rd Edition</p>
          <h1 className="sm:mb-4 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight">
            Future Proptech Summit
          </h1>
          <p className="mb-6 text-sm sm:text-lg md:text-xl font-medium italic">
            Shaping the Future of Real Estate Technology
          </p>
          <div className="flex flex-wrap sm:items-center sm:gap-4 text-white">
            <p className="text-6xl lg:text-7xl font-bold pr-4">3–4</p>
            <div className="flex flex-col justify-between sm:border-r-4 sm:pr-4 border-white">
              <p className="text-xl sm:text-2xl">November</p>
              <p className="text-3xl sm:text-4xl font-bold">2026</p>
            </div>
            <div className="flex flex-col justify-between">
              <p className="text-3xl sm:text-4xl">Dubai,</p>
              <p className="text-lg sm:text-2xl">United Arab Emirates</p>
            </div>
          </div>
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <Link href="/register?type=exhibitor">
              <button className="rounded-full border-2 border-white/60 text-white backdrop-blur-md hover:bg-white/20 px-8 md:px-12 py-2 w-full sm:w-auto">
                Exhibit Now
              </button>
            </Link>
            <Link href="/register?type=sponsor">
              <button className="rounded-full border-2 border-white/60 text-white backdrop-blur-md hover:bg-white/20 px-8 md:px-12 py-2 w-full sm:w-auto bg-[#0A379D85]">
                Become a Sponsor
              </button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}