import React, { useState, useEffect } from "react";
import Head from "next/head";
import { useRouter } from "next/router";
import { formatDate, formatTime } from "@/lib/utils";
import { Invitation } from "@/lib/types";
import { StorageManager } from "@/lib/storage";
import toast from "react-hot-toast";

export default function InvitationPage() {
  const router = useRouter();
  const { id } = router.query;
  const [invitation, setInvitation] = useState<Invitation | null>(null);
  const [rsvpData, setRsvpData] = useState({
    name: "",
    email: "",
    attending: "yes",
    notes: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(true);

  // Load invitation from localStorage
  useEffect(() => {
    if (typeof window !== "undefined" && id) {
      const inv = StorageManager.getInvitation(id as string);
      if (inv) {
        setInvitation(inv);
      } else {
        // Try to find by ID in all invitations
        const allInvitations = StorageManager.getAllInvitations();
        const found = allInvitations.find((i) => i.id === id);
        if (found) {
          setInvitation(found);
        }
      }
      setLoading(false);
    }
  }, [id]);

  const handleRSVPSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!invitation) return;

    // Store RSVP response in localStorage
    const rsvpResponses = JSON.parse(localStorage.getItem("rsvpResponses") || "[]");
    rsvpResponses.push({
      invitationId: invitation.id,
      ...rsvpData,
      submittedAt: new Date().toISOString(),
    });
    localStorage.setItem("rsvpResponses", JSON.stringify(rsvpResponses));

    setSubmitted(true);
    toast.success("✅ Terima kasih! Konfirmasi Anda telah kami terima.");

    setTimeout(() => {
      setSubmitted(false);
      setRsvpData({ name: "", email: "", attending: "yes", notes: "" });
    }, 3000);
  };

  if (loading || !invitation) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-gray-600">Memuat undangan...</p>
      </div>
    );
  }

  return (
    <>
      <Head>
        <title>{invitation.title} | Undangan Digital</title>
        <meta name="description" content={`Undangan pernikahan ${invitation.groom} & ${invitation.bride}`} />
        <meta property="og:title" content={invitation.title} />
        <meta property="og:description" content={`Undangan pernikahan ${invitation.groom} & ${invitation.bride}`} />
      </Head>

      <div className="min-h-screen" style={{ backgroundColor: invitation.colors.background }}>
        {/* Header Section */}
        <div className="text-white text-center py-12" style={{ backgroundColor: invitation.colors.primary }}>
          <div className="text-6xl mb-4">💍</div>
          <h1 className="text-4xl md:text-5xl font-bold">{invitation.title}</h1>
        </div>

        {/* Main Content */}
        <div className="max-w-2xl mx-auto px-4 py-12">
          {/* Welcome Section */}
          <div className="text-center mb-12">
            <p className="text-xl text-gray-600 mb-8">{invitation.customText.welcome}</p>
          </div>

          {/* Couple Info */}
          <div className="rounded-lg p-8 mb-12 text-center text-white" style={{ backgroundColor: invitation.colors.primary }}>
            <h2 className="text-3xl font-bold mb-2">
              {invitation.groom} & {invitation.bride}
            </h2>
            <p className="text-lg opacity-90">mengundang Anda merayakan momen indah</p>
          </div>

          {/* Invitation Details */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="text-center">
              <div className="text-4xl mb-2">📅</div>
              <h3 className="font-bold text-gray-700 mb-2">Tanggal</h3>
              <p className="text-gray-600">{formatDate(invitation.date)}</p>
            </div>

            <div className="text-center">
              <div className="text-4xl mb-2">🕐</div>
              <h3 className="font-bold text-gray-700 mb-2">Waktu</h3>
              <p className="text-gray-600">{formatTime(invitation.time)}</p>
            </div>

            <div className="text-center">
              <div className="text-4xl mb-2">📍</div>
              <h3 className="font-bold text-gray-700 mb-2">Lokasi</h3>
              <p className="text-gray-600 text-sm">{invitation.location}</p>
            </div>
          </div>

          {/* Invitation Message */}
          <div className="bg-pink-50 rounded-lg p-8 mb-12 border-l-4" style={{ borderColor: invitation.colors.primary }}>
            <p className="text-gray-700 text-center text-lg leading-relaxed">{invitation.customText.invitation}</p>
          </div>

          {/* RSVP Section */}
          {invitation.rsvp.enabled && (
            <div className="bg-white rounded-lg p-8 shadow-md">
              <h3 className="text-2xl font-bold mb-6 text-center">Konfirmasi Kehadiran</h3>

              {submitted && <div className="mb-6 p-4 bg-green-100 text-green-700 rounded-lg text-center">Terima kasih! Konfirmasi Anda telah kami terima.</div>}

              <form onSubmit={handleRSVPSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Nama Anda</label>
                  <input
                    type="text"
                    required
                    value={rsvpData.name}
                    onChange={(e) => setRsvpData({ ...rsvpData, name: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email Anda</label>
                  <input
                    type="email"
                    required
                    value={rsvpData.email}
                    onChange={(e) => setRsvpData({ ...rsvpData, email: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Apakah Anda dapat hadir?</label>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2">
                      <input type="radio" name="attending" value="yes" checked={rsvpData.attending === "yes"} onChange={(e) => setRsvpData({ ...rsvpData, attending: e.target.value })} />
                      <span className="text-gray-700">Ya, saya akan hadir</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="radio" name="attending" value="no" checked={rsvpData.attending === "no"} onChange={(e) => setRsvpData({ ...rsvpData, attending: e.target.value })} />
                      <span className="text-gray-700">Maaf, saya tidak bisa hadir</span>
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Pesan (opsional)</label>
                  <textarea
                    value={rsvpData.notes}
                    onChange={(e) => setRsvpData({ ...rsvpData, notes: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary transition h-20 resize-none"
                  />
                </div>

                <button type="submit" style={{ backgroundColor: invitation.colors.primary }} className="w-full text-white font-bold py-3 rounded-lg hover:opacity-90 transition">
                  Kirim Konfirmasi
                </button>
              </form>
            </div>
          )}

          {/* Footer */}
          <div className="text-center mt-12 text-gray-600">
            <p className="text-sm">Dibuat dengan ❤️ menggunakan Undangan Digital</p>
          </div>
        </div>
      </div>
    </>
  );
}
