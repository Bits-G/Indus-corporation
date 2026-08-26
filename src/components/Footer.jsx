import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0b1f3a] text-white/80 pt-12 pb-6 px-5">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <h3 className="text-xl font-bold text-white mb-3">Indus Corporation FZC LLC</h3>
          <p className="text-sm leading-relaxed">
            Real Estate Consultancy in Dubai — dealing in residential, commercial & corporate properties for Indian, Asian & overseas clients.
          </p>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-3">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/about" className="hover:text-[#d4af37]">About Us</Link></li>
            <li><Link href="/projects" className="hover:text-[#d4af37]">Our Projects</Link></li>
            <li><Link href="/services" className="hover:text-[#d4af37]">Our Services</Link></li>
            <li><Link href="/testimonials" className="hover:text-[#d4af37]">Testimonials</Link></li>
            <li><Link href="/contact" className="hover:text-[#d4af37]">Contact</Link></li>
          </ul>
        </div>

        <div className="space-y-3 text-sm">
          <h4 className="text-white font-semibold mb-3">Contact Us</h4>
          <p className="flex items-center gap-2"><Phone size={16} /> +971 56 385 9150</p>
          <p className="flex items-center gap-2"><Mail size={16} /> induscorpuae@gmail.com</p>
          <p className="flex items-center gap-2"><MapPin size={16} /> Business Centre, Sharjah Publishing City Free Zone, Sharjah, UAE</p>
        </div>
      </div>

      <div className="text-center text-xs text-white/50 mt-10 border-t border-white/10 pt-4">
        (c) {new Date().getFullYear()} Indus Corporation FZC LLC. All rights reserved.
      </div>
    </footer>
  );
}
