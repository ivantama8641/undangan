import type { NextApiRequest, NextApiResponse } from "next";

type ResponseData = {
  message: string;
  error?: string;
};

export default function handler(req: NextApiRequest, res: NextApiResponse<ResponseData>) {
  if (req.method === "POST") {
    // Proses registrasi
    const { email, password, name } = req.body;

    if (!email || !password || !name) {
      return res.status(400).json({ message: "Data tidak lengkap", error: "Mohon isi semua field" });
    }

    // TODO: Simpan ke database
    // TODO: Hash password

    res.status(201).json({ message: "Registrasi berhasil" });
  } else {
    res.status(405).json({ message: "Method tidak diizinkan" });
  }
}
