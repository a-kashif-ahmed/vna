"use client";
import { useEffect, useState } from "react";

const stats = [
  { label: "Exhibitors & Sponsors", value: 250, suffix: "+" },
  { label: "Speakers", value: 150, suffix: "+" },
  { label: "Delegates", value: 5000, suffix: "+" },
  { label: "Business Attendees", value: 3000, suffix: "+" },
  { label: "Partners", value: 100, suffix: "+" },
  { label: "C Level Participation", value: 60, suffix: "%+" },
  { label: "Business Meetings", value: 2000, suffix: "+" },
  { label: "Content Rich Conference", value: 40, suffix: " hrs+" },
];

function AnimatedNumber({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          let start = 0;
          const duration = 2000;
          const increment = value / (duration / 16);
          const timer = setInterval(() => {
            start += increment;
            if (start >= value) {
              setCount(value);
              clearInterval(timer);
            } else {
              setCount(Math.floor(start));
            }
          }, 16);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    
    const element = document.getElementById(`stat-${value}`);
    if (element) observer.observe(element);
    
    return () => observer.disconnect();
  }, [value]);
  
  return (
    <div id={`stat-${value}`} className="text-3xl sm:text-4xl font-bold">
      {count}{suffix}
    </div>
  );
}

export default function EventNumbers() {
  return (
    <section className="w-full bg-white py-8">
      <div className="container mx-auto px-4 flex flex-col lg:flex-row items-start justify-between gap-8">
        <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-semibold leading-tight text-secondary-foreground">
          Event In <span className="block text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold">Numbers</span>
          <span className="block mt-2 text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl font-light">3rd Edition</span>
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 items-stretch">
          {stats.map((stat, idx) => (
            <div key={idx} className="px-6 flex flex-col items-center justify-center bg-gradient-to-tr from-secondary-foreground to-primary text-white rounded-2xl py-6">
              <AnimatedNumber value={stat.value} suffix={stat.suffix} />
              <div className="mt-3 text-center text-sm sm:text-base font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}