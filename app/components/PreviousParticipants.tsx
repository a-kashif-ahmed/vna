"use client";
import Marquee from "react-fast-marquee";
import Image from "next/image";

const participants = [
  { name: "FIABCI", logo: "https://futureproptechsummit.com/imagehttps://futureproptechsummit.com/image/speakersCompanyLogo/FIABCI- Logo.png" },
  { name: "MOET", logo: "https://futureproptechsummit.com/imagehttps://futureproptechsummit.com/image/speakersCompanyLogo/MOET.png" },
  { name: "Impact", logo: "https://futureproptechsummit.com/imagehttps://futureproptechsummit.com/image/speakersCompanyLogo/download.jpg" },
  { name: "DTEC", logo: "https://futureproptechsummit.com/imagehttps://futureproptechsummit.com/image/speakersCompanyLogo/DTEC Logo.jpg" },
  { name: "HCF", logo: "https://futureproptechsummit.com/image/sponsors/hcf.png" },
  { name: "Yardi", logo: "https://futureproptechsummit.com/imagehttps://futureproptechsummit.com/image/speakersCompanyLogo/Yardi.png" },
  { name: "Magma", logo: "https://futureproptechsummit.com/image/sponsors/Magma.jpeg" },
  { name: "Scintilla", logo: "https://futureproptechsummit.com/imagehttps://futureproptechsummit.com/image/speakersCompanyLogo/Scintilla.png" },
  { name: "Voom", logo: "https://futureproptechsummit.com/image/sponsors/Voom.png" },
  { name: "1VALET", logo: "https://futureproptechsummit.com/image/sponsors/valet.png" },
  { name: "Skyloov", logo: "https://futureproptechsummit.com/image/sponsors/Skyloov.png" },
  { name: "CBRE", logo: "https://futureproptechsummit.com/imagehttps://futureproptechsummit.com/image/speakersCompanyLogo/cbre.jpg" },
  { name: "Honeywell", logo: "https://futureproptechsummit.com/imagehttps://futureproptechsummit.com/image/speakersCompanyLogo/Honeywell_Logo_RGB_Red.jpg" },
  { name: "Knight Frank", logo: "https://futureproptechsummit.com/imagehttps://futureproptechsummit.com/image/speakersCompanyLogo/knightfranklogo.svg" },
  { name: "University of Louisville", logo: "https://futureproptechsummit.com/imagehttps://futureproptechsummit.com/image/speakersCompanyLogo/U of L College of Business Logo.png" },
  { name: "Turner & Townsend", logo: "https://futureproptechsummit.com/imagehttps://futureproptechsummit.com/image/speakersCompanyLogo/Untitled-4-01.jpg" },
  { name: "AB Partner", logo: "https://futureproptechsummit.com/image/partners/ab.jpg" },
  { name: "AI Press Room", logo: "https://futureproptechsummit.com/image/partners/AIPressRoom_1500_1500_transparent-1.png" },
  { name: "ZEX PR Wire", logo: "https://futureproptechsummit.com/image/partners/ZEX PR Wire Icon - Colored.png" },
  { name: "RICS", logo: "https://futureproptechsummit.com/imagehttps://futureproptechsummit.com/image/speakersCompanyLogo/rics.jpg" },
  { name: "Heriot-Watt University", logo: "https://futureproptechsummit.com/imagehttps://futureproptechsummit.com/image/speakersCompanyLogo/heriot_watt_university_logo.jpg" },
  { name: "PropVR", logo: "https://futureproptechsummit.com/imagehttps://futureproptechsummit.com/image/exhibitor/propVR.jpg" },
  { name: "Pegasus", logo: "https://futureproptechsummit.com/image/partners/Pegasus.jpg" },
  { name: "Windmills Group", logo: "https://futureproptechsummit.com/imagehttps://futureproptechsummit.com/image/speakersCompanyLogo/Windmills Group Logo.png" },
  { name: "JLL", logo: "https://futureproptechsummit.com/imagehttps://futureproptechsummit.com/image/speakersCompanyLogo/jones-lang-lasalle-logo-png_seeklogo-260987.png" },
  { name: "Arada", logo: "https://futureproptechsummit.com/imagehttps://futureproptechsummit.com/image/speakersCompanyLogo/arada.png" },
  { name: "Ctrl Alt", logo: "https://futureproptechsummit.com/imagehttps://futureproptechsummit.com/image/speakersCompanyLogo/DarkFilled.png" },
  { name: "PRYSM", logo: "https://futureproptechsummit.com/imagespeakersCompanyLogo/PRISM.png" },
  { name: "Innovo Group", logo: "https://futureproptechsummit.com/image/speakersCompanyLogo/innovo.jpg" },
  { name: "FTI Consulting", logo: "https://futureproptechsummit.com/image/speakersCompanyLogo/FTI_Logo_DarkBlue.png" },
  { name: "DXBinteract", logo: "https://futureproptechsummit.com/image/speakersCompanyLogo/DXB.png" },
  { name: "PropertyTalents", logo: "https://futureproptechsummit.com/image/speakersCompanyLogo/PropertyTalents.png" },
  { name: "PropQA", logo: "https://futureproptechsummit.com/image/speakersCompanyLogo/PropQA.png" },
  { name: "PlanRadar", logo: "https://futureproptechsummit.com/image/speakersCompanyLogo/PlanRadar.png" },
  { name: "Data Hat AI", logo: "https://futureproptechsummit.com/image/speakersCompanyLogo/DataHat.png" },
  { name: "Airbnb", logo: "https://futureproptechsummit.com/image/speakersCompanyLogo/Airbnb.png" },
  { name: "MERED", logo: "https://futureproptechsummit.com/image/speakersCompanyLogo/MERED.jpeg" },
  { name: "Moxo", logo: "https://futureproptechsummit.com/image/speakersCompanyLogo/Moxo.jpeg" },
  { name: "KEO", logo: "https://futureproptechsummit.com/image/speakersCompanyLogo/KEO.png" },
  { name: "Three Space Lab", logo: "https://futureproptechsummit.com/image/exhibitor/ThreeSpace.png" },
  { name: "Net0", logo: "https://futureproptechsummit.com/image/speakersCompanyLogo/Net.png" },
  { name: "KARM", logo: "https://futureproptechsummit.com/image/speakersCompanyLogo/karm.png" },
  { name: "Leadrat", logo: "https://futureproptechsummit.com/image/exhibitor/leadRat.png" },
  { name: "Anarock", logo: "https://futureproptechsummit.com/image/speakersCompanyLogo/Anacity.png" },
  { name: "Alpin", logo: "https://futureproptechsummit.com/image/speakersCompanyLogo/Alpin.png" },
  { name: "SmartCrowd", logo: "https://futureproptechsummit.com/image/speakersCompanyLogo/SmartCrowd.png" },
];

