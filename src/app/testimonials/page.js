import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "Rajesh Mehta",
    location: "Mumbai, India",
    rating: 5,
    text: "Indus Corporation made investing in Dubai real estate incredibly smooth. Their team guided me through every step, from property selection to final handover. Truly professional service.",
  },
  {
    name: "Ayesha Khan",
    location: "Karachi, Pakistan",
    rating: 5,
    text: "As an overseas buyer, I was worried about the process, but the team handled everything remotely with virtual tours and clear documentation support. Highly recommend them.",
  },
  {
    name: "Daniel Fernandes",
    location: "Singapore",
    rating: 5,
    text: "Excellent market knowledge and honest advice. They helped me find a commercial space in Business Bay that perfectly fit my company's needs and budget.",
  },
  {
    name: "Priya Nair",
    location: "Dubai, UAE",
    rating: 4,
    text: "Great experience working with Indus Corporation for my sea-facing apartment purchase in Dubai Marina. Responsive team and transparent throughout the process.",
  },
  {
    name: "Mohammed Al Farsi",
    location: "Abu Dhabi, UAE",
    rating: 5,
    text: "Professional, reliable and always available to answer questions. They found me a corporate office in Sharjah Publishing City that matched exactly what I was looking for.",
  },
  {
    name: "Lisa Tan",
    location: "Hong Kong",
    rating: 5,
    text: "One of the best real estate consultancies I've worked with in Dubai. Their end-to-end support gave me total peace of mind as a first-time international investor.",
  },
];

export default function Testimonials() {
  return (
    <div>
      {/* Page Header */}
      <section className="bg-[#0b1f3a] text-white py-20 px-5 text-center">
        <p className="text-[#d4af37] font-semibold tracking-wide mb-2">TESTIMONIALS</p>
        <h1 className="text-4xl md:text-5xl font-bold mb-4">What Our Clients Say</h1>
        <p className="text-white/70 max-w-2xl mx-auto">
          Trusted by residential, commercial & corporate clients from India, Asia and around
          the world.
        </p>
      </section>

      {/* Testimonials Grid */}
      <section className="max-w-7xl mx-auto px-5 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-lg transition-shadow relative"
            >
              <Quote className="text-[#d4af37]/30 absolute top-4 right-4" size={36} />
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, idx) => (
                  <Star key={idx} size={16} className="fill-[#d4af37] text-[#d4af37]" />
                ))}
              </div>
              <p className="text-gray-600 text-sm leading-relaxed mb-6">"{t.text}"</p>
              <div className="flex items-center gap-3 border-t border-gray-100 pt-4">
                <div className="w-10 h-10 rounded-full bg-[#0b1f3a] text-white flex items-center justify-center font-semibold text-sm">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-sm text-[#0b1f3a]">{t.name}</p>
                  <p className="text-xs text-gray-400">{t.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-[#d4af37] py-12 px-5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <h2 className="text-2xl md:text-3xl font-bold text-[#0b1f3a]">
            Join our list of happy investors.
          </h2>
          <a
            href="/contact"
            className="bg-[#0b1f3a] text-white font-semibold px-6 py-3 rounded-full hover:bg-[#132a4d] transition-colors"
          >
            Start Your Journey
          </a>
        </div>
      </section>
    </div>
  );
}
