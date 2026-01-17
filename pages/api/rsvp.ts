import type { NextApiRequest, NextApiResponse } from "next";
import { RSVPResponse } from "@/lib/types";

type ResponseData = {
  message: string;
  data?: RSVPResponse;
  error?: string;
};

export default function handler(req: NextApiRequest, res: NextApiResponse<ResponseData>) {
  if (req.method === "POST") {
    // Terima RSVP
    const { invitationId, guestName, email, phone, attending, mealOption, notes } = req.body;

    if (!invitationId || !guestName || attending === undefined) {
      return res.status(400).json({
        message: "Data tidak lengkap",
        error: "Mohon isi semua field yang diperlukan",
      });
    }

    // TODO: Simpan RSVP ke database

    res.status(201).json({
      message: "RSVP berhasil disimpan",
      data: {
        id: "rsvp_" + Date.now(),
        invitationId,
        guestName,
        email,
        phone,
        attending,
        mealOption,
        notes,
        respondedAt: new Date(),
      },
    });
  } else {
    res.status(405).json({ message: "Method tidak diizinkan" });
  }
}
