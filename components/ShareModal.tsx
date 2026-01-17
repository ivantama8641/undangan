import React, { useState } from "react";
import toast from "react-hot-toast";

interface ShareModalProps {
  isOpen: boolean;
  invitationId: string;
  onClose: () => void;
}

export default function ShareModal({ isOpen, invitationId, onClose }: ShareModalProps) {
  const shareUrl = `${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/undangan/${invitationId}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareUrl);
    toast.success("Link berhasil disalin!");
  };

  const handleShareWhatsApp = () => {
    const text = encodeURIComponent("Undangan pernikahan digital saya:\n" + shareUrl);
    window.open(`https://wa.me/?text=${text}`, "_blank");
    toast.success("Membuka WhatsApp...");
  };

  const handleShareFacebook = () => {
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`, "_blank", "width=600,height=400");
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg p-6 max-w-md w-full">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Bagikan Undangan</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700 text-2xl">
            ×
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Link Undangan</label>
            <div className="flex gap-2">
              <input type="text" value={shareUrl} readOnly className="flex-1 px-3 py-2 border border-gray-300 rounded-lg bg-gray-50" />
              <button onClick={handleCopyLink} className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-pink-700 transition">
                Salin
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Bagikan ke</label>
            <div className="grid grid-cols-3 gap-2">
              <button onClick={handleShareWhatsApp} className="p-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition flex items-center justify-center gap-2">
                <span>📱</span>
                <span className="text-xs">WhatsApp</span>
              </button>
              <button onClick={handleShareFacebook} className="p-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center justify-center gap-2">
                <span>f</span>
                <span className="text-xs">Facebook</span>
              </button>
              <button
                onClick={() => {
                  window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent("Lihat undangan pernikahan saya:\n" + shareUrl)}`, "_blank", "width=600,height=400");
                }}
                className="p-3 bg-blue-400 text-white rounded-lg hover:bg-blue-500 transition flex items-center justify-center gap-2"
              >
                <span>𝕏</span>
                <span className="text-xs">Twitter</span>
              </button>
            </div>
          </div>

          <button onClick={onClose} className="w-full px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition">
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
}
