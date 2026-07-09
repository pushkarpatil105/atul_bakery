import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { siteConfig } from "@/site.config";

function InstagramIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/cakes", label: "Our Cakes" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

const categoryLinks = [
  { href: "/cakes?category=Wedding+Cake", label: "Wedding Cakes" },
  { href: "/cakes?category=Birthday+Cake", label: "Birthday Cakes" },
  { href: "/cakes?category=Anniversary+Cake", label: "Anniversary Cakes" },
  { href: "/cakes?category=Photo+Cake", label: "Photo Cakes" },
  { href: "/cakes?category=Cookies", label: "Cookies" },
  { href: "/cakes?category=Bread+%26+Pastries", label: "Bread & Pastries" },
];

export function Footer() {
  return (
    <footer className="bg-primary text-white/80">
      {/* Main Footer */}
      <div className="container-bakery py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="relative w-11 h-11 rounded-full overflow-hidden border border-accent/25 bg-[#2B1B15] flex items-center justify-center">
                <Image
                  src="/logo.png"
                  alt="Atul Bakery Logo"
                  fill
                  className="object-cover scale-110"
                  sizes="44px"
                />
              </div>
              <div>
                <h3 className="font-heading text-xl font-bold text-white leading-tight">
                  {siteConfig.name}
                </h3>
                <span className="text-[10px] tracking-[0.2em] uppercase text-accent">
                  {siteConfig.tagline}
                </span>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-white/60 mb-6">
              Baking happiness since the very beginning. Every cake tells a
              story, every bite is a celebration. We use the finest ingredients
              to create memories that last forever.
            </p>
            <div className="flex gap-3">
              <a
                href={siteConfig.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent transition-colors duration-300"
                aria-label="Instagram"
              >
                <InstagramIcon size={18} />
              </a>
              <a
                href={siteConfig.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent transition-colors duration-300"
                aria-label="Facebook"
              >
                <FacebookIcon size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg font-bold text-white mb-5">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 hover:text-accent transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-heading text-lg font-bold text-white mb-5">
              Categories
            </h4>
            <ul className="space-y-3">
              {categoryLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 hover:text-accent transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading text-lg font-bold text-white mb-5">
              Visit Us
            </h4>
            <div className="space-y-4">
              <div className="flex gap-3 items-start">
                <MapPin
                  size={18}
                  className="text-accent mt-0.5 flex-shrink-0"
                />
                <span className="text-sm text-white/60">
                  {siteConfig.contact.address}
                </span>
              </div>
              <div className="flex gap-3 items-center">
                <Phone size={18} className="text-accent flex-shrink-0" />
                <a
                  href={`tel:${siteConfig.contact.phone}`}
                  className="text-sm text-white/60 hover:text-accent transition-colors"
                >
                  {siteConfig.contact.phone}
                </a>
              </div>
              <div className="flex gap-3 items-center">
                <Mail size={18} className="text-accent flex-shrink-0" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="text-sm text-white/60 hover:text-accent transition-colors"
                >
                  {siteConfig.contact.email}
                </a>
              </div>
              <div className="flex gap-3 items-start">
                <Clock
                  size={18}
                  className="text-accent mt-0.5 flex-shrink-0"
                />
                <span className="text-sm text-white/60">
                  {siteConfig.contact.hours}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container-bakery py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/40">
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights
            reserved.
          </p>
          <p className="text-xs text-white/40">
            Made with 🧡 and a sprinkle of magic
          </p>
        </div>
      </div>
    </footer>
  );
}
