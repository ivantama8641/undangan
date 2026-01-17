import React from "react";
import Head from "next/head";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function Home() {
  const features = [
    {
      icon: "🎨",
      title: "Template Indah",
      description: "Pilih dari berbagai template pernikahan yang elegan dan modern",
    },
    {
      icon: "✏️",
      title: "Mudah Diatur",
      description: "Sesuaikan warna, font, dan tata letak sesuai keinginan Anda",
    },
    {
      icon: "🎵",
      title: "Multimedia",
      description: "Tambahkan foto, video, musik, dan konten multimedia lainnya",
    },
    {
      icon: "💬",
      title: "RSVP Interaktif",
      description: "Tamu dapat mengkonfirmasi kehadiran mereka dengan mudah",
    },
    {
      icon: "📊",
      title: "Analitik",
      description: "Pantau berapa banyak orang yang melihat dan merespons undangan Anda",
    },
    {
      icon: "🔗",
      title: "Mudah Dibagikan",
      description: "Bagikan melalui WhatsApp, Facebook, Email, dan media lainnya",
    },
  ];

  return (
    <>
      <Head>
        <title>Undangan Digital | Buat Undangan Pernikahan Online</title>
        <meta name="description" content="Buat undangan pernikahan digital yang indah dan interaktif dengan mudah. Bagikan melalui berbagai media sosial." />
      </Head>

      <Header />

      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-pink-50 to-purple-50 py-20 px-4">
          <div className="max-w-6xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">Buat Undangan Pernikahan Digital</h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">Bagikan momen spesial Anda dengan cara yang modern. Buat undangan digital yang indah, interaktif, dan mudah dibagikan kepada semua tamu.</p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Link href="/create" className="btn-primary text-lg">
                Buat Undangan Sekarang
              </Link>
              <Link href="/templates" className="btn-secondary text-lg">
                Lihat Template
              </Link>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-12">Fitur Unggulan</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, idx) => (
                <div key={idx} className="card text-center">
                  <div className="text-5xl mb-4">{feature.icon}</div>
                  <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="py-16 px-4 bg-gray-50">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-12">Cara Kerjanya</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                { num: "1", title: "Pilih Template", desc: "Pilih template yang sesuai dengan gaya Anda" },
                { num: "2", title: "Isi Data", desc: "Masukkan informasi pernikahan dan nama tamu" },
                { num: "3", title: "Sesuaikan", desc: "Sesuaikan warna, font, dan konten" },
                { num: "4", title: "Bagikan", desc: "Bagikan link ke tamu melalui berbagai media" },
              ].map((step, idx) => (
                <div key={idx} className="text-center">
                  <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">{step.num}</div>
                  <h3 className="text-lg font-bold mb-2">{step.title}</h3>
                  <p className="text-gray-600 text-sm">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 px-4 bg-primary text-white">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6">Siap Membuat Undangan Anda?</h2>
            <p className="text-lg mb-8 opacity-90">Gratis untuk membuat dan membagikan undangan pernikahan digital pertama Anda.</p>
            <Link href="/register" className="inline-block px-8 py-3 bg-white text-primary font-bold rounded-lg hover:bg-gray-100 transition">
              Daftar Gratis Sekarang
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
