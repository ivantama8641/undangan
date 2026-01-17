import React, { useState } from "react";
import Head from "next/head";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useRouter } from "next/router";
import { useInvitationStore } from "@/lib/store";
import { StorageManager } from "@/lib/storage";
import { Invitation } from "@/lib/types";
import { v4 as uuidv4 } from "uuid";
import toast from "react-hot-toast";

export default function Create() {
  const router = useRouter();
  const { setCurrentInvitation } = useInvitationStore();
  const [formData, setFormData] = useState({
    groom: "",
    bride: "",
    date: "",
    time: "",
    location: "",
    template: (router.query.template as string) || "elegant",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.groom || !formData.bride || !formData.date || !formData.time) {
      toast.error("❌ Mohon isi semua data yang diperlukan");
      return;
    }

    // Create new invitation
    const newInvitation: Invitation = {
      id: uuidv4(),
      userId: "local-user",
      title: `Pernikahan ${formData.groom} & ${formData.bride}`,
      groom: formData.groom,
      bride: formData.bride,
      date: formData.date,
      time: formData.time,
      location: formData.location,
      template: formData.template,
      colors: {
        primary: "#e91e63",
        secondary: "#2c3e50",
        background: "#ffffff",
      },
      images: {
        cover: "",
        groom: "",
        bride: "",
        gallery: [],
      },
      customText: {
        welcome: "Dengan hormat...",
        invitation: "Kami mengundang Anda untuk berbagi kebahagiaan dalam acara pernikahan kami",
        rsvpMessage: "Mohon konfirmasi kehadiran Anda",
      },
      rsvp: {
        enabled: true,
        deadline: new Date(formData.date).toISOString().split("T")[0],
        confirmationMessage: "Terima kasih atas konfirmasi kehadiran Anda",
      },
      guests: [],
      createdAt: new Date(),
      updatedAt: new Date(),
      published: false,
      shareUrl: "",
      statistics: {
        views: 0,
        rsvpResponses: 0,
        shares: 0,
      },
    };

    // Save to localStorage
    StorageManager.saveInvitation(newInvitation);
    setCurrentInvitation(newInvitation);

    toast.success("✅ Undangan berhasil dibuat!");
    router.push("/editor");
  };

  return (
    <>
      <Head>
        <title>Buat Undangan Baru | Undangan Digital</title>
      </Head>

      <Header />

      <main className="py-12 px-4">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-4xl font-bold mb-2 text-center">Buat Undangan Baru</h1>
          <p className="text-gray-600 text-center mb-8">Masukkan informasi dasar pernikahan Anda</p>

          <form onSubmit={handleSubmit} className="card space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Nama Pengantin Pria</label>
                <input type="text" name="groom" value={formData.groom} onChange={handleChange} placeholder="Contoh: Budi Santoso" className="input-field" required />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Nama Pengantin Wanita</label>
                <input type="text" name="bride" value={formData.bride} onChange={handleChange} placeholder="Contoh: Siti Nurhaliza" className="input-field" required />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Tanggal Pernikahan</label>
                <input type="date" name="date" value={formData.date} onChange={handleChange} className="input-field" required />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Waktu (Jam)</label>
                <input type="time" name="time" value={formData.time} onChange={handleChange} className="input-field" required />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Lokasi/Alamat Acara</label>
              <input type="text" name="location" value={formData.location} onChange={handleChange} placeholder="Contoh: Gedung Pernikahan Mewah, Jl. Sudirman No. 123" className="input-field" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Pilih Template</label>
              <select name="template" value={formData.template} onChange={handleChange} className="input-field">
                <option value="elegant">Elegant</option>
                <option value="modern">Modern</option>
                <option value="traditional">Traditional</option>
                <option value="romantic">Romantic</option>
                <option value="minimalist">Minimalist</option>
              </select>
            </div>

            <div className="flex gap-4">
              <button type="submit" className="flex-1 btn-primary text-lg">
                Lanjutkan ke Editor
              </button>
              <button type="button" onClick={() => router.back()} className="flex-1 px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition text-lg">
                Batal
              </button>
            </div>
          </form>
        </div>
      </main>

      <Footer />
    </>
  );
}
