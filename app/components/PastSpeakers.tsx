"use client";
import Marquee from "react-fast-marquee";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const speakers = [
  { name: "Tariq Al-Suwaidi", title: "Director, New Economy Department", company: "Ministry of Economy & Tourism, UAE", img: "/speakers/tariq.jpg", logo: "/speakersCompanyLogo/MOET.png" },
  // ... rest of speakers
];

function SpeakerCard({ speaker }: { speaker: typeof speakers[0] }) {
  const [imgError, setImgError] = useState(false);
  const [logoError, setLogoError] = useState(false);
  
  return (
    <div className="mx-3 w-56 sm:w-64 flex-shrink-0 bg-gradient-to-r from-[#041337] via-primary to-[#041337] rounded-xl overflow-hidden shadow-lg h-[350px] sm:h-[380px] flex flex-col">
      <div className="relative w-full h-56 sm:h-72 bg-gray-800">
        {!imgError ? (
          <Image 
            src={speaker.img} 
            alt={speaker.name} 
            fill 
            className="object-cover transition duration-300"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-800 to-blue-600">
            <span className="text-white text-lg font-bold text-center px-4">
              {speaker.name.split(' ').map(n => n[0]).join('')}
            </span>
          </div>
        )}
      </div>
      <div className="p-3 sm:p-4 sm:pt-0 flex flex-col text-center justify-between items-center flex-1">
        <div className="p-2 bg-white backdrop-blur-sm -mb-6 -translate-y-7 border border-primary rounded-lg">
          <div className="relative h-8 w-20 sm:h-9">
            {!logoError ? (
              <Image 
                src={speaker.logo} 
                alt={`${speaker.name} company logo`} 
                fill 
                className="object-contain"
                onError={() => setLogoError(true)}
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-xs text-gray-500">
                Logo
              </div>
            )}
          </div>
        </div>
        <h3 className="text-white font-semibold text-sm sm:text-base md:text-lg mt-2">
          {speaker.name}
        </h3>
        <p className="text-white text-xs line-clamp-2">{speaker.title}</p>
        <p className="text-white font-extralight text-xs italic mt-1">{speaker.company}</p>
      </div>
    </div>
  );
}

export default function PastSpeakers() {
  return (
    <section className="bg-white py-8">
      <div className="container mx-auto px-4">
        <h2 className="mb-8 text-2xl text-center sm:text-4xl md:text-5xl font-semibold leading-snug">
          Past Speakers
        </h2>
        
        <Marquee pauseOnHover={true} speed={60} gradient={false}>
          {speakers.map((speaker, idx) => (
            <SpeakerCard key={idx} speaker={speaker} />
          ))}
        </Marquee>
        
        <div className="mt-6 flex flex-wrap gap-3 justify-center items-center">
          <Link href="/conference/speakers">
            <button className="bg-secondary text-secondary-foreground shadow-lg shadow-secondary/40 hover:bg-secondary/90 px-6 py-2 rounded-full text-sm font-medium">
              View All Speakers
            </button>
          </Link>
          <Link href="/register">
            <button className="bg-primary text-primary-foreground shadow-md hover:bg-primary/90 px-6 py-2 rounded-full text-sm font-medium">
              Apply for Speaking
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}