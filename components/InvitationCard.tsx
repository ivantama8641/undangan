import React from "react";
import { Invitation } from "@/lib/types";
import Link from "next/link";

interface InvitationCardProps {
  invitation: Invitation;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
  onShare?: (id: string) => void;
}

export default function InvitationCard({ invitation, onEdit, onDelete, onShare }: InvitationCardProps) {
  return (
    <div className="card hover:shadow-lg transition-shadow">
      <div className="h-32 rounded-lg mb-4" style={{ backgroundColor: invitation.colors.primary }}>
        <div className="h-full flex items-center justify-center text-white text-3xl">💍</div>
      </div>

      <h3 className="text-lg font-bold mb-1">{invitation.title}</h3>
      <p className="text-sm text-gray-600 mb-2">
        {invitation.groom} & {invitation.bride}
      </p>

      <p className="text-sm text-gray-500 mb-4">{invitation.date && new Date(invitation.date).toLocaleDateString("id-ID")}</p>

      <div className="flex items-center gap-2 mb-4">
        <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">Views: {invitation.statistics.views}</span>
        <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">RSVP: {invitation.statistics.rsvpResponses}</span>
      </div>

      <div className="flex gap-2">
        {onEdit && (
          <button onClick={() => onEdit(invitation.id)} className="flex-1 px-3 py-2 bg-primary text-white rounded hover:bg-pink-700 transition text-sm">
            Edit
          </button>
        )}
        {onShare && (
          <button onClick={() => onShare(invitation.id)} className="flex-1 px-3 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition text-sm">
            Bagikan
          </button>
        )}
        {onDelete && (
          <button onClick={() => onDelete(invitation.id)} className="flex-1 px-3 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition text-sm">
            Hapus
          </button>
        )}
        <Link href={`/undangan/${invitation.id}`} className="flex-1 px-3 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 transition text-sm text-center">
          Lihat
        </Link>
      </div>
    </div>
  );
}
