import React, { useState, useEffect } from "react";
import Head from "next/head";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import InvitationCard from "@/components/InvitationCard";
import ShareModal from "@/components/ShareModal";
import { Invitation } from "@/lib/types";
import Link from "next/link";
import { StorageManager } from "@/lib/storage";
import toast from "react-hot-toast";

export default function Dashboard() {
  const [invitations, setInvitations] = useState<Invitation[]>([]);
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [selectedInvitationId, setSelectedInvitationId] = useState("");

  // Load invitations from localStorage on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const allInvitations = StorageManager.getAllInvitations();
      setInvitations(allInvitations);
    }
  }, []);

  const handleEdit = (id: string) => {
    const invitation = StorageManager.getInvitation(id);
    if (invitation) {
      // Store as current for editor
      localStorage.setItem("currentInvitation", JSON.stringify(invitation));
      window.location.href = `/editor`;
    }
  };

  const handleDelete = (id: string) => {
    if (confirm("Apakah Anda yakin ingin menghapus undangan ini?")) {
      StorageManager.deleteInvitation(id);
      setInvitations(invitations.filter((inv) => inv.id !== id));
      toast.success("✅ Undangan berhasil dihapus!");
    }
  };

  const handleShare = (id: string) => {
    setSelectedInvitationId(id);
    setShareModalOpen(true);
  };

  return (
    <>
      <Head>
        <title>Dashboard | Undangan Digital</title>
      </Head>

      <Header />

      <main className="py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-4xl font-bold">Undangan Saya</h1>
            <Link href="/create" className="btn-primary">
              + Buat Undangan Baru
            </Link>
          </div>

          {invitations.length === 0 ? (
            <div className="card text-center py-12">
              <p className="text-gray-600 mb-4">Anda belum memiliki undangan</p>
              <Link href="/create" className="btn-primary">
                Buat Undangan Pertama Anda
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {invitations.map((invitation) => (
                <InvitationCard key={invitation.id} invitation={invitation} onEdit={handleEdit} onDelete={handleDelete} onShare={handleShare} />
              ))}
            </div>
          )}
        </div>
      </main>

      <ShareModal isOpen={shareModalOpen} invitationId={selectedInvitationId} onClose={() => setShareModalOpen(false)} />

      <Footer />
    </>
  );
}
