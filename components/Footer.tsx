import React from "react";
import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300 mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="text-2xl font-bold text-white mb-4">💍 Undangan Digital</div>
            <p className="text-sm">Buat undangan pernikahan digital yang indah dan interaktif dengan mudah.</p>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4">Produk</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/templates" className="hover:text-primary transition">
                  Template
                </Link>
              </li>
              <li>
                <Link href="/features" className="hover:text-primary transition">
                  Fitur
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-primary transition">
                  Harga
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4">Perusahaan</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="hover:text-primary transition">
                  Tentang Kami
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-primary transition">
                  Kontak
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-primary transition">
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4">Dukungan</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/help" className="hover:text-primary transition">
                  Bantuan
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-primary transition">
                  Privasi
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-primary transition">
                  Syarat & Ketentuan
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8">
          <p className="text-sm text-center">© {currentYear} Undangan Digital. Semua hak dilindungi.</p>
        </div>
      </div>
    </footer>
  );
}
