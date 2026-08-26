import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Building2, MessageSquareQuote, LogOut, ExternalLink } from "lucide-react";
import LogoutButton from "@/components/LogoutButton";

export default async function AdminDashboard() {
  const projectCount = await prisma.project.count();
  const testimonialCount = await prisma.testimonial.count();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top bar */}
      <div className="bg-[#0b1f3a] text-white px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="font-bold text-lg">Indus Corporation — Admin</h1>
          <p className="text-xs text-white/50">Manage your website content</p>
        </div>
        <div className="flex items-center gap-4">
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-white/70 hover:text-[#d4af37] flex items-center gap-1"
          >
            View Site <ExternalLink size={14} />
          </a>
          <LogoutButton />
        </div>
      </div>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-6 py-10">
        <h2 className="text-2xl font-bold text-[#0b1f3a] mb-8">Dashboard</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link
            href="/admin/projects"
            className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg hover:border-[#d4af37] transition-all"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-full bg-[#0b1f3a] flex items-center justify-center">
                <Building2 className="text-[#d4af37]" size={22} />
              </div>
              <span className="text-3xl font-bold text-[#0b1f3a]">{projectCount}</span>
            </div>
            <h3 className="font-bold text-lg text-[#0b1f3a] mb-1">Projects</h3>
            <p className="text-sm text-gray-500">Add, edit or remove property listings.</p>
          </Link>

          <Link
            href="/admin/testimonials"
            className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg hover:border-[#d4af37] transition-all"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-full bg-[#0b1f3a] flex items-center justify-center">
                <MessageSquareQuote className="text-[#d4af37]" size={22} />
              </div>
              <span className="text-3xl font-bold text-[#0b1f3a]">{testimonialCount}</span>
            </div>
            <h3 className="font-bold text-lg text-[#0b1f3a] mb-1">Testimonials</h3>
            <p className="text-sm text-gray-500">Add, edit or remove client reviews.</p>
          </Link>
        </div>
      </div>
    </div>
  );
}
