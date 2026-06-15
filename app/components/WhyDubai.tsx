import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function WhyDubai() {
  return (
    <section className="w-full bg-white py-8">
      <div className="grid grid-cols-1 overflow-hidden md:grid-cols-2">
        <div className="relative h-64 md:h-auto">
          <Image 
            src="https://futureproptechsummit.com/_next/static/media/why-dubai-banner.34f48f2f.webp" 
            alt="Dubai Skyline" 
            fill 
            className="object-cover"
          />
        </div>
        <div className="flex flex-col justify-center bg-gradient-to-tl from-primary via-primary to-secondary-foreground px-6 py-10 sm:px-10 sm:py-14">
          <h2 className="mb-4 text-3xl sm:text-4xl md:text-5xl font-extrabold text-white">
            Why Dubai?
          </h2>
          <p className="mb-6 max-w-xl text-sm sm:text-base leading-relaxed text-blue-100">
            Dubai Stands At The Intersection Of Real Estate Growth, Smart City Development, 
            And Technology Adoption. Backed By A Future Focused Govt Vision, World Class 
            Infrastructure, And A Strong Investment Ecosystem, The City Continues To Lead 
            The Region In Proptech Innovation And Digital Real Estate Transformation. 
            Its Dynamic Market, Global Connectivity, And Openness To Emerging Technologies 
            Make Dubai The Ideal Destination For A Truly Global Proptech Summit.
          </p>
          <Link href="/about" className="flex items-center gap-2 font-semibold text-white transition-colors text-sm sm:text-base">
            Know more
            <ChevronRight className="w-5 h-5 text-secondary-foreground bg-white rounded-full p-[2px]" />
          </Link>
        </div>
      </div>
    </section>
  );
}