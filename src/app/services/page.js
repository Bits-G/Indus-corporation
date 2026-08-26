import { Home, Building, Briefcase, Search, FileCheck, TrendingUp, Handshake, Globe } from "lucide-react";

const services = [
  {
    icon: Home,
    title: "Residential Property Sales",
    desc: "Curated selection of apartments, villas & townhouses across Dubai's most sought-after communities, matched to your lifestyle and budget.",
  },
  {
    icon: Building,
    title: "Commercial Property Solutions",
    desc: "Office spaces, retail units and warehouses for businesses looking to establish or expand their presence in Dubai's growing economy.",
  },
  {
    icon: Briefcase,
    title: "Corporate Real Estate Advisory",
    desc: "Strategic guidance for companies acquiring or leasing corporate real estate, including free zone properties and business hubs.",
  },
  {
    icon: Search,
    title: "Property Search & Shortlisting",
    desc: "We do the legwork — researching the market and shortlisting properties that match your exact criteria, saving you time and effort.",
  },
  {
    icon: FileCheck,
    title: "Documentation & Legal Support",
    desc: "End-to-end assistance with paperwork, contracts, and compliance so your investment process is smooth and stress-free.",
  },
  {
    icon: TrendingUp,
    title: "Investment Advisory",
    desc: "Data-driven insights on rental yields, capital appreciation, and emerging hotspots to help you make confident investment decisions.",
  },
  {
    icon: Handshake,
    title: "End-to-End Transaction Support",
    desc: "From first enquiry to final handover, our team manages every step of the buying or leasing process on your behalf.",
  },
  {
    icon: Globe,
    title: "Overseas Client Assistance",
    desc: "Specialized support for Indian, Asian & international clients — remote consultations, virtual tours, and NRI-friendly processes.",
  },
];

const process = [
  { step: "01", title: "Consultation", desc: "We understand your goals, budget and preferences." },
  { step: "02", title: "Property Matching", desc: "We shortlist properties tailored to your needs." },
  { step: "03", title: "Site Visits / Virtual Tours", desc: "In-person or remote viewings, your choice." },
  { step: "04", title: "Closing & Handover", desc: "We handle documentation through to final ownership." },
];

export default function Services() {
  return (
    <div>
      {/* Page Header */}
      <section className="bg-[#0b1f3a] text-white py-20 px-5 text-center">
        <p className="text-[#d4af37] font-semibold tracking-wide mb-2">OUR SERVICES</p>
        <h1 className="text-4xl md:text-5xl font-bold mb-4">End-to-End Real Estate Solutions</h1>
        <p className="text-white/70 max-w-2xl mx-auto">
          From first enquiry to final ownership, we support residential, commercial & corporate
          clients at every step of their Dubai real estate journey.
        </p>
      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto px-5 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((s, i) => (
            <div
              key={i}
              className="p-6 rounded-xl border border-gray-200 hover:border-[#d4af37] hover:shadow-lg transition-all"
            >
              <div className="w-12 h-12 rounded-full bg-[#0b1f3a] flex items-center justify-center mb-4">
                <s.icon className="text-[#d4af37]" size={22} />
              </div>
              <h3 className="font-bold text-lg mb-2">{s.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="bg-gray-50 py-16 px-5">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">How We Work</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {process.map((p, i) => (
              <div key={i} className="text-center">
                <div className="text-5xl font-bold text-[#d4af37]/30 mb-2">{p.step}</div>
                <h3 className="font-bold text-lg mb-2">{p.title}</h3>
                <p className="text-sm text-gray-500">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-[#d4af37] py-12 px-5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <h2 className="text-2xl md:text-3xl font-bold text-[#0b1f3a]">
            Ready to start your investment journey?
          </h2>
          <a
            href="/contact"
            className="bg-[#0b1f3a] text-white font-semibold px-6 py-3 rounded-full hover:bg-[#132a4d] transition-colors"
          >
            Book a Free Consultation
          </a>
        </div>
      </section>
    </div>
  );
}
