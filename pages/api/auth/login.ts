import type { NextApiRequest, NextApiResponse } from "next";

type ResponseData = {
  message: string;
  token?: string;
  error?: string;
};

export default function handler(req: NextApiRequest, res: NextApiResponse<ResponseData>) {
  if (req.method === "POST") {
    // Proses login
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email dan password diperlukan", error: "Data tidak lengkap" });
    }

    // TODO: Validasi dari database
    // TODO: Generate JWT token

    res.status(200).json({
      message: "Login berhasil",
      token: "dummy_token_" + Date.now(),
    });
  } else {
    res.status(405).json({ message: "Method tidak diizinkan" });
  }
}
