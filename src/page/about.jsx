import React from 'react'
import { Link } from 'react-router-dom'


export default function About() {
  return (
    <div className="font-sans p-[50px]">
    <header className="w-full bg-white shadow-sm fixed top-0 left-0 z-50">
      <div className="container mx-auto flex justify-between items-center py-4 px-6">
        <h1 className="text-2xl font-bold text-[#0D47A1]">
          iT<span className="text-black">Live</span>
          <sup className="text-blue-500">•</sup>
        </h1>
        <nav className="hidden md:flex space-x-8 font-medium">
          <a href="#" className="text-blue-600 border-b-2 border-blue-600 pb-1">
            Asosiy
          </a>
          <Link to="/kurslar" className="hover:text-blue-600">Kurslar</Link>
          <Link to="/about" className="hover:text-blue-600">About</Link>
          <Link to="/contact" className="hover:text-blue-600">Contact</Link>
        </nav>
        <div className="flex items-center space-x-3">
          <button className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-100 shadow hover:bg-gray-200">
            ⚙️
          </button>
          <button className="bg-black text-white px-4 py-2 rounded-md">
            Examify
          </button>
          <Link
              to="/verification"
              className="bg-blue-600 text-white px-4 py-2 rounded-md inline-block text-center hover:bg-blue-700 transition"
            >
            Kirish
          </Link>
        </div>
      </div>
    </header>
    <section className="px-6 md:px-16 py-10 bg-gradient-to-b from-white to-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold mb-4">Biz haqimizda</h1>
        <p className="text-gray-700 leading-relaxed mb-10">
          IT LIVE ACADEMY - 08.09.2022 yil tashkil etilgan va hozirgacha faoliyat olib kelmoqda.
          IT LIVE ACADEMY kompaniyasining asosiy faoliyat turi ikkiga bo‘linadi, 
          - Kelajak kasblariga o‘qitish va - IT sohasida xizmatlarini yetkazib berish dan iborat. 
          Bizning akademiyamiz axborot texnologiyalarining barcha tendensiyalari bilan yaqindan tanishtiradi. 
          Shinam o‘quv binosi va zamonaviy texnologiyalarga asoslangan kurslar dasturi bilan yurtimizning eng yirik, 
          xalqaro kompaniyalarida IT karyerangizni boshlaysiz.
        </p>

        <h2 className="text-2xl font-semibold mb-6">Media galereya</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          <img
            src="./public/updated_images/img1.png"
            alt="Media 1"
            className="w-full h-60 object-cover rounded-lg shadow"
          />
          <img
            src="./public/updated_images/img2.png"
            alt="Media 2"
            className="w-full h-60 object-cover rounded-lg shadow"
          />
          <img
            src="./public/updated_images/img3.png"
            alt="Media 3"
            className="w-full h-60 object-cover rounded-lg shadow"
          />
          <img
            src="./public/updated_images/img4.png"
            alt="Media 4"
            className="w-full h-60 object-cover rounded-lg shadow"
          />
          <img
            src="./public/updated_images/img5.png"
            alt="Media 5"
            className="w-full h-60 object-cover rounded-lg shadow"
          />
        </div>
      </div>
    </section>
    <section className="px-6 md:px-16 py-12 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl font-semibold mb-8">
          Sertifikat va guvohnomalar
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white rounded-xl shadow p-4 flex justify-center">
            <img src="./public/updated_images/guvohnoma-itpark (1).jpg" alt="Sertifikat 1" className="h-72 object-contain" />
          </div>
          <div className="bg-white rounded-xl shadow p-4 flex justify-center">
            <img src="./public/updated_images/guvohnoma-itpark.jpg" alt="Sertifikat 2" className="h-72 object-contain" />
          </div>
          <div className="bg-white rounded-xl shadow p-4 flex justify-center">
            <img src="./public/updated_images/guvohnoma.jpg" alt="Sertifikat 3" className="h-72 object-contain" />
          </div>
        </div>

        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold mb-2">
            Tajribali Mentorlar
          </h2>
          <p className="text-gray-600">
            Barcha kurslarimiz tajribali mentorlar tomonidan tayyorlangan
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-xl shadow h-72 flex items-center justify-center">
            <span className="text-gray-400">Mentor 1</span>
          </div>
          <div className="bg-white rounded-xl shadow h-72 flex items-center justify-center">
            <span className="text-gray-400">Mentor 2</span>
          </div>
          <div className="bg-white rounded-xl shadow h-72 flex items-center justify-center">
            <span className="text-gray-400">Mentor 3</span>
          </div>
          <div className="bg-white rounded-xl shadow h-72 flex items-center justify-center">
            <span className="text-gray-400">Mentor 4</span>
          </div>
        </div>
      </div>
    </section>
    <section className="flex flex-col items-center justify-center py-20 bg-gradient-to-b from-white to-gray-50">
          <div className="flex items-center space-x-1 mb-6">
            <span className="text-3xl font-bold text-blue-600">iT</span>
            <span className="text-3xl font-bold">Live</span>
            <span className="text-blue-600 text-2xl">·</span>
          </div>

          <h1 className="text-2xl md:text-3xl font-bold mb-2 text-center">
            Biz bilan muvaffaqiyatga erishing
          </h1>
          <p className="text-gray-600 text-center mb-6">
            Barcha kurslarimiz tajribali mentorlar tomonidan tayyorlangan
          </p>

          <div className="flex space-x-4 mb-16">
            <button className="border border-black text-black hover:bg-gray-100 px-6 py-2 rounded-xl">
              Intro video
            </button>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-xl shadow">
              Bog'lanish
            </button>
          </div>

          <footer className="w-full border-t border-gray-300 flex justify-between text-sm text-gray-600 px-4 py-4">
            <span>© ITLIVE 2024. Barcha huquqlar himoyalangan</span>
            <a href="#" className="hover:underline">Xavfsizlik</a>
          </footer>
      </section>
    </div>
  )
}
