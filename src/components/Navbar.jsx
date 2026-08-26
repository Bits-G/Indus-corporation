"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, Phone } from "lucide-react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Our Projects", href: "/projects" },
  { name: "Our Services", href: "/services" },
  { name: "Testimonials", href: "/testimonials" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-[#0b1f3a]/95 backdrop-blur-sm shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-5 py-3">
        <Link href="/" className="flex items-center gap-2">
          <Image src="/images/logo.png" alt="Indus Corporation FZC LLC" width={150} height={58} priority />
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="text-white/90 hover:text-[#d4af37] font-medium transition-colors">
              {link.name}
            </Link>
          ))}
        </nav>

        <a href="tel:+971563859150" className="hidden md:flex items-center gap-2 bg-[#d4af37] text-[#0b1f3a] font-semibold px-4 py-2 rounded-full hover:bg-[#c9a227] transition-colors">
          <Phone size={16} /> +971 56 385 9150
        </a>

        <button className="md:hidden text-white" onClick={() => setOpen(!open)}>
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-[#0b1f3a] px-5 pb-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className="text-white/90 hover:text-[#d4af37] font-medium">
              {link.name}
            </Link>
          ))}
          <a href="tel:+971563859150" className="text-[#d4af37] font-semibold">
            Call: +971 56 385 9150
          </a>
        </div>
      )}
    </header>
  );
}
