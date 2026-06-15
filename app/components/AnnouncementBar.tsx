"use client";
import { Ticket } from "lucide-react";
import Link from "next/link";

export default function AnnouncementBar() {
  return (
    <div className="relative w-full overflow-hidden bg-secondary backdrop-blur-md">
      <Link href="/register?t=delegate">
        <div className="animate-marquee flex whitespace-nowrap">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="flex shrink-0 items-center gap-24 px-12 py-2 text-xs font-medium tracking-wide text-white/80 sm:text-base">
              <div className="flex items-center gap-6">
                <Ticket className="text-secondary-foreground" size={20} />
                <span className="text-secondary-foreground">
                  EARLY BIRD PRICES ARE NOW LIVE - Secure Your Pass at the Best Available Rate!
                </span>
                <button className="bg-primary text-primary-foreground shadow-md hover:bg-primary/90 px-6 py-1 rounded-full text-sm">
                  Register Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </Link>
    </div>
  );
}