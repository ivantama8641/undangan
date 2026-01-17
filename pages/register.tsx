import React, { useState } from "react";
import Head from "next/head";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { useRouter } from "next/router";
import toast from "react-hot-toast";

export default function Register() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    terms: false,
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      toast.error("Password tidak cocok");
      return;
    }

    if (!formData.terms) {
      toast.error("Anda harus menyetujui syarat dan ketentuan");
      return;
    }

    setLoading(true);

    try {
      // Simulasi registrasi
      await new Promise((resolve) => setTimeout(resolve, 1500));

      toast.success("Pendaftaran berhasil! Silakan login.");
      router.push("/login");
    } catch (error) {
      toast.error("Terjadi kesalahan saat pendaftaran");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Head>
        <title>Daftar | Undangan Digital</title>
      </Head>

      <Header />

      <main className="py-12 px-4 bg-gray-50 min-h-screen">
        <div className="max-w-md mx-auto">
          <div className="bg-white rounded-lg shadow-md p-8">
            <h1 className="text-3xl font-bold mb-2 text-center">Daftar</h1>
            <p className="text-gray-600 text-center mb-8">Buat akun baru untuk membuat undangan Anda</p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Nama Lengkap</label>
                <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Nama Anda" className="input-field" required />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="email@example.com" className="input-field" required />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                <input type="password" name="password" value={formData.password} onChange={handleChange} placeholder="••••••••" className="input-field" required />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Konfirmasi Password</label>
                <input type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} placeholder="••••••••" className="input-field" required />
              </div>

              <div>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" name="terms" checked={formData.terms} onChange={handleChange} required />
                  <span className="text-sm text-gray-600">
                    Saya setuju dengan{" "}
                    <Link href="/terms" className="text-primary hover:underline">
                      syarat dan ketentuan
                    </Link>
                  </span>
                </label>
              </div>

              <button type="submit" disabled={loading} className="w-full btn-primary py-3 text-lg disabled:opacity-50">
                {loading ? "Sedang Mendaftar..." : "Daftar"}
              </button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-gray-600">
                Sudah punya akun?{" "}
                <Link href="/login" className="text-primary font-bold hover:underline">
                  Masuk di sini
                </Link>
              </p>
            </div>

            <div className="mt-6 border-t pt-6">
              <p className="text-center text-sm text-gray-600 mb-4">atau daftar dengan</p>
              <button type="button" className="w-full px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition">
                🔵 Google
              </button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
