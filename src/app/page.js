import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Waves, Sparkles, TrendingUp, MapPin, ShieldCheck, ArrowRight } from "lucide-react";

const highlights = [
  { icon: Waves, title: "Breathtaking Sea Views", desc: "Panoramic views of the Arabian Gulf." },
  { icon: Sparkles, title: "Premium Lifestyle", desc: "Luxury amenities for a resort-style living." },
  { icon: TrendingUp, title: "Smart Investment", desc: "High rental demand & strong capital appreciation." },
  { icon: MapPin, title: "Prime Locations", desc: "Strategically located in Dubai's most prestigious areas." },
  { icon: ShieldCheck, title: "Secure Future", desc: "Safe investment with long-term returns." },
];

export default async function Home() {
  const projects = await prisma.project.findMany({
    orderBy: { createdAt: "desc" },
    take: 3,
  });

  return (
    <div>
      {/* Hero Section */}
      <section
        className="relative min-h-[90vh] flex items-center bg-cover bg-center"
        style={{ backgroundImage: "url('/images/hero-bg.jpg')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b1f3a]/90 via-[#0b1f3a]/60 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-5 py-24">
          <p className="text-[#d4af37] font-semibold tracking-wide mb-3">INDUS CORPORATION FZC LLC</p>
          <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-4">
            Sea Facing Projects <br /> in Dubai
          </h1>
          <p className="text-white/80 text-lg max-w-xl mb-8">
            Wake up to the view. Invest in excellence. Experience luxury living by the sea with
            world-class amenities, iconic views and unmatched lifestyle.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/projects"
              className="bg-[#d4af37] text-[#0b1f3a] font-semibold px-6 py-3 rounded-full hover:bg-[#c9a227] transition-colors flex items-center gap-2"
            >
              Explore Projects <ArrowRight size={18} />
            </Link>
            <Link
              href="/contact"
              className="border border-white/40 text-white font-semibold px-6 py-3 rounded-full hover:bg-white/10 transition-colors"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="max-w-7xl mx-auto px-5 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
          {highlights.map((item, i) => (
            <div key={i} className="text-center">
              <div className="w-14 h-14 mx-auto mb-3 rounded-full border-2 border-[#d4af37] flex items-center justify-center">
                <item.icon className="text-[#d4af37]" size={26} />
              </div>
              <h3 className="font-semibold text-sm mb-1">{item.title}</h3>
              <p className="text-xs text-gray-500">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why Dubai 2026 */}
      <section className="bg-[#0b1f3a] text-white py-16 px-5">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-3">
            Invest in Dubai. <span className="text-[#d4af37]">Invest in Your Future.</span>
          </h2>
          <p className="text-white/70 max-w-2xl mx-auto mb-10">
            2026 is the year to turn opportunity into ownership. Dubai's real estate market
            continues to set new records, driven by population growth, tourism boom and investor confidence.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { title: "High ROI", desc: "Attractive rental yields & strong capital appreciation." },
              { title: "Global Hub", desc: "A magnet for investors, talent & businesses." },
              { title: "Safe & Stable", desc: "World-class infrastructure with political stability." },
              { title: "Future Ready", desc: "Mega projects shaping a smarter tomorrow." },
            ].map((item, i) => (
              <div key={i}>
                <h3 className="text-[#d4af37] font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-white/60">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Preview */}
      <section className="max-w-7xl mx-auto px-5 py-16">
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-3xl font-bold">Our Projects</h2>
          <Link href="/projects" className="text-[#d4af37] font-semibold flex items-center gap-1 hover:underline">
            View All <ArrowRight size={16} />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((p) => (
            <div key={p.id} className="rounded-xl overflow-hidden border border-gray-200 hover:shadow-xl transition-shadow">
              <div className="relative h-64">
                <img src={p.image} alt={p.title} className="w-full h-full object-cover object-top" />
              </div>
              <div className="p-5">
                <p className="text-xs text-[#d4af37] font-semibold mb-1">{p.location}</p>
                <h3 className="font-bold text-lg mb-2">{p.title}</h3>
                <p className="text-sm text-gray-500">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-[#d4af37] py-12 px-5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <h2 className="text-2xl md:text-3xl font-bold text-[#0b1f3a]">
            Let's Build Wealth Together.
          </h2>
          <Link
            href="/contact"
            className="bg-[#0b1f3a] text-white font-semibold px-6 py-3 rounded-full hover:bg-[#132a4d] transition-colors"
          >
            Contact Us Today
          </Link>
        </div>
      </section>
    </div>
  );
}
