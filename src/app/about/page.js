import { Building2, Globe2, Users, Award } from "lucide-react";

const stats = [
  { icon: Building2, label: "Prime Properties", value: "100%" },
  { icon: Globe2, label: "Foreign Ownership Support", value: "Full" },
  { icon: Users, label: "Client Focus", value: "Indian, Asian & Global" },
  { icon: Award, label: "Trusted Guidance", value: "End-to-End" },
];

export default function About() {
  return (
    <div>
      {/* Page Header */}
      <section className="bg-[#0b1f3a] text-white py-20 px-5 text-center">
        <p className="text-[#d4af37] font-semibold tracking-wide mb-2">ABOUT US</p>
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Indus Corporation FZC LLC</h1>
        <p className="text-white/70 max-w-2xl mx-auto">
          Your trusted real estate consultancy in Dubai, connecting Indian, Asian & overseas
          clients to premium residential, commercial & corporate properties.
        </p>
      </section>

      {/* Who We Are */}
      <section className="max-w-5xl mx-auto px-5 py-16 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl font-bold mb-4">Who We Are</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            Indus Corporation FZC LLC is a Dubai-based real estate consultancy operating from
            Sharjah Publishing City Free Zone, dedicated to helping investors and homebuyers
            find the right property in one of the world's most dynamic real estate markets.
          </p>
          <p className="text-gray-600 leading-relaxed">
            We specialize in residential, commercial, and corporate properties, with a strong
            focus on serving Indian, Asian, and overseas clients looking to invest in Dubai's
            booming market. From sea-facing luxury apartments to business-ready commercial
            spaces, we guide every client from research to ownership and beyond.
          </p>
        </div>
        <div className="relative h-72 rounded-xl overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=1600&auto=format&fit=crop"
            alt="Company Team"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-gray-50 py-16 px-5">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
            <h3 className="text-2xl font-bold mb-3 text-[#0b1f3a]">Our Mission</h3>
            <p className="text-gray-600 leading-relaxed">
              To simplify real estate investment in Dubai for overseas clients by offering
              expert local market knowledge, carefully curated properties, and end-to-end
              support from research to ownership.
            </p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
            <h3 className="text-2xl font-bold mb-3 text-[#0b1f3a]">Our Vision</h3>
            <p className="text-gray-600 leading-relaxed">
              To be the most trusted bridge between international investors and Dubai's
              real estate opportunities, building long-term wealth and lasting partnerships.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-6xl mx-auto px-5 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((s, i) => (
            <div key={i}>
              <div className="w-14 h-14 mx-auto mb-3 rounded-full border-2 border-[#d4af37] flex items-center justify-center">
                <s.icon className="text-[#d4af37]" size={26} />
              </div>
              <h4 className="font-bold text-lg text-[#0b1f3a]">{s.value}</h4>
              <p className="text-sm text-gray-500">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-[#0b1f3a] text-white py-16 px-5">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-10">
            Your Property. <span className="text-[#d4af37]">Our Expertise.</span> Your Wealth.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { title: "Expert Advice", desc: "Local market knowledge you can trust." },
              { title: "Carefully Curated", desc: "Premium properties in prime locations." },
              { title: "End-to-End Support", desc: "From research to ownership & beyond." },
              { title: "Your Wealth", desc: "Our mission. Your legacy." },
            ].map((item, i) => (
              <div key={i}>
                <h3 className="text-[#d4af37] font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-white/60">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
