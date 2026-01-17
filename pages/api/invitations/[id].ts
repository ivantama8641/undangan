import type { NextApiRequest, NextApiResponse } from "next";
import { Invitation } from "@/lib/types";

type ResponseData = {
  message: string;
  data?: Invitation | Invitation[];
  error?: string;
};

export default function handler(req: NextApiRequest, res: NextApiResponse<ResponseData>) {
  const { id } = req.query;

  if (req.method === "GET") {
    // Ambil undangan berdasarkan ID
    // TODO: Query dari database

    res.status(200).json({
      message: "Undangan ditemukan",
      data: {
        id: id as string,
        userId: "user-001",
        title: "Undangan Pernikahan",
        groom: "Budi",
        bride: "Siti",
        date: "2024-06-15",
        time: "18:00",
        location: "Jakarta",
        template: "elegant",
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
          invitation: "Kami mengundang...",
          rsvpMessage: "Mohon konfirmasi",
        },
        rsvp: {
          enabled: true,
          deadline: "2024-06-08",
          confirmationMessage: "Terima kasih",
        },
        guests: [],
        createdAt: new Date(),
        updatedAt: new Date(),
        published: true,
        shareUrl: `https://undangan.link/${id}`,
        statistics: {
          views: 0,
          rsvpResponses: 0,
          shares: 0,
        },
      },
    });
  } else if (req.method === "PUT") {
    // Update undangan
    // TODO: Update database

    res.status(200).json({ message: "Undangan berhasil diperbarui" });
  } else if (req.method === "DELETE") {
    // Hapus undangan
    // TODO: Delete dari database

    res.status(200).json({ message: "Undangan berhasil dihapus" });
  } else {
    res.status(405).json({ message: "Method tidak diizinkan" });
  }
}
