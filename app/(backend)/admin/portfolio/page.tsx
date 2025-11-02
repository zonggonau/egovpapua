"use client";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";

interface Portfolio {
  id: number;
  title: string;
  client: string;
  category: string;
  description: string;
  image: string | null;
  tags: string[];
  featured: boolean;
  createdAt: string;
}

export default function PortfolioPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [portfolios, setPortfolios] = useState<Portfolio[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    client: "",
    category: "",
    description: "",
    image: "",
    tags: "",
    featured: false,
  });

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/admin/login");
    }
  }, [status, router]);

  useEffect(() => {
    fetchPortfolios();
  }, []);

  const fetchPortfolios = async () => {
    try {
      const response = await fetch("/api/admin/portfolio");
      const data = await response.json();
      setPortfolios(data);
    } catch (error) {
      console.error("Error fetching portfolios:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const tagsArray = formData.tags.split(",").map(tag => tag.trim()).filter(Boolean);
    
    const payload = {
      ...formData,
      tags: tagsArray,
      image: formData.image || null,
    };

    try {
      const url = editingId 
        ? `/api/admin/portfolio/${editingId}`
        : "/api/admin/portfolio";
      
      const method = editingId ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        fetchPortfolios();
        closeModal();
      }
    } catch (error) {
      console.error("Error saving portfolio:", error);
    }
  };

  const handleEdit = (portfolio: Portfolio) => {
    setEditingId(portfolio.id);
    setFormData({
      title: portfolio.title,
      client: portfolio.client,
      category: portfolio.category,
      description: portfolio.description,
      image: portfolio.image || "",
      tags: portfolio.tags.join(", "),
      featured: portfolio.featured,
    });
    setShowModal(true);
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Yakin ingin menghapus portfolio ini?")) return;

    try {
      const response = await fetch(`/api/admin/portfolio/${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        fetchPortfolios();
      }
    } catch (error) {
      console.error("Error deleting portfolio:", error);
    }
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingId(null);
    setFormData({
      title: "",
      client: "",
      category: "",
      description: "",
      image: "",
      tags: "",
      featured: false,
    });
  };

  if (status === "loading" || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="h-12 w-12 border-4 border-sky-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-zinc-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!session) return null;

  return (
    <div className="min-h-screen bg-zinc-50">
      {/* Navbar */}
    

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-zinc-900 mb-2">Portfolio Management</h1>
            <p className="text-zinc-600">{portfolios.length} portfolio items</p>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="px-6 py-3 rounded-lg bg-gradient-to-r from-sky-600 to-cyan-500 text-white font-medium hover:shadow-lg hover:scale-105 transition-all"
          >
            + Add Portfolio
          </button>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolios.map((portfolio) => (
            <div key={portfolio.id} className="bg-white rounded-xl border border-zinc-200 overflow-hidden hover:shadow-lg transition-shadow">
              {portfolio.image && (
                <div className="h-48 bg-zinc-100 overflow-hidden">
                  <img src={portfolio.image} alt={portfolio.title} className="w-full h-full object-cover" />
                </div>
              )}
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-bold text-zinc-900 mb-1">{portfolio.title}</h3>
                    <p className="text-sm text-zinc-600">{portfolio.client}</p>
                  </div>
                  {portfolio.featured && (
                    <span className="px-2 py-1 rounded-full bg-amber-100 text-amber-700 text-xs font-medium">
                      Featured
                    </span>
                  )}
                </div>
                <p className="text-sm text-zinc-600 mb-3 line-clamp-2">{portfolio.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {portfolio.tags.map((tag, idx) => (
                    <span key={idx} className="px-2 py-1 rounded-full bg-sky-100 text-sky-700 text-xs">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(portfolio)}
                    className="flex-1 px-4 py-2 rounded-lg bg-sky-50 text-sky-700 hover:bg-sky-100 font-medium text-sm"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(portfolio.id)}
                    className="flex-1 px-4 py-2 rounded-lg bg-red-50 text-red-700 hover:bg-red-100 font-medium text-sm"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {portfolios.length === 0 && (
          <div className="text-center py-12 bg-white rounded-xl border border-zinc-200">
            <svg className="h-12 w-12 text-zinc-400 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
            <p className="text-zinc-600 mb-4">Belum ada portfolio</p>
            <button
              onClick={() => setShowModal(true)}
              className="px-6 py-2 rounded-lg bg-sky-600 text-white hover:bg-sky-700"
            >
              Add First Portfolio
            </button>
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-[9999] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4" onClick={closeModal}>
          <div className="w-full max-w-2xl bg-white rounded-2xl p-8 max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-zinc-900">
                {editingId ? "Edit Portfolio" : "Add Portfolio"}
              </h2>
              <button onClick={closeModal} className="text-zinc-400 hover:text-zinc-600">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-2">Title *</label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-zinc-300 focus:outline-none focus:ring-2 focus:ring-sky-500"
                  placeholder="Website Pemerintah Kota"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-2">Client *</label>
                <input
                  type="text"
                  required
                  value={formData.client}
                  onChange={(e) => setFormData({ ...formData, client: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-zinc-300 focus:outline-none focus:ring-2 focus:ring-sky-500"
                  placeholder="Pemerintah Kota Jayapura"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-2">Category *</label>
                <input
                  type="text"
                  required
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-zinc-300 focus:outline-none focus:ring-2 focus:ring-sky-500"
                  placeholder="E-Government"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-2">Description *</label>
                <textarea
                  required
                  rows={4}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-zinc-300 focus:outline-none focus:ring-2 focus:ring-sky-500"
                  placeholder="Portal informasi dan layanan publik..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-2">Image URL</label>
                <input
                  type="url"
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-zinc-300 focus:outline-none focus:ring-2 focus:ring-sky-500"
                  placeholder="https://example.com/image.jpg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-2">Tags (comma separated)</label>
                <input
                  type="text"
                  value={formData.tags}
                  onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-zinc-300 focus:outline-none focus:ring-2 focus:ring-sky-500"
                  placeholder="Next.js, PostgreSQL, Vercel"
                />
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="featured"
                  checked={formData.featured}
                  onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                  className="h-4 w-4 rounded border-zinc-300 text-sky-600 focus:ring-sky-500"
                />
                <label htmlFor="featured" className="text-sm font-medium text-zinc-700">
                  Featured Portfolio
                </label>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={closeModal}
                  className="flex-1 px-6 py-3 rounded-lg border border-zinc-300 text-zinc-700 hover:bg-zinc-50 font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-6 py-3 rounded-lg bg-gradient-to-r from-sky-600 to-cyan-500 text-white font-medium hover:shadow-lg"
                >
                  {editingId ? "Update" : "Create"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
