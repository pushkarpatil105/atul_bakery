"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { siteConfig } from "@/site.config";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/cakes", label: "Our Cakes" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="w-full z-50 sticky top-0">
      {/* Top Banner Strip */}
      <div className="bg-primary text-white text-[11px] py-2 px-4 border-b border-white/10 font-body hidden md:block">
        <div className="container-bakery flex justify-between items-center">
          <div className="flex items-center gap-1.5">
            <span>🎁</span>
            <span>Subscribe & Save 15% on first order</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">🌱 100% Eggless Options</span>
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            <span className="flex items-center gap-1">🚚 Same Day Delivery</span>
          </div>
        </div>
      </div>

      <header className="glass">
      <div className="container-bakery">
        <div className="flex items-center justify-between h-[72px]">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-11 h-11 rounded-full overflow-hidden border-2 border-accent/25 bg-[#2B1B15] flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300">
              <Image
                src="/logo.png"
                alt="Atul Bakery Logo"
                fill
                className="object-cover scale-110"
                sizes="44px"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-heading text-xl font-bold text-primary leading-tight">
                {siteConfig.name}
              </span>
              <span className="text-[10px] font-body text-primary-light tracking-[0.2em] uppercase leading-none">
                {siteConfig.tagline}
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-4 lg:gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-3 lg:px-4 py-2 text-sm font-medium font-body transition-colors duration-200 rounded-full ${
                  pathname === link.href
                    ? "text-accent"
                    : "text-primary hover:text-accent"
                }`}
              >
                {link.label}
                {pathname === link.href && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute bottom-0 left-3 right-3 h-[2px] bg-accent rounded-full"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            ))}
          </nav>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <a
              href={`tel:${siteConfig.contact.phone}`}
              className="hidden sm:inline-flex btn btn-primary text-sm"
            >
              <Phone size={16} />
              <span className="hidden lg:inline">Call Us</span>
            </a>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 rounded-full hover:bg-cream-dark transition-colors"
              aria-label="Toggle menu"
              id="mobile-menu-toggle"
            >
              {isOpen ? (
                <X size={24} className="text-primary" />
              ) : (
                <Menu size={24} className="text-primary" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden overflow-hidden border-t border-primary/10"
          >
            <div className="container-bakery py-4 space-y-1">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`block px-4 py-3 rounded-xl text-base font-medium font-body transition-all duration-200 ${
                      pathname === link.href
                        ? "bg-accent/10 text-accent"
                        : "text-primary hover:bg-cream-dark hover:text-accent"
                    }`}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="pt-2"
              >
                <a
                  href={`tel:${siteConfig.contact.phone}`}
                  className="btn btn-primary w-full text-center"
                >
                  <Phone size={16} />
                  Call Us Now
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      </header>
    </div>
  );
}
