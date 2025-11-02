"use client";
import { useState } from "react";

type LeadFormProps = {
  defaultPkg?: "STANDARD" | "PROFESSIONAL" | "CUSTOM";
  onSubmitted?: () => void;
};

export default function LeadForm({ defaultPkg = "STANDARD", onSubmitted }: LeadFormProps) {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  async function submit(formData: FormData) {
    setLoading(true);
    setStatus(null);
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          phone: formData.get("phone"),
          organization: formData.get("organization"),
          pkg: formData.get("pkg"),
          message: formData.get("message"),
          source: "website",
        }),
      });
      if (!res.ok) throw new Error("Failed");
      setStatus("success");
      onSubmitted?.();
    } catch (e) {
      setStatus("error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      action={submit}
      className="space-y-4"
    >
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300 block mb-1.5">Nama *</label>
          <input 
            name="name" 
            required 
            className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900/50 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/50 focus:border-sky-500 transition-all" 
            placeholder="Nama lengkap"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300 block mb-1.5">Email *</label>
          <input 
            type="email" 
            name="email" 
            required 
            className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900/50 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/50 focus:border-sky-500 transition-all" 
            placeholder="email@example.com"
          />
        </div>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300 block mb-1.5">Telepon</label>
          <input 
            name="phone" 
            className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900/50 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/50 focus:border-sky-500 transition-all" 
            placeholder="+62xxx"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300 block mb-1.5">Instansi/Organisasi</label>
          <input 
            name="organization" 
            className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900/50 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/50 focus:border-sky-500 transition-all" 
            placeholder="Nama instansi"
          />
        </div>
      </div>
      <div>
        <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300 block mb-1.5">Paket *</label>
        <select 
          name="pkg" 
          defaultValue={defaultPkg} 
          className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900/50 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/50 focus:border-sky-500 transition-all"
        >
          <option value="STANDARD">Standar</option>
          <option value="PROFESSIONAL">Profesional</option>
          <option value="CUSTOM">Custom</option>
        </select>
      </div>
      <div>
        <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300 block mb-1.5">Pesan</label>
        <textarea 
          name="message" 
          rows={4} 
          className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900/50 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/50 focus:border-sky-500 transition-all resize-none" 
          placeholder="Ceritakan kebutuhan Anda..."
        />
      </div>
      <div className="flex flex-col gap-3 pt-2">
        <button 
          type="submit" 
          disabled={loading} 
          className="w-full rounded-full bg-gradient-to-r from-sky-600 to-cyan-500 text-white px-5 py-3 text-sm font-medium shadow-lg shadow-sky-500/30 hover:shadow-xl hover:shadow-sky-500/40 disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-300"
        >
          {loading ? "Mengirim..." : "Kirim Pesan"}
        </button>
        {status === "success" && (
          <div className="flex items-center gap-2 text-green-600 dark:text-green-400 text-sm bg-green-50 dark:bg-green-950/30 px-4 py-2 rounded-xl">
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span>Terkirim! Kami akan segera menghubungi Anda.</span>
          </div>
        )}
        {status === "error" && (
          <div className="flex items-center gap-2 text-red-600 dark:text-red-400 text-sm bg-red-50 dark:bg-red-950/30 px-4 py-2 rounded-xl">
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
            <span>Gagal mengirim. Coba lagi.</span>
          </div>
        )}
      </div>
    </form>
  );
}
