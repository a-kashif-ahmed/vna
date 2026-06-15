import Image from "next/image";
import Link from "next/link";
import { MapPin, X } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-bl from-primary to-black text-white">
      <div className="container mx-auto px-4 py-14">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Section */}
          <div className="space-y-8 lg:col-span-4">
            <Image src="https://futureproptechsummit.com/_next/static/media/logo-light.d591b905.png" alt="Event Logo" width={200} height={80} className="h-16 w-auto" />
            <div className="space-y-2">
              <p className="text-xs tracking-wide uppercase opacity-60">Organized By</p>
              <Image src="https://futureproptechsummit.com/_next/static/media/maxpoLogo.f004269b.png" alt="Co-located logo" width={150} height={35} className="h-8 w-auto" />
            </div>
            
            {/* <div className="flex gap-3">
              <SocialLink href="https://www.linkedin.com/showcase/future-proptech-summit" icon={Linkedin} />
              <SocialLink href="https://www.facebook.com/futureproptechsummit" icon={Facebook} />
              <SocialLink href="https://www.instagram.com/futureproptechsummit/" icon={Instagram} />
              <SocialLink href="https://www.youtube.com/@futureproptechsummit" icon={Youtube} />
              <SocialLink href="https://x.com/Future_Proptech" icon={X} />
            </div> */}
            
            <div className="flex flex-col gap-4 md:flex-row">
              <AddressBlock 
                title="Head Office"
                lines={["Citadel Tower", "Marasi Dr, Business Bay", "United Arab Emirates"]}
              />
              <AddressBlock 
                title="Registered Office"
                lines={["7901 4TH ST N STE 300", "ST. PETERSBURG, 33702", "Florida, USA"]}
              />
            </div>
          </div>
          
          {/* Right Section - Links */}
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-8">
            <FooterLinks title="Sponsorship" links={[
              { href: "/sponsors/why", label: "Why Sponsor" },
              { href: "/register?type=sponsor", label: "Sponsorship Enquiry" }
            ]} />
            <FooterLinks title="Exhibition" links={[
              { href: "/exhibition/why", label: "Why Exhibit" },
              { href: "/exhibition/exhibitors", label: "Exhibitors" },
              { href: "/register?type=exhibitor", label: "Exhibit at #FPS" }
            ]} />
            <FooterLinks title="Conference" links={[
              { href: "/conference/about", label: "About" },
              { href: "/conference/speakers", label: "Speakers" },
              { href: "/register?type=speaker", label: "Speaking Opportunity" }
            ]} />
            <FooterLinks title="Partners" links={[
              { href: "/partners", label: "Partners" },
              { href: "/register", label: "Become a Partner" }
            ]} />
            <FooterLinks title="Quick Links" links={[
              { href: "/about", label: "About Us" },
              { href: "/outlook", label: "Market Outlook" },
              { href: "/faq", label: "FAQs" },
              { href: "/blogs", label: "News & Blogs" },
              { href: "/participants", label: "Participants" },
              { href: "/information/scam-alert", label: "Scam Alert" }
            ]} />
            <FooterLinks title="Contact Us" links={[
              { href: "tel:16452063349", label: "+1 6452063349" },
              { href: "tel:+971509431529", label: "+971 509431529" },
              { href: "tel:+917780985893", label: "+91 7780 985 893" },
              { href: "mailto:info@futureproptechsummit.com", label: "info@futureproptechsummit.com", className: "break-all" }
            ]} />
          </div>
        </div>
      </div>
      
      <div className="border-t border-white/10 py-6 text-center text-xs opacity-70">
        <Link href="/terms">Terms & Conditions</Link>
        <span className="mx-2">|</span>
        <Link href="/privacypolicy">Privacy Policy</Link>
      </div>
    </footer>
  );
}

// Helper Components
function SocialLink({ href, icon: Icon }: { href: string; icon: any }) {
  return (
    <Link href={href} target="_blank" className="flex h-8 w-8 items-center justify-center rounded-md bg-[#D9D9D9] text-black hover:bg-secondary hover:text-white transition">
      <Icon size={16} />
    </Link>
  );
}

function AddressBlock({ title, lines }: { title: string; lines: string[] }) {
  return (
    <div className="flex gap-3 text-sm leading-relaxed opacity-80">
      <MapPin className="mt-1 h-5 w-5 shrink-0" />
      <div>
        <p className="font-medium opacity-100">{title}</p>
        {lines.map((line, idx) => (
          <p key={idx}>{line}</p>
        ))}
      </div>
    </div>
  );
}

function FooterLinks({ title, links }: { title: string; links: { href: string; label: string; className?: string }[] }) {
  return (
    <div className="space-y-4">
      <h3 className="text-sm font-semibold uppercase">{title}</h3>
      <ul className="space-y-2 text-sm opacity-60">
        {links.map((link, idx) => (
          <li key={idx}>
            <Link href={link.href} className={link.className || "hover:opacity-100 transition"}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}