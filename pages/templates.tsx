import React, { useState } from "react";
import Head from "next/head";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { INVITATION_TEMPLATES } from "@/lib/utils";

export default function Templates() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const categories = ["all", "elegant", "modern", "traditional", "romantic", "minimalist"];

  const filteredTemplates = selectedCategory === "all" ? INVITATION_TEMPLATES : INVITATION_TEMPLATES.filter((t) => t.category === selectedCategory);

  return (
    <>
      <Head>
        <title>Template Undangan | Undangan Digital</title>
        <meta name="description" content="Pilih dari berbagai template undangan pernikahan digital yang indah dan elegan." />
      </Head>

      <Header />

      <main className="py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold mb-2 text-center">Template Undangan</h1>
          <p className="text-gray-600 text-center mb-12">Pilih template yang sesuai dengan gaya pernikahan Anda</p>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((cat) => (
              <button key={cat} onClick={() => setSelectedCategory(cat)} className={`px-4 py-2 rounded-lg font-medium transition ${selectedCategory === cat ? "bg-primary text-white" : "bg-gray-200 text-gray-700 hover:bg-gray-300"}`}>
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </button>
            ))}
          </div>

          {/* Templates Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTemplates.map((template) => (
              <div key={template.id} className="card hover:shadow-xl transition-shadow">
                <div
                  className="h-48 rounded-lg mb-4 bg-gradient-to-br"
                  style={{
                    background: `linear-gradient(135deg, ${template.defaultColors.primary} 0%, ${template.defaultColors.secondary} 100%)`,
                  }}
                >
                  <div className="h-full flex items-center justify-center text-white text-6xl">💍</div>
                </div>

                <h3 className="text-xl font-bold mb-2">{template.name}</h3>
                <p className="text-gray-600 text-sm mb-4">{template.description}</p>

                <div className="flex gap-2">
                  <Link href={`/create?template=${template.id}`} className="flex-1 px-4 py-2 bg-primary text-white rounded-lg hover:bg-pink-700 transition text-center font-medium">
                    Gunakan Template
                  </Link>
                  <button className="flex-1 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition font-medium">Preview</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
