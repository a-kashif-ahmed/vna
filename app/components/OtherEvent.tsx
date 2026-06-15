import Image from "next/image";
import Link from "next/link";

export default function OtherEvent() {
  return (
    <section className="py-8 container mx-auto px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="lg:w-1/2 text-center lg:text-left">
            <h2 className="mb-4 text-2xl sm:text-4xl md:text-5xl font-semibold">
              Our Other Flagship <br className="hidden lg:block" />
              Proptech Event
            </h2>
            <p className="mx-auto max-w-md text-gray-600 lg:mx-0">
              Discover our global PropTech event connecting innovators, investors, 
              and industry leaders shaping the future of real estate.
            </p>
          </div>
          
          <Link href="/other-event" className="group relative w-full max-w-sm sm:max-w-xl lg:w-1/2 cursor-pointer aspect-[4/3] overflow-hidden rounded-3xl shadow-2xl">
            <Image 
              src="https://futureproptechsummit.com/_next/static/media/Miami.dd06067b.jpg" 
              alt="Flagship Event" 
              fill 
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <div className="rounded-full bg-white/90 px-6 py-3 text-sm sm:text-base font-semibold text-black shadow-lg backdrop-blur">
                Click to Know More →
              </div>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}