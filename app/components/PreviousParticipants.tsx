"use client";
import Marquee from "react-fast-marquee";
import Image from "next/image";

const participants = [
  { name: "FIABCI", logo: "/speakersCompanyLogo/FIABCI- Logo.png" },
  { name: "MOET", logo: "/speakersCompanyLogo/MOET.png" },
  { name: "Impact", logo: "/speakersCompanyLogo/download.jpg" },
  { name: "DTEC", logo: "/speakersCompanyLogo/DTEC Logo.jpg" },
  { name: "HCF", logo: "/sponsors/hcf.png" },
  { name: "Yardi", logo: "/speakersCompanyLogo/Yardi.png" },
  { name: "Magma", logo: "/sponsors/Magma.jpeg" },
  { name: "Scintilla", logo: "/speakersCompanyLogo/Scintilla.png" },
  { name: "Voom", logo: "/sponsors/Voom.png" },
  { name: "1VALET", logo: "/sponsors/valet.png" },
  { name: "Skyloov", logo: "/sponsors/Skyloov.png" },
  { name: "CBRE", logo: "/speakersCompanyLogo/cbre.jpg" },
  { name: "Honeywell", logo: "/speakersCompanyLogo/Honeywell_Logo_RGB_Red.jpg" },
  { name: "Knight Frank", logo: "/speakersCompanyLogo/knightfranklogo.svg" },
  { name: "University of Louisville", logo: "/speakersCompanyLogo/U of L College of Business Logo.png" },
  { name: "Turner & Townsend", logo: "/speakersCompanyLogo/Untitled-4-01.jpg" },
  { name: "AB Partner", logo: "/partners/ab.jpg" },
  { name: "AI Press Room", logo: "/partners/AIPressRoom_1500_1500_transparent-1.png" },
  { name: "ZEX PR Wire", logo: "/partners/ZEX PR Wire Icon - Colored.png" },
  { name: "RICS", logo: "/speakersCompanyLogo/rics.jpg" },
  { name: "Heriot-Watt University", logo: "/speakersCompanyLogo/heriot_watt_university_logo.jpg" },
  { name: "PropVR", logo: "/exhibitor/propVR.jpg" },
  { name: "Pegasus", logo: "/partners/Pegasus.jpg" },
  { name: "Windmills Group", logo: "/speakersCompanyLogo/Windmills Group Logo.png" },
  { name: "JLL", logo: "/speakersCompanyLogo/jones-lang-lasalle-logo-png_seeklogo-260987.png" },
  { name: "Arada", logo: "/speakersCompanyLogo/arada.png" },
  { name: "Ctrl Alt", logo: "/speakersCompanyLogo/DarkFilled.png" },
  { name: "PRYSM", logo: "/speakersCompanyLogo/PRISM.png" },
  { name: "Innovo Group", logo: "/speakersCompanyLogo/innovo.jpg" },
  { name: "FTI Consulting", logo: "/speakersCompanyLogo/FTI_Logo_DarkBlue.png" },
  { name: "DXBinteract", logo: "/speakersCompanyLogo/DXB.png" },
  { name: "PropertyTalents", logo: "/speakersCompanyLogo/PropertyTalents.png" },
  { name: "PropQA", logo: "/speakersCompanyLogo/PropQA.png" },
  { name: "PlanRadar", logo: "/speakersCompanyLogo/PlanRadar.png" },
  { name: "Data Hat AI", logo: "/speakersCompanyLogo/DataHat.png" },
  { name: "Airbnb", logo: "/speakersCompanyLogo/Airbnb.png" },
  { name: "MERED", logo: "/speakersCompanyLogo/MERED.jpeg" },
  { name: "Moxo", logo: "/speakersCompanyLogo/Moxo.jpeg" },
  { name: "KEO", logo: "/speakersCompanyLogo/KEO.png" },
  { name: "Three Space Lab", logo: "/exhibitor/ThreeSpace.png" },
  { name: "Net0", logo: "/speakersCompanyLogo/Net.png" },
  { name: "KARM", logo: "/speakersCompanyLogo/karm.png" },
  { name: "Leadrat", logo: "/exhibitor/leadRat.png" },
  { name: "Anarock", logo: "/speakersCompanyLogo/Anacity.png" },
  { name: "Alpin", logo: "/speakersCompanyLogo/Alpin.png" },
  { name: "SmartCrowd", logo: "/speakersCompanyLogo/SmartCrowd.png" },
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