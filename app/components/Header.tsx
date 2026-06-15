"use client";
import { useState } from "react";
import { Menu, X, ChevronDown, Home } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow backdrop-blur">
      <AnnouncementBar />
      
      <nav className="container mx-auto px-4">
        <div className="flex items-end justify-between py-4">
          <Link href="/" className="flex min-w-0 items-center overflow-hidden">
            <Image 
              src="https://futureproptechsummit.com/_next/static/media/logo.10bafb9b.png"
              alt="FPS26 Logo" 
              width={171} 
              height={70} 
              className="h-12 md:h-14 w-auto object-contain"
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex justify-center space-x-2 flex-wrap">
            <Link href="/" className="inline-flex items-center justify-center px-1 py-2">
              <Home size={16} />
            </Link>
            <NavLink href="/about">About</NavLink>
            <DropdownMenu title="Exhibition" items={[
              { href: "/exhibition/why", label: "Why Exhibit" },
              { href: "/exhibition/exhibitors", label: "Previous Exhibitors" },
              { href: "/sponsors", label: "Previous Sponsors" }
            ]} />
            <DropdownMenu title="Sponsors" items={[
              { href: "/sponsors/why", label: "Why Sponsor" },
              { href: "/sponsors", label: "Previous Sponsors" }
            ]} />
            <DropdownMenu title="Conference" items={[
              { href: "/conference/about", label: "Conference Overview" },
              { href: "/conference/speakers", label: "Speakers" }
            ]} />
            <NavLink href="/partners">Partners</NavLink>
            <NavLink href="/participants">Participants</NavLink>
            <DropdownMenu title="More" items={[
              { href: "/outlook", label: "Market Outlook" },
              { href: "/blogs", label: "News & Blogs" },
              { href: "/faq", label: "FAQs" }
            ]} />
          </div>

          {/* Desktop Buttons */}
          <div className="hidden lg:flex gap-4 items-center">
            <Link href="/register/meeting">
              <button className="group border-2 animate-bounce cursor-pointer rounded-full border-primary bg-white px-4 py-2 text-sm font-extrabold text-primary">
                Book a Meeting
              </button>
            </Link>
            <Link href="/register">
              <button className="bg-secondary text-secondary-foreground hover:bg-secondary/90 px-6 py-2 rounded-full text-sm font-medium">
                Register Now
              </button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden pb-10">
            {/* Mobile nav items - simplified for brevity */}
            <div className="space-y-2">
              <MobileNavLink href="/">Home</MobileNavLink>
              <MobileNavLink href="/about">About</MobileNavLink>
              <MobileNavLink href="/partners">Partners</MobileNavLink>
              <MobileNavLink href="/participants">Participants</MobileNavLink>
              <div className="pt-6 space-y-3">
                <Link href="/register/meeting">
                  <button className="w-full border-2 border-primary rounded-full px-4 py-2 text-primary">
                    Book a Meeting
                  </button>
                </Link>
                <Link href="/register">
                  <button className="w-full bg-primary text-white rounded-full px-4 py-2">
                    Register Now
                  </button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

// Helper Components
function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="group relative px-1 py-2 font-medium text-secondary-foreground">
      {children}
      <span className="absolute bottom-0 left-0 h-1 w-full origin-right scale-x-0 bg-secondary transition-transform group-hover:scale-x-100" />
    </Link>
  );
}

function DropdownMenu({ title, items }: { title: string; items: { href: string; label: string }[] }) {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div className="relative group" onMouseEnter={() => setIsOpen(true)} onMouseLeave={() => setIsOpen(false)}>
      <button className="group relative flex items-center gap-1 px-1 py-2 font-medium text-secondary-foreground">
        {title} <ChevronDown size={16} />
        <span className="absolute bottom-0 left-0 h-1 w-full origin-right scale-x-0 bg-secondary transition-transform group-hover:scale-x-100" />
      </button>
      {isOpen && (
        <div className="absolute left-0 top-full z-50 w-48 bg-white shadow-lg rounded-md overflow-hidden">
          {items.map((item) => (
            <Link key={item.href} href={item.href} className="block px-4 py-2 text-sm text-primary hover:bg-primary hover:text-white transition">
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

function MobileNavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="block px-3 py-2 text-sm font-medium text-secondary-foreground hover:text-secondary">
      {children}
    </Link>
  );
}

// Import AnnouncementBar - make sure to import it at the top
import AnnouncementBar from "./AnnouncementBar";