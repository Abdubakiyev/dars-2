import React, { useState } from 'react'
import { Link } from 'react-router-dom';

export default function Kurslar() {
    const [active, setActive] = useState("Barcha kurslar");

  const categories = [
    "Barcha kurslar",
    "Backend",
    "Frontend",
    "Foundation",
    "Mobil",
    "IT Matematika",
    "Buxgalteriya",
  ];

  const courses = [
    {
      id: 1,
      category: "Backend",
      title: "PHP LARAVEL",
      author: "Ergashev Abdulla",
      discount: 60,
      oldPrice: 997500,
      newPrice: 399000,
      image: "./public/updated_images/img1.png",
      label: "PHP LARAVEL",
      bg: "bg-red-500",
    },
    {
      id: 2,
      category: "Foundation",
      title: "FOUNDATION",
      author: "Safarov Oybek",
      discount: 60,
      oldPrice: 747500,
      newPrice: 299000,
      image: "./public/updated_images/img2.png",
      label: "FOUNDATION",
      bg: "bg-gray-100",
    },
  ];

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
            <button className="bg-blue-600 text-white px-4 py-2 rounded-md">
              Kirish
            </button>
          </div>
        </div>
      </header>
      
      <section className="w-full flex flex-col items-center py-16 px-5 bg-gradient-to-r from-[#fff] to-[#fff7f2]">
        <h1 className="text-4xl font-bold mb-3 text-center">Ommabop kurslar</h1>
        <p className="text-gray-600 text-center max-w-2xl mb-8">
          Kasbga yo'naltirilgan amaliy mashg'ulotlar yordamida tez va samarali
          ravishda mutaxassislar safiga qo'shiling. Har bir mashg'ulot sohaning
          yetakchi mutaxassislari tomonidan eng zamonaviy o'quv dasturi asosida
          tayyorlangan.
        </p>
        <div className="flex flex-wrap gap-3 justify-center mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-5 py-2 rounded-lg border transition-all shadow-sm ${
                active === cat
                  ? "bg-blue-600 text-white border-blue-600"
                  : "bg-white text-blue-600 border-blue-400 hover:bg-blue-100"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl w-full">
          {courses.map((course) => (
            <div
              key={course.id}
              className="rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all bg-white"
            >
              <div className={`${course.bg} p-6 flex justify-center items-center`}>
                <img src={course.image} alt={course.title} className="h-20" />
              </div>
              <div className="p-5">
                <div className="flex items-center gap-3 mb-3">
                  <img
                    src="./public/img/3d-img.webp"
                    alt={course.author}
                    className="w-10 h-10 rounded-full border"
                  />
                  <p className="font-semibold">{course.author}</p>
                </div>
                <h3 className="text-lg font-bold mb-2">{course.title}</h3>
                <p className="text-gray-600 mb-1">
                  Chegirma: {course.discount}%
                </p>
                <p className="text-sm text-gray-400 line-through">
                  {course.oldPrice.toLocaleString()} UZS
                </p>
                <p className="text-2xl font-bold text-blue-600">
                  {course.newPrice.toLocaleString()} UZS
                </p>
              </div>
            </div>
          ))}
        </div>
        <button className="mt-10 px-6 py-3 text-lg rounded-xl bg-blue-600 text-white hover:bg-blue-700">
          KO'PROQ KO'RISH
        </button>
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
