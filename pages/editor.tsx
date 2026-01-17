import React, { useState, useEffect } from "react";
import Head from "next/head";
import { useInvitationStore } from "@/lib/store";
import { formatDate, formatTime } from "@/lib/utils";
import { StorageManager } from "@/lib/storage";
import Header from "@/components/Header";
import Link from "next/link";
import toast from "react-hot-toast";

export default function Editor() {
  const { currentInvitation, updateInvitation } = useInvitationStore();
  const [activeTab, setActiveTab] = useState<"basic" | "design" | "content" | "guests">("basic");
  const [showSidebar, setShowSidebar] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  // Save to localStorage
  const handleSave = async () => {
    if (!currentInvitation) return;

    setIsSaving(true);
    try {
      StorageManager.saveInvitation(currentInvitation);
      toast.success("✅ Undangan berhasil disimpan!");
    } catch (error) {
      toast.error("❌ Gagal menyimpan undangan");
    } finally {
      setIsSaving(false);
    }
  };

  // Publish undangan
  const handlePublish = () => {
    if (!currentInvitation) return;

    const published = {
      ...currentInvitation,
      published: true,
      publishedAt: new Date(),
    };

    updateInvitation(published);
    StorageManager.saveInvitation(published);
    toast.success("🎉 Undangan berhasil dipublikasikan!");
  };

  // Download sebagai JSON
  const handleDownload = () => {
    if (!currentInvitation) return;
    const dataStr = JSON.stringify(currentInvitation, null, 2);
    const dataBlob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `undangan_${currentInvitation.id}.json`;
    link.click();
    toast.success("📥 Undangan berhasil diunduh!");
  };

  if (!currentInvitation) {
    return (
      <>
        <Head>
          <title>Editor | Undangan Digital</title>
        </Head>
        <Header />
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <p className="text-gray-600 mb-4">Silahkan buat undangan terlebih dahulu</p>
            <Link href="/create" className="btn-primary">
              Buat Undangan
            </Link>
          </div>
        </div>
      </>
    );
  }

  const handleBasicChange = (field: string, value: any) => {
    updateInvitation({
      ...currentInvitation,
      [field]: value,
    });
  };

  const handleColorChange = (colorType: "primary" | "secondary" | "background", value: string) => {
    updateInvitation({
      colors: {
        ...currentInvitation.colors,
        [colorType]: value,
      },
    });
  };

  return (
    <>
      <Head>
        <title>Editor Undangan | Undangan Digital</title>
      </Head>

      <Header />

      <div className="flex min-h-screen bg-gray-100">
        {/* Left Panel - Editor */}
        <div className={`${showSidebar ? "hidden" : "block"} md:block w-full md:w-2/3 p-6 overflow-auto`}>
          <div className="max-w-4xl mx-auto">
            <div className="flex gap-4 mb-6 overflow-x-auto">
              {["basic", "design", "content", "guests"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab as any)}
                  className={`px-4 py-2 rounded-lg font-medium transition whitespace-nowrap ${activeTab === tab ? "bg-primary text-white" : "bg-white text-gray-700 hover:bg-gray-50"}`}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>

            {/* Basic Tab */}
            {activeTab === "basic" && (
              <div className="bg-white rounded-lg p-6 space-y-4">
                <h2 className="text-2xl font-bold mb-6">Informasi Dasar</h2>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Judul Undangan</label>
                  <input type="text" value={currentInvitation.title} onChange={(e) => handleBasicChange("title", e.target.value)} className="input-field" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Pengantin Pria</label>
                    <input type="text" value={currentInvitation.groom} onChange={(e) => handleBasicChange("groom", e.target.value)} className="input-field" />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Pengantin Wanita</label>
                    <input type="text" value={currentInvitation.bride} onChange={(e) => handleBasicChange("bride", e.target.value)} className="input-field" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Tanggal</label>
                    <input type="date" value={currentInvitation.date} onChange={(e) => handleBasicChange("date", e.target.value)} className="input-field" />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Waktu</label>
                    <input type="time" value={currentInvitation.time} onChange={(e) => handleBasicChange("time", e.target.value)} className="input-field" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Lokasi</label>
                  <textarea value={currentInvitation.location} onChange={(e) => handleBasicChange("location", e.target.value)} className="input-field h-20" />
                </div>
              </div>
            )}

            {/* Design Tab */}
            {activeTab === "design" && (
              <div className="bg-white rounded-lg p-6 space-y-4">
                <h2 className="text-2xl font-bold mb-6">Desain</h2>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Warna Utama</label>
                  <div className="flex gap-4 items-center">
                    <input type="color" value={currentInvitation.colors.primary} onChange={(e) => handleColorChange("primary", e.target.value)} className="w-16 h-10 rounded cursor-pointer" />
                    <span className="text-gray-600">{currentInvitation.colors.primary}</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Warna Sekunder</label>
                  <div className="flex gap-4 items-center">
                    <input type="color" value={currentInvitation.colors.secondary} onChange={(e) => handleColorChange("secondary", e.target.value)} className="w-16 h-10 rounded cursor-pointer" />
                    <span className="text-gray-600">{currentInvitation.colors.secondary}</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Warna Latar Belakang</label>
                  <div className="flex gap-4 items-center">
                    <input type="color" value={currentInvitation.colors.background} onChange={(e) => handleColorChange("background", e.target.value)} className="w-16 h-10 rounded cursor-pointer" />
                    <span className="text-gray-600">{currentInvitation.colors.background}</span>
                  </div>
                </div>
              </div>
            )}

            {/* Content Tab */}
            {activeTab === "content" && (
              <div className="bg-white rounded-lg p-6 space-y-4">
                <h2 className="text-2xl font-bold mb-6">Konten</h2>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Ucapan Selamat Datang</label>
                  <textarea
                    value={currentInvitation.customText.welcome}
                    onChange={(e) =>
                      updateInvitation({
                        customText: {
                          ...currentInvitation.customText,
                          welcome: e.target.value,
                        },
                      })
                    }
                    className="input-field h-20"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Teks Undangan</label>
                  <textarea
                    value={currentInvitation.customText.invitation}
                    onChange={(e) =>
                      updateInvitation({
                        customText: {
                          ...currentInvitation.customText,
                          invitation: e.target.value,
                        },
                      })
                    }
                    className="input-field h-20"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Pesan RSVP</label>
                  <textarea
                    value={currentInvitation.customText.rsvpMessage}
                    onChange={(e) =>
                      updateInvitation({
                        customText: {
                          ...currentInvitation.customText,
                          rsvpMessage: e.target.value,
                        },
                      })
                    }
                    className="input-field h-20"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={currentInvitation.rsvp.enabled}
                      onChange={(e) =>
                        updateInvitation({
                          rsvp: {
                            ...currentInvitation.rsvp,
                            enabled: e.target.checked,
                          },
                        })
                      }
                    />
                    <span className="text-sm font-medium">Aktifkan RSVP</span>
                  </label>
                </div>
              </div>
            )}

            {/* Guests Tab */}
            {activeTab === "guests" && (
              <div className="bg-white rounded-lg p-6">
                <h2 className="text-2xl font-bold mb-6">Daftar Tamu</h2>
                <p className="text-gray-600 mb-4">Fitur manajemen tamu dapat diakses di dashboard</p>
                <Link href="/dashboard" className="btn-primary">
                  Kelola Tamu di Dashboard
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Right Panel - Preview */}
        <div className={`${showSidebar ? "block" : "hidden"} md:block w-full md:w-1/3 p-6 bg-gray-200`}>
          <div className="sticky top-6">
            <h3 className="text-xl font-bold mb-4">Preview</h3>
            <div className="rounded-lg overflow-hidden shadow-lg" style={{ backgroundColor: currentInvitation.colors.background }}>
              <div className="p-8 text-center text-white" style={{ backgroundColor: currentInvitation.colors.primary }}>
                <div className="text-5xl mb-4">💍</div>
                <h2 className="text-3xl font-bold">{currentInvitation.title}</h2>
              </div>

              <div className="p-6 text-center">
                <p className="text-sm text-gray-500 mb-4">Menikah</p>
                <h3 className="text-2xl font-bold mb-2" style={{ color: currentInvitation.colors.secondary }}>
                  {currentInvitation.groom} & {currentInvitation.bride}
                </h3>
                <p className="text-gray-600 mb-6">{currentInvitation.date && formatDate(currentInvitation.date)}</p>
                <p className="text-gray-600 mb-6">{currentInvitation.time && formatTime(currentInvitation.time)}</p>
                <p className="text-gray-600 text-sm">{currentInvitation.location}</p>
              </div>

              <div className="p-6 text-center border-t">
                <button style={{ backgroundColor: currentInvitation.colors.primary }} className="px-6 py-2 text-white rounded-lg font-medium">
                  RSVP Sekarang
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-2 mt-4">
              <button onClick={() => setShowSidebar(false)} className="w-full md:hidden px-4 py-2 bg-gray-400 text-white rounded-lg">
                Tutup Preview
              </button>
              <button onClick={handleSave} disabled={isSaving} className="w-full btn-primary disabled:opacity-50">
                {isSaving ? "⏳ Menyimpan..." : "💾 Simpan"}
              </button>
              <button onClick={handlePublish} className="w-full px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 font-medium">
                🎉 Publikasikan
              </button>
              <button onClick={handleDownload} className="w-full px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 font-medium">
                📥 Unduh JSON
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button onClick={() => setShowSidebar(!showSidebar)} className="md:hidden fixed bottom-6 right-6 bg-primary text-white p-4 rounded-full shadow-lg z-40">
          👁️
        </button>
      </div>
    </>
  );
}
