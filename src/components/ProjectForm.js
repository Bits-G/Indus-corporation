"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Save, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function ProjectForm({ initialData, projectId }) {
  const router = useRouter();
  const [form, setForm] = useState(
    initialData || {
      title: "",
      location: "",
      type: "Residential",
      price: "",
      beds: "",
      area: "",
      desc: "",
      image: "",
    }
  );
  const [saving, setSaving] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);

    const url = projectId ? `/api/admin/projects/${projectId}` : "/api/admin/projects";
    const method = projectId ? "PUT" : "POST";

    await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    setSaving(false);
    router.push("/admin/projects");
    router.refresh();
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-[#0b1f3a] text-white px-6 py-4 flex items-center gap-4">
        <Link href="/admin/projects" className="text-white/70 hover:text-[#d4af37]">
          <ArrowLeft size={20} />
        </Link>
        <h1 className="font-bold text-lg">{projectId ? "Edit Project" : "Add New Project"}</h1>
      </div>

      <div className="max-w-2xl mx-auto px-6 py-10">
        <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-gray-200 p-8 space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-600 mb-1 block">Title</label>
            <input name="title" required value={form.title} onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#d4af37]" placeholder="Sea Facing Residences" />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-600 mb-1 block">Location</label>
            <input name="location" required value={form.location} onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#d4af37]" placeholder="Dubai Marina" />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-600 mb-1 block">Type</label>
            <select name="type" value={form.type} onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#d4af37]">
              <option value="Residential">Residential</option>
              <option value="Commercial">Commercial</option>
              <option value="Corporate">Corporate</option>
            </select>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-600 mb-1 block">Price</label>
              <input name="price" required value={form.price} onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#d4af37]" placeholder="AED 1.8M onwards" />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-600 mb-1 block">Beds</label>
              <input name="beds" required value={form.beds} onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#d4af37]" placeholder="1-3 BR" />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-600 mb-1 block">Area</label>
              <input name="area" required value={form.area} onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#d4af37]" placeholder="750 - 2100 sqft" />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-gray-600 mb-1 block">Description</label>
            <textarea name="desc" required rows={3} value={form.desc} onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#d4af37]" placeholder="Short description of the property..." />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-600 mb-1 block">Image Path or URL</label>
            <input name="image" required value={form.image} onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#d4af37]" placeholder="/images/projects/marina.jpg" />
            <p className="text-xs text-gray-400 mt-1">Either a path from public/images/projects/ or a full https:// image URL.</p>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="w-full bg-[#0b1f3a] text-white font-semibold py-3 rounded-full hover:bg-[#132a4d] transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
          >
            <Save size={16} /> {saving ? "Saving..." : "Save Project"}
          </button>
        </form>
      </div>
    </div>
  );
}
