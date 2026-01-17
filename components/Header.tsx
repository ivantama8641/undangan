import React from "react";
import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2">
          <div className="text-2xl font-bold text-primary">💍</div>
          <span className="text-xl font-bold text-gray-800">Undangan Digital</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link href="/templates" className="text-gray-600 hover:text-primary transition">
            Template
          </Link>
          <Link href="/dashboard" className="text-gray-600 hover:text-primary transition">
            Undangan Saya
          </Link>
          <Link href="/features" className="text-gray-600 hover:text-primary transition">
            Fitur
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          <Link href="/login" className="text-gray-600 hover:text-primary transition">
            Masuk
          </Link>
          <Link href="/register" className="btn-primary">
            Daftar Gratis
          </Link>
        </div>
      </div>
    </header>
  );
}
