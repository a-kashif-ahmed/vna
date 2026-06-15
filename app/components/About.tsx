import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function About() {
  return (
    <section className="bg-white section-container py-16 sm:py-20">
      <div className="container mx-auto px-4 flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-16 text-secondary-foreground">
        <div className="lg:w-1/2">
          <h2 className="mb-6 text-2xl sm:text-4xl md:text-5xl font-semibold leading-snug">
            About the Event
          </h2>
          <div className="text-base sm:text-sm md:text-xl font-light space-y-4 sm:space-y-5 mb-4">
            <p>
              <strong>Future Proptech Summit 2026</strong>, the premier global Proptech event in the Middle East, 
              positioned at the forefront of real estate innovation, <strong>#FPS26</strong> unites visionary 
              Proptech founders, real estate leaders, global investors, AI innovators, smart city developers 
              and policy makers to explore the future of property technology and digital transformation under one roof.
              <br /><br />
              Returning for its <strong>third edition</strong> in <strong>Dubai</strong>, the summit builds on strong 
              industry momentum and expanding global interest in Property Tech, AI in Real Estate and Next Gen 
              Infrastructure, reinforcing Dubai's position as a global Proptech hub.
            </p>
            <Link href="/about" className="flex items-center gap-2 font-semibold transition-colors text-sm sm:text-base">
              Know more
              <ChevronRight className="w-5 h-5 text-white bg-secondary-foreground rounded-full p-[2px]" />
            </Link>
          </div>
        </div>
        
        <div className="lg:w-1/2 flex justify-center">
          <div className="relative w-full max-w-md sm:max-w-lg md:max-w-xl shadow-2xl shadow-primary/60">
            <div className="relative aspect-video overflow-hidden rounded-lg w-full h-full">
              <video className="size-full object-cover" playsInline autoPlay loop muted preload="auto">
                <source src="https://maxpo-storage.blr1.digitaloceanspaces.com/manual-uploads/fps/2x.mp4" type="video/mp4" />
              </video>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}