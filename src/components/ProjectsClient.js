"use client";
import { useState } from "react";
import { MapPin, BedDouble, Maximize, ArrowRight } from "lucide-react";

const filters = ["All", "Residential", "Commercial", "Corporate"];

export default function ProjectsClient({ projects }) {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects =
    activeFilter === "All" ? projects : projects.filter((p) => p.type === activeFilter);

  return (
    <div>
      {/* Page Header */}
      <section className="bg-[#0b1f3a] text-white py-20 px-5 text-center">
        <p className="text-[#d4af37] font-semibold tracking-wide mb-2">OUR PROJECTS</p>
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Premium Properties in Dubai</h1>
        <p className="text-white/70 max-w-2xl mx-auto">
          A future-ready market with unmatched returns — explore our curated residential,
          commercial & corporate opportunities.
        </p>
      </section>

      {/* Filters */}
      <section className="max-w-7xl mx-auto px-5 pt-10">
        <div className="flex flex-wrap gap-3 justify-center">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-5 py-2 rounded-full font-medium text-sm transition-colors border ${
                activeFilter === f
                  ? "bg-[#0b1f3a] text-white border-[#0b1f3a]"
                  : "bg-white text-[#0b1f3a] border-gray-300 hover:border-[#0b1f3a]"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </section>

      {/* Projects Grid */}
      <section className="max-w-7xl mx-auto px-5 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filteredProjects.map((p) => (
            <div
              key={p.id}
              className="rounded-xl overflow-hidden border border-gray-200 hover:shadow-xl transition-shadow"
            >
              <div className="relative h-[400px]">
                <img src={p.image} alt={p.title} className="w-full h-full object-cover object-top" />
                <span className="absolute top-3 left-3 bg-[#d4af37] text-[#0b1f3a] text-xs font-semibold px-3 py-1 rounded-full">
                  {p.type}
                </span>
              </div>
              <div className="p-5">
                <p className="text-xs text-[#d4af37] font-semibold mb-1 flex items-center gap-1">
                  <MapPin size={12} /> {p.location}
                </p>
                <h3 className="font-bold text-lg mb-2">{p.title}</h3>
                <p className="text-sm text-gray-500 mb-4">{p.desc}</p>

                <div className="flex items-center justify-between text-xs text-gray-500 border-t border-gray-100 pt-3 mb-4">
                  <span className="flex items-center gap-1">
                    <BedDouble size={14} /> {p.beds}
                  </span>
                  <span className="flex items-center gap-1">
                    <Maximize size={14} /> {p.area}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="font-bold text-[#0b1f3a]">{p.price}</span>
                  <a
                    href="/contact"
                    className="text-[#d4af37] font-semibold text-sm flex items-center gap-1 hover:underline"
                  >
                    Enquire <ArrowRight size={14} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <p className="text-center text-gray-400 py-10">No projects found in this category.</p>
        )}
      </section>

      {/* CTA Banner */}
      <section className="bg-[#d4af37] py-12 px-5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <h2 className="text-2xl md:text-3xl font-bold text-[#0b1f3a]">
            Didn't find what you're looking for?
          </h2>
          <a
            href="/contact"
            className="bg-[#0b1f3a] text-white font-semibold px-6 py-3 rounded-full hover:bg-[#132a4d] transition-colors"
          >
            Talk to Our Team
          </a>
        </div>
      </section>
    </div>
  );
}
