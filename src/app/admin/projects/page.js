"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Plus, Pencil, Trash2, ArrowLeft } from "lucide-react";

export default function AdminProjects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  async function loadProjects() {
    setLoading(true);
    const res = await fetch("/api/admin/projects");
    const data = await res.json();
    setProjects(data);
    setLoading(false);
  }

  useEffect(() => {
    loadProjects();
  }, []);

  async function handleDelete(id, title) {
    if (!confirm(`Delete "${title}"? This cannot be undone.`)) return;
    await fetch(`/api/admin/projects/${id}`, { method: "DELETE" });
    loadProjects();
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-[#0b1f3a] text-white px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/admin" className="text-white/70 hover:text-[#d4af37]">
            <ArrowLeft size={20} />
          </Link>
          <h1 className="font-bold text-lg">Manage Projects</h1>
        </div>
        <Link
          href="/admin/projects/new"
          className="bg-[#d4af37] text-[#0b1f3a] font-semibold px-4 py-2 rounded-full flex items-center gap-2 text-sm hover:bg-[#c9a227]"
        >
          <Plus size={16} /> Add Project
        </Link>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-10">
        {loading ? (
          <p className="text-gray-400 text-center py-10">Loading...</p>
        ) : projects.length === 0 ? (
          <p className="text-gray-400 text-center py-10">No projects yet. Add your first one.</p>
        ) : (
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            {projects.map((p) => (
              <div
                key={p.id}
                className="flex items-center justify-between px-6 py-4 border-b border-gray-100 last:border-0"
              >
                <div className="flex items-center gap-4">
                  <img src={p.image} alt={p.title} className="w-16 h-16 rounded-lg object-cover" />
                  <div>
                    <p className="font-semibold text-[#0b1f3a]">{p.title}</p>
                    <p className="text-sm text-gray-400">{p.location} — {p.type} — {p.price}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Link
                    href={`/admin/projects/${p.id}/edit`}
                    className="text-gray-400 hover:text-[#0b1f3a]"
                  >
                    <Pencil size={18} />
                  </Link>
                  <button
                    onClick={() => handleDelete(p.id, p.title)}
                    className="text-gray-400 hover:text-red-500"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
