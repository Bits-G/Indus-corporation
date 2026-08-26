"use client";
import { useState } from "react";
import { Phone, Mail, MapPin, MessageCircle, Send } from "lucide-react";

export default function Contact() {
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("sending");
    const form = e.target;
    const data = new FormData(form);

    // Web3Forms free API - replace YOUR_ACCESS_KEY_HERE with your real key
    data.append("access_key", "YOUR_ACCESS_KEY_HERE");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
      });
      const result = await res.json();
      if (result.success) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch (err) {
      setStatus("error");
    }
  }

  return (
    <div>
      {/* Page Header */}
      <section className="bg-[#0b1f3a] text-white py-20 px-5 text-center">
        <p className="text-[#d4af37] font-semibold tracking-wide mb-2">CONTACT US</p>
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Let's Build Wealth Together</h1>
        <p className="text-white/70 max-w-2xl mx-auto">
          Have a question or ready to invest? Reach out and our team will get back to you shortly.
        </p>
      </section>

      {/* Contact Info + Form */}
      <section className="max-w-6xl mx-auto px-5 py-16 grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Contact Details */}
        <div>
          <h2 className="text-2xl font-bold mb-6 text-[#0b1f3a]">Get in Touch</h2>

          <div className="space-y-6 mb-8">
            <a href="tel:+971563859150" className="flex items-start gap-4 group">
              <div className="w-11 h-11 rounded-full bg-[#0b1f3a] flex items-center justify-center shrink-0">
                <Phone className="text-[#d4af37]" size={18} />
              </div>
              <div>
                <p className="text-sm text-gray-400">Phone</p>
                <p className="font-semibold text-[#0b1f3a] group-hover:text-[#d4af37]">+971 56 385 9150</p>
              </div>
            </a>

            <a href="mailto:induscorpuae@gmail.com" className="flex items-start gap-4 group">
              <div className="w-11 h-11 rounded-full bg-[#0b1f3a] flex items-center justify-center shrink-0">
                <Mail className="text-[#d4af37]" size={18} />
              </div>
              <div>
                <p className="text-sm text-gray-400">Email</p>
                <p className="font-semibold text-[#0b1f3a] group-hover:text-[#d4af37]">induscorpuae@gmail.com</p>
              </div>
            </a>

            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-full bg-[#0b1f3a] flex items-center justify-center shrink-0">
                <MapPin className="text-[#d4af37]" size={18} />
              </div>
              <div>
                <p className="text-sm text-gray-400">Address</p>
                <p className="font-semibold text-[#0b1f3a]">
                  Business Centre, Sharjah Publishing City Free Zone, Sharjah, UAE
                </p>
              </div>
            </div>
          </div>

          <a
            href="https://wa.me/971563859150?text=Hi%2C%20I%27m%20interested%20in%20your%20Dubai%20real%20estate%20projects."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#25D366] text-white font-semibold px-6 py-3 rounded-full hover:bg-[#1ebe57] transition-colors"
          >
            <MessageCircle size={18} /> Chat on WhatsApp
          </a>

          {/* Map */}
          <div className="mt-10 rounded-xl overflow-hidden border border-gray-200 h-64">
            <iframe
              title="Indus Corporation Location"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              src="https://www.google.com/maps?q=Sharjah+Publishing+City+Free+Zone,+Sharjah,+UAE&output=embed"
            />
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-gray-50 p-8 rounded-xl border border-gray-100">
          <h2 className="text-2xl font-bold mb-6 text-[#0b1f3a]">Send Us a Message</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-600 mb-1 block">Full Name</label>
              <input
                type="text"
                name="name"
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#d4af37]"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-600 mb-1 block">Email</label>
              <input
                type="email"
                name="email"
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#d4af37]"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-600 mb-1 block">Phone</label>
              <input
                type="tel"
                name="phone"
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#d4af37]"
                placeholder="+971 XX XXX XXXX"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-600 mb-1 block">Message</label>
              <textarea
                name="message"
                required
                rows={4}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#d4af37]"
                placeholder="Tell us what you're looking for..."
              />
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className="w-full bg-[#0b1f3a] text-white font-semibold py-3 rounded-full hover:bg-[#132a4d] transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {status === "sending" ? "Sending..." : (
                <>
                  Send Message <Send size={16} />
                </>
              )}
            </button>

            {status === "success" && (
              <p className="text-green-600 text-sm text-center">Message sent successfully! We'll get back to you soon.</p>
            )}
            {status === "error" && (
              <p className="text-red-600 text-sm text-center">Something went wrong. Please try again or call us directly.</p>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}
