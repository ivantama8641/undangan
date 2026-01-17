import type { NextApiRequest, NextApiResponse } from "next";
import { Invitation } from "@/lib/types";

type ResponseData = {
  message: string;
  data?: Invitation[];
  error?: string;
};

export default function handler(req: NextApiRequest, res: NextApiResponse<ResponseData>) {
  if (req.method === "GET") {
    // Ambil semua undangan user
    const { userId } = req.query;

    // TODO: Query dari database dengan userId

    res.status(200).json({
      message: "Undangan berhasil diambil",
      data: [],
    });
  } else if (req.method === "POST") {
    // Buat undangan baru
    const { groom, bride, date, time, location, template } = req.body;

    if (!groom || !bride || !date || !time) {
      return res.status(400).json({
        message: "Data tidak lengkap",
        error: "Mohon isi semua field yang diperlukan",
      });
    }

    // TODO: Simpan ke database

    res.status(201).json({ message: "Undangan berhasil dibuat" });
  } else {
    res.status(405).json({ message: "Method tidak diizinkan" });
  }
}
