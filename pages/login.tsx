import React, { useState } from "react";
import Head from "next/head";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { useRouter } from "next/router";
import toast from "react-hot-toast";

export default function Login() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Simulasi login
      await new Promise((resolve) => setTimeout(resolve, 1000));

      if (formData.email && formData.password) {
        toast.success("Login berhasil!");
        router.push("/dashboard");
      } else {
        toast.error("Mohon isi email dan password");
      }
    } catch (error) {
      toast.error("Terjadi kesalahan");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Head>
        <title>Masuk | Undangan Digital</title>
      </Head>

      <Header />

      <main className="py-12 px-4 bg-gray-50 min-h-screen">
        <div className="max-w-md mx-auto">
          <div className="bg-white rounded-lg shadow-md p-8">
            <h1 className="text-3xl font-bold mb-2 text-center">Masuk</h1>
            <p className="text-gray-600 text-center mb-8">Masuk ke akun Anda untuk mengelola undangan</p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="email@example.com" className="input-field" required />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                <input type="password" name="password" value={formData.password} onChange={handleChange} placeholder="••••••••" className="input-field" required />
              </div>

              <button type="submit" disabled={loading} className="w-full btn-primary py-3 text-lg disabled:opacity-50">
                {loading ? "Sedang Memproses..." : "Masuk"}
              </button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-gray-600">
                Belum punya akun?{" "}
                <Link href="/register" className="text-primary font-bold hover:underline">
                  Daftar sekarang
                </Link>
              </p>
            </div>

            <div className="mt-6 border-t pt-6">
              <p className="text-center text-sm text-gray-600 mb-4">atau masuk dengan</p>
              <button className="w-full px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition">🔵 Google</button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