export default function PreviousParticipants() {
  return (
    <section className="bg-white py-8">
      <div className="container mx-auto px-4">
        <h2 className="mb-8 text-2xl sm:text-4xl text-center md:text-5xl font-semibold leading-snug">
          Previous Participants
        </h2>
        <div className="space-y-4">
          <Marquee pauseOnHover={false} speed={50} gradient={false}>
            {participants.map((participant, idx) => (
              <div key={idx} className="mx-3 flex-shrink-0 w-36 sm:w-44 flex flex-col items-center">
                <div className="relative w-24 h-24 sm:w-28 sm:h-28 p-4 overflow-hidden grayscale hover:grayscale-0 transition-all duration-300">
                  <Image src={participant.logo} alt={participant.name} fill className="object-contain" />
                </div>
              </div>
            ))}
          </Marquee>
          
          <Marquee pauseOnHover={false} speed={50} direction="right" gradient={false}>
            {participants.slice(0, 30).map((participant, idx) => (
              <div key={`reverse-${idx}`} className="mx-3 flex-shrink-0 w-36 sm:w-44 flex flex-col items-center">
                <div className="relative w-24 h-24 sm:w-28 sm:h-28 p-4 overflow-hidden grayscale hover:grayscale-0 transition-all duration-300">
                  <Image src={participant.logo} alt={participant.name} fill className="object-contain" />
                </div>
              </div>
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  );
}