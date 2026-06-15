"use client";
import Marquee from "react-fast-marquee";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

// Use the complete speakers array above
// components/PastSpeakers.tsx
const speakers = [
  { 
    name: "Tariq Al-Suwaidi", 
    title: "Director, New Economy Department", 
    company: "Ministry of Economy & Tourism, UAE", 
    img: "https://futureproptechsummit.com/image/speakers/tariq.jpg", 
    logo: "https://futureproptechsummit.com/image/speakersCompanyLogo/MOET.png" 
  },
  { 
    name: "Hans Christensen", 
    title: "Vice President", 
    company: "DTEC (Dubai Technology Entrepreneur Campus)", 
    img: "https://futureproptechsummit.com/image/speakers/Hans%20Picture.jpg", 
    logo: "https://futureproptechsummit.com/image/speakersCompanyLogo/DTEC%20Logo.jpg" 
  },
  { 
    name: "Mohamad Ibrahim Hoteit", 
    title: "Director - Real Estate Development Department", 
    company: "Ras Al Khaimah Municipality", 
    img: "https://futureproptechsummit.com/image/speakers/MH.%20Image.png", 
    logo: "https://futureproptechsummit.com/image/speakersCompanyLogo/download.jpg" 
  },
  { 
    name: "Kira Negron", 
    title: "President", 
    company: "Saudi Business Council", 
    img: "https://futureproptechsummit.com/image/speakers/Kira.jpeg", 
    logo: "https://futureproptechsummit.com/image/partners/SBC.png" 
  },
  { 
    name: "Richard Demichele", 
    title: "Founder", 
    company: "HCF Estate (HCF Group)", 
    img: "https://futureproptechsummit.com/image/speakers/DSC_5735-3%20(2).jpg", 
    logo: "https://futureproptechsummit.com/image/sponsors/hcf.png" 
  },
  { 
    name: "Neal Gemassmer", 
    title: "Vice President & General Manager, International", 
    company: "Yardi", 
    img: "https://futureproptechsummit.com/image/speakers/Neal.jpg", 
    logo: "https://futureproptechsummit.com/image/speakersCompanyLogo/Yardi.png" 
  },
  { 
    name: "Jorge Carrasco", 
    title: "Managing Director, Blockchain and Digital Assets", 
    company: "FTI Consulting", 
    img: "https://futureproptechsummit.com/image/speakers/JCarrasco.jpg", 
    logo: "https://futureproptechsummit.com/image/speakersCompanyLogo/FTI_Logo_DarkBlue.png" 
  },
  { 
    name: "Colin O'Reilly", 
    title: "Sales Director for Investor Solutions", 
    company: "MRI Software", 
    img: "https://futureproptechsummit.com/image/speakers/colin_oreilly-cropped.jpg", 
    logo: "https://futureproptechsummit.com/image/speakersCompanyLogo/mri-software-vector-logo.png" 
  },
  { 
    name: "Fateh Al-Msaddi", 
    title: "Founder", 
    company: "DXBinteract", 
    img: "https://futureproptechsummit.com/image/speakers/fateh.png", 
    logo: "https://futureproptechsummit.com/image/speakersCompanyLogo/DXB.png" 
  },
  { 
    name: "Mohamed Moselhy", 
    title: "Global Smart Cities Director", 
    company: "Honeywell", 
    img: "https://futureproptechsummit.com/image/speakers/Mohamed%20Moselhy%20Bio%20Photo.jpg", 
    logo: "https://futureproptechsummit.com/image/speakersCompanyLogo/Honeywell_Logo_RGB_Red.jpg" 
  },
  { 
    name: "Bilal Moti", 
    title: "Founder and Chairman", 
    company: "Windmills Group", 
    img: "https://futureproptechsummit.com/image/speakers/Bilal-Moti.png", 
    logo: "https://futureproptechsummit.com/image/speakersCompanyLogo/Windmills%20Group%20Logo.png" 
  },
  { 
    name: "Mayank Bhargava", 
    title: "Chief Information Officer", 
    company: "Arada", 
    img: "https://futureproptechsummit.com/image/speakers/Mayank.jpg", 
    logo: "https://futureproptechsummit.com/image/speakersCompanyLogo/arada.png" 
  },
  { 
    name: "Robert Farquhar", 
    title: "Head of MENA", 
    company: "Ctrl Alt", 
    img: "https://futureproptechsummit.com/image/speakers/Robert.jpeg", 
    logo: "https://futureproptechsummit.com/image/speakersCompanyLogo/DarkFilled.png" 
  },
  { 
    name: "Lindsey Malcolm", 
    title: "Sustainability Lead, Middle East", 
    company: "Turner & Townsend", 
    img: "https://futureproptechsummit.com/image/speakers/1_condensed2.jpg", 
    logo: "https://futureproptechsummit.com/image/speakersCompanyLogo/Untitled-4-01.jpg" 
  },
  { 
    name: "Moataz Mosallam", 
    title: "Partner- Head of Project & Development Services", 
    company: "Knight Frank MENA", 
    img: "https://futureproptechsummit.com/image/speakers/PHOTO-2025-02-20-17-48-34.jpg", 
    logo: "https://futureproptechsummit.com/image/speakersCompanyLogo/knightfranklogo.svg" 
  },
  { 
    name: "Tim Shelton", 
    title: "Advisory Board Member", 
    company: "RICS", 
    img: "https://futureproptechsummit.com/image/speakers/Tim%20Shelton%20Photo.jpg", 
    logo: "https://futureproptechsummit.com/image/speakersCompanyLogo/rics.jpg" 
  },
  { 
    name: "Samit Sheth", 
    title: "AI Adoption Lead – Europe, Middle East & Africa Director, Consulting", 
    company: "JLL", 
    img: "https://futureproptechsummit.com/image/speakers/GetAttachmentThumbnail.jpg", 
    logo: "https://futureproptechsummit.com/image/speakersCompanyLogo/jones-lang-lasalle-logo-png_seeklogo-260987.png" 
  },
  { 
    name: "Boris Segal", 
    title: "Director of Strategic Digital Partnerships", 
    company: "CBRE", 
    img: "https://futureproptechsummit.com/image/speakers/Boris%20Segal-21-Largess.jpg", 
    logo: "https://futureproptechsummit.com/image/speakersCompanyLogo/cbre.jpg" 
  },
  { 
    name: "Nicholas Bull", 
    title: "Advisor to the Board", 
    company: "Arms & McGregor International", 
    img: "https://futureproptechsummit.com/image/speakers/Nicholas.png", 
    logo: "https://futureproptechsummit.com/image/speakersCompanyLogo/arms.jpg" 
  },
  { 
    name: "Patrick Nessenthaler", 
    title: "Professor of Real Estate Finance & Real Estate Program Director", 
    company: "University of Louisville College of Business", 
    img: "https://futureproptechsummit.com/image/speakers/10.jpg", 
    logo: "https://futureproptechsummit.com/image/speakersCompanyLogo/U%20of%20L%20College%20of%20Business%20Logo.png" 
  },
  { 
    name: "Rony Dahan", 
    title: "CEO", 
    company: "Vesta", 
    img: "https://futureproptechsummit.com/image/speakers/Rony.jpg", 
    logo: "https://futureproptechsummit.com/image/speakersCompanyLogo/VESTA.png" 
  },
  { 
    name: "Dr. Michael Waters", 
    title: "Programme Director - MSc Real Estate", 
    company: "Heriot-Watt University", 
    img: "https://futureproptechsummit.com/image/speakers/Michael-Waters_Associate.jpg", 
    logo: "https://futureproptechsummit.com/image/speakersCompanyLogo/heriot_watt_university_logo.jpg" 
  },
  { 
    name: "Dr. Abdulla AlWahedi", 
    title: "Chief Executive Officer", 
    company: "Irtikaz Group", 
    img: "https://futureproptechsummit.com/image/speakers/400x400-01.jpg", 
    logo: "https://futureproptechsummit.com/image/speakersCompanyLogo/Logo.jpg" 
  },
  { 
    name: "Norhan Bayomi", 
    title: "Co-Founder", 
    company: "Lamaar.AI", 
    img: "https://futureproptechsummit.com/image/speakers/Norhan%20Bayomi.jpg", 
    logo: "https://futureproptechsummit.com/image/speakersCompanyLogo/norh-logo.jpg" 
  },
  { 
    name: "Grigoriy Striukov", 
    title: "Head of Sales", 
    company: "PRYSM By Manufaqtury", 
    img: "https://futureproptechsummit.com/image/speakers/Grigoriy.jpg", 
    logo: "https://futureproptechsummit.com/image/speakersCompanyLogo/PRISM.png" 
  },
  { 
    name: "Deepika Verma", 
    title: "ESG Manager", 
    company: "Innovo Group", 
    img: "https://futureproptechsummit.com/image/speakers/Deepika_Panel.jpg", 
    logo: "https://futureproptechsummit.com/image/speakersCompanyLogo/innovo.jpg" 
  },
  { 
    name: "Max Saffarini", 
    title: "Head of Sales & Partnerships EMEA", 
    company: "Brightcall.ai", 
    img: "https://futureproptechsummit.com/image/speakers/Max.jpeg", 
    logo: "https://futureproptechsummit.com/image/speakersCompanyLogo/Bright.png" 
  },
  { 
    name: "Matthieu Merchadou", 
    title: "Co-Founder & CEO", 
    company: "Magma", 
    img: "https://futureproptechsummit.com/image/speakers/Matthieu.jpeg", 
    logo: "https://futureproptechsummit.com/image/sponsors/Magma.jpeg" 
  },
  { 
    name: "Dr. Damien Nouvel", 
    title: "Real Estate Strategist and Advisor", 
    company: "", 
    img: "https://futureproptechsummit.com/image/speakers/DR.png", 
    logo: "" 
  },
  { 
    name: "Omnia Alaa", 
    title: "Co-founder & head of Business Development", 
    company: "Voom", 
    img: "https://futureproptechsummit.com/image/speakers/omnia.png", 
    logo: "https://futureproptechsummit.com/image/sponsors/Voom.png" 
  },
  { 
    name: "Tim Popplewell", 
    title: "Owner/CEO", 
    company: "Scintilla", 
    img: "https://futureproptechsummit.com/image/speakers/Tim.png", 
    logo: "https://futureproptechsummit.com/image/speakersCompanyLogo/Scintilla.png" 
  },
  { 
    name: "Clark Povey", 
    title: "COO", 
    company: "Scintilla", 
    img: "https://futureproptechsummit.com/image/speakers/Clark.png", 
    logo: "https://futureproptechsummit.com/image/speakersCompanyLogo/Scintilla.png" 
  },
  { 
    name: "Zacky Sajjad", 
    title: "Director, Head of Business Development and Client Relations", 
    company: "Cavendish Maxwell", 
    img: "https://futureproptechsummit.com/image/speakers/Zacky.png", 
    logo: "https://futureproptechsummit.com/image/speakersCompanyLogo/Cavendish.jpg" 
  },
  { 
    name: "Sunder Jagannathan", 
    title: "Co-founder, and CEO", 
    company: "PropVR", 
    img: "https://futureproptechsummit.com/image/speakers/Sunder.png", 
    logo: "https://futureproptechsummit.com/image/exhibitor/propVR.jpg" 
  },
  { 
    name: "Raj Kapoor", 
    title: "Founder – India Blockchain Alliance, Blockchain Governance Council (India), Emerging Technology Council, The Green Chain Protocol, Web3 on the Sea", 
    company: "India Blockchain Alliance", 
    img: "https://futureproptechsummit.com/image/speakers/Raj%20Kapoor.png", 
    logo: "https://futureproptechsummit.com/image/speakersCompanyLogo/IBA.png" 
  },
  { 
    name: "Talal Al Hammad", 
    title: "Editor in Chief", 
    company: "entARABI", 
    img: "https://futureproptechsummit.com/image/speakers/Talal.jpg", 
    logo: "https://futureproptechsummit.com/image/partners/entArabi.png" 
  },
  { 
    name: "Hubert Abt, FRICS", 
    title: "Founder & CEO", 
    company: "Workcloud24", 
    img: "https://futureproptechsummit.com/image/speakers/Hubert.png", 
    logo: "https://futureproptechsummit.com/image/speakersCompanyLogo/workcloud24.png" 
  },
  { 
    name: "Alex Morari, MRICS", 
    title: "EMEA CEO", 
    company: "PropertyTalents", 
    img: "https://futureproptechsummit.com/image/speakers/Alex.png", 
    logo: "https://futureproptechsummit.com/image/speakersCompanyLogo/PropertyTalents.png" 
  },
  { 
    name: "Qasim Asghar", 
    title: "Founder & CEO", 
    company: "PropQA", 
    img: "https://futureproptechsummit.com/image/speakers/Qasim.jpeg", 
    logo: "https://futureproptechsummit.com/image/speakersCompanyLogo/PropQA.png" 
  },
  { 
    name: "Dr. Vitaly Berezka", 
    title: "Regional Head – Central Asia, MENA & APAC (Dubai, UAE)", 
    company: "PlanRadar", 
    img: "https://futureproptechsummit.com/image/speakers/Vitaly.png", 
    logo: "https://futureproptechsummit.com/image/speakersCompanyLogo/PlanRadar.png" 
  },
  { 
    name: "Jean-Pierre Poulin", 
    title: "Founder & CEO", 
    company: "1VALET", 
    img: "https://futureproptechsummit.com/image/speakers/jean.png", 
    logo: "https://futureproptechsummit.com/image/sponsors/valet.png" 
  },
  { 
    name: "Kshitij Kumar", 
    title: "Founder & CEO", 
    company: "Data Hat AI", 
    img: "https://futureproptechsummit.com/image/speakers/Kshitij.png", 
    logo: "https://futureproptechsummit.com/image/speakersCompanyLogo/DataHat.png" 
  },
  { 
    name: "Ghadi Achkar", 
    title: "Territory Manager for the Middle East & Africa", 
    company: "Airbnb", 
    img: "https://futureproptechsummit.com/image/speakers/Ghadi.png", 
    logo: "https://futureproptechsummit.com/image/speakersCompanyLogo/Airbnb.png" 
  },
  { 
    name: "Yazan Alkhalidi", 
    title: "Chief Commercial Director", 
    company: "MERED", 
    img: "https://futureproptechsummit.com/image/speakers/Yazan.png", 
    logo: "https://futureproptechsummit.com/image/speakersCompanyLogo/MERED.jpeg" 
  },
  { 
    name: "Raghavendra Ramesh", 
    title: "Director, Go-to-Market", 
    company: "Moxo", 
    img: "https://futureproptechsummit.com/image/speakers/Ragha.jpg", 
    logo: "https://futureproptechsummit.com/image/speakersCompanyLogo/Moxo.jpeg" 
  },
  { 
    name: "Juan Tena Florez M.Arch", 
    title: "Digital Services Director", 
    company: "KEO", 
    img: "https://futureproptechsummit.com/image/speakers/Juan.jpg", 
    logo: "https://futureproptechsummit.com/image/speakersCompanyLogo/KEO.png" 
  },
  { 
    name: "Sheikh Muhammad Noman", 
    title: "Founder & CEO", 
    company: "Pegasus", 
    img: "https://futureproptechsummit.com/image/speakers/Sheikh.png", 
    logo: "https://futureproptechsummit.com/image/partners/Pegasus.jpg" 
  },
  { 
    name: "Kubeir Khera", 
    title: "CEO", 
    company: "Propkee", 
    img: "https://futureproptechsummit.com/image/speakers/Kubeir.jpeg", 
    logo: "https://futureproptechsummit.com/image/exhibitor/propkee.png" 
  },
  { 
    name: "Scott W. Greenwald", 
    title: "Founder & CEO", 
    company: "Three Space Lab", 
    img: "https://futureproptechsummit.com/image/speakers/Scott.png", 
    logo: "https://futureproptechsummit.com/image/exhibitor/ThreeSpace.png" 
  },
  { 
    name: "Sofia Fominova", 
    title: "Co-founder", 
    company: "Net0", 
    img: "https://futureproptechsummit.com/image/speakers/Sofia.jpeg", 
    logo: "https://futureproptechsummit.com/image/speakersCompanyLogo/Net.png" 
  },
  { 
    name: "Dr. Carolina Rios", 
    title: "Associate Partner - Head of Virtual Assets", 
    company: "KARM", 
    img: "https://futureproptechsummit.com/image/speakers/Carolina.jpg", 
    logo: "https://futureproptechsummit.com/image/speakersCompanyLogo/karm.png" 
  },
  { 
    name: "Matt Myers", 
    title: "Assistant Professor-Real Estate", 
    company: "Heriot-Watt University, Dubai", 
    img: "https://futureproptechsummit.com/image/speakers/Matt.png", 
    logo: "https://futureproptechsummit.com/image/speakersCompanyLogo/Harriot.png" 
  },
  { 
    name: "Ravi Kumar Sapata", 
    title: "Founder & CEO", 
    company: "Proptechbuzz", 
    img: "https://futureproptechsummit.com/image/speakers/Ravi.png", 
    logo: "https://futureproptechsummit.com/image/partners/PTB.png" 
  },
  { 
    name: "Himanshu Kumar", 
    title: "Founder & CEO", 
    company: "Leadrat", 
    img: "https://futureproptechsummit.com/image/speakers/Himanshu.png", 
    logo: "https://futureproptechsummit.com/image/exhibitor/leadRat.png" 
  },
  { 
    name: "Ayush Puri", 
    title: "Anarock Channel Partner & Anacity Intl.", 
    company: "Anarock", 
    img: "https://futureproptechsummit.com/image/speakers/Aayush.png", 
    logo: "https://futureproptechsummit.com/image/speakersCompanyLogo/Anacity.png" 
  },
  { 
    name: "Farah Ghanem", 
    title: "Head of Climate Change & Policies", 
    company: "Alpin", 
    img: "https://futureproptechsummit.com/image/speakers/farahG.png", 
    logo: "https://futureproptechsummit.com/image/speakersCompanyLogo/Alpin.png" 
  },
  { 
    name: "Riz Ahmed", 
    title: "CEO", 
    company: "SmartCrowd", 
    img: "https://futureproptechsummit.com/image/speakers/Riz.png", 
    logo: "https://futureproptechsummit.com/image/speakersCompanyLogo/SmartCrowd.png" 
  }
];

function SpeakerCard({ speaker }: { speaker: typeof speakers[0] }) {
  const [imgError, setImgError] = useState(false);
  const [logoError, setLogoError] = useState(false);
  
  return (
    <div className="mx-3 w-56 sm:w-64 flex-shrink-0 bg-gradient-to-r from-[#041337] via-primary to-[#041337] rounded-xl overflow-hidden shadow-lg h-[350px] sm:h-[380px] flex flex-col">
      <div className="relative w-full h-56 sm:h-72 bg-gray-800">
        {!imgError ? (
          <img 
            src={speaker.img} 
            alt={speaker.name} 
            className="w-full h-full object-cover transition duration-300"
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
      <div className="m-10 p-3 sm:p-4 sm:pt-0 flex flex-col text-center justify-between items-center flex-1">
        <div className="p-2 bg-white backdrop-blur-sm -mb-6 -translate-y-7 border border-primary rounded-lg">
          <div className="relative h-8 w-20 sm:h-9">
            {!logoError && speaker.logo ? (
              <img 
                src={speaker.logo} 
                alt={`${speaker.name} company logo`} 
                className="w-full h-full object-contain"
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