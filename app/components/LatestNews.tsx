// components/LatestNews.tsx
"use client";
import Link from "next/link";
import { useState } from "react";

const news = [
  {
    date: "8/6/2026",
    title: "BGO Properties and Visitt Announce Strategic Partnership to Advance AI-Powered Property Operations Across Canada",
    author: "Nazish Shah",
    image: "https://cdn.sanity.io/images/lkx52zyw/production/1e84b396a9014d80e33bc1e6bfe9ed67dcf26798-3840x2160.jpg"
  },
  {
    date: "4/6/2026",
    title: "Zendure and Sunergy Join Forces to Advance Smart Home Energy Management in the Netherlands",
    author: "Nazish Shah",
    image: "https://cdn.sanity.io/images/lkx52zyw/production/6638c778d9f8d987d43e925e363da60693ef8d79-3840x2160.jpg"
  },
  {
    date: "2/6/2026",
    title: "Future PropTech Summit Returns to Dubai for its Third Edition: Global Capital, Innovation and Real Estate Converge",
    author: "Urwa A. Beigh",
    image: "https://cdn.sanity.io/images/lkx52zyw/production/a139994706866c09d7bcda07e453129f8705e8ab-3840x2160.jpg"
  }
];

function NewsCard({ item, index }: { item: typeof news[0]; index: number }) {
  const [imgError, setImgError] = useState(false);
  
  return (
    <Link key={index} href={`/blog/${index}`} className="group cursor-pointer overflow-hidden rounded-xl border-2 border-sky-500 shadow-xs hover:shadow-2xl shadow-primary transition-all duration-300">
      <div className="relative w-full h-48 overflow-hidden bg-gray-100">
        {!imgError ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img 
            src={item.image} 
            alt={item.title} 
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            onError={() => setImgError(true)}
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-900 to-blue-700">
            <span className="text-white text-center px-4 text-sm">Image unavailable</span>
          </div>
        )}
      </div>
      <div className="bg-white p-4">
        <p className="text-xs text-sky-500">Posted on {item.date}</p>
        <h3 className="font-semibold text-blue-950 text-sm mt-2 line-clamp-2 group-hover:text-primary transition">
          {item.title}
        </h3>
        <p className="mt-2 text-xs text-gray-500">by {item.author}</p>
      </div>
    </Link>
  );
}

export default function LatestNews() {
  return (
    <section className="bg-white py-8">
      <div className="container mx-auto px-4">
        <h2 className="mb-8 text-2xl text-center sm:text-4xl md:text-5xl font-semibold leading-snug">
          Latest In PropTech
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {news.map((item, idx) => (
            <NewsCard key={idx} item={item} index={idx} />
          ))}
        </div>
        
        <div className="text-center">
          <Link href="/blogs">
            <button className="bg-secondary text-secondary-foreground shadow-lg shadow-secondary/40 hover:bg-secondary/90 px-6 py-2 rounded-full text-sm font-medium">
              View All Blogs
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}