import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Home() {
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

  const mentors = [
    { id: 1, name: "Mentor 1", img: "./public/updated_images/img1.png" },
    { id: 2, name: "Mentor 2", img: "./public/updated_images/img2.png" },
    { id: 3, name: "Mentor 3", img: "./public/updated_images/img3.png" },
    { id: 4, name: "React JS", img: "./public/updated_images/img4.png" },
  ];

  const reviews = [
    {
      id: 1,
      name: "avazbek joraboyev",
      text: "⭐⭐⭐⭐⭐ 5 oy oldin",
      comment: "Zo‘r kurs!",
      role: "HTML CSS kursi o‘quvchisi",
      avatar: "./public/img/pbf_404c0fe0-c20e-4ae4-b3ef-75c6c30f79f6.png",
    },
    {
      id: 2,
      name: "Eldorbek Baxronov",
      text: "⭐⭐⭐⭐⭐ 7 oy oldin",
      comment: "Judaxam Zo‘r",
      role: "HTML CSS kursi o‘quvchisi",
      avatar: "./public/img/pbf_404c0fe0-c20e-4ae4-b3ef-75c6c30f79f6.png",
    },
    {
      id: 3,
      name: "Tursunqulov Islom",
      text: "⭐⭐⭐⭐⭐ 7 oy oldin",
      comment: "zor",
      role: "HTML CSS kursi o‘quvchisi",
      avatar: "./public/img/pbf_404c0fe0-c20e-4ae4-b3ef-75c6c30f79f6.png",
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
            <Link
              to="/verification"
              className="bg-blue-600 text-white px-4 py-2 rounded-md inline-block text-center hover:bg-blue-700 transition"
            >
            Kirish
            </Link>
          </div>
        </div>
      </header>

      <section className="pt-28 bg-gradient-to-r from-white to-blue-50">
        <div className="container mx-auto flex flex-col md:flex-row items-center px-6">
          <div className="flex-1 mb-10 md:mb-0">
            <h2 className="text-5xl font-bold leading-snug mb-6">
              <span className="bg-gradient-to-r from-purple-600 to-red-600 bg-clip-text text-transparent">
                Kelajak kasblarini
              </span>{" "}
              biz bilan o‘rganing!
            </h2>
            <p className="text-gray-600 text-lg mb-6">
              Dasturlashni arzon va sifatli o‘qib, o‘z karyerangizni quring.
            </p>
            <button className="bg-blue-600 text-white px-6 py-3 rounded-xl shadow hover:bg-blue-700">
              Kurslar bilan tanishish
            </button>
          </div>
          <div className="flex-1 flex justify-center">
            <img
              src="./public/img/home.png"
              alt="Hero"
              className="w-full max-w-md"
            />
          </div>
        </div>
      </section>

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

      <section className="py-16 px-6 md:px-12 bg-white">
        <h2 className="text-4xl font-bold text-center mb-4">Bizga qo'shiling</h2>
        <p className="text-gray-600 text-center max-w-3xl mx-auto mb-12">
          Bizning safiga nafaqat o‘rganuvchi balki yetarlicha tajribangiz bo‘lsa mentor sifatida ham qo‘shilishingiz mumkin.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <div className="p-6 rounded-xl border shadow hover:shadow-lg transition">
            <h3 className="text-xl font-bold mb-3">O'quvchimisiz?</h3>
            <p className="text-gray-600 mb-6">
              Agarda o‘quvchi bo‘lsangiz bizning xalqaro darajadagi tajribali mentorlarimizga shogird bo‘ling
            </p>
            <button className="px-5 py-2 bg-blue-500 text-white rounded-lg shadow hover:bg-blue-600">
              Boshlash
            </button>
          </div>
          <div className="p-6 rounded-xl border shadow hover:shadow-lg transition">
            <h3 className="text-xl font-bold mb-3">Mentormisiz?</h3>
            <p className="text-gray-600 mb-6">
              Bizning mualliflar jamoamizga qo‘shilib, o‘z tajribangizni boshqalar bilan osongina va qulay platforma orqali ulashing
            </p>
            <button className="px-5 py-2 bg-blue-500 text-white rounded-lg shadow hover:bg-blue-600">
              Boshlash
            </button>
          </div>
        </div>
      </section>

      <section className="py-16 px-6 md:px-12 bg-blue-500 text-white">
        <div className="container mx-auto flex flex-col md:flex-row items-center gap-10">
          <div className="flex-1">
            <h2 className="text-4xl md:text-5xl font-bold leading-snug mb-6">
              Istalgan nuqtadan onlayn <br /> o’qish imkoniyati
            </h2>
            <p className="text-lg text-white/90 mb-8">
              Biz sizga bu imkoniyatni taqdim qilamiz
            </p>
            <button className="px-6 py-3 bg-white text-blue-600 rounded-lg shadow hover:bg-gray-100">
              Ro'yxatdan o'tish
            </button>
          </div>
          <div className="flex-1 flex justify-center">
            <img
              src="./public/img/3d-img.webp"
              alt="AI Brain"
              className="w-full max-w-sm"
            />
          </div>
        </div>
      </section>

      <section className="py-16 bg-white text-center">
        <h2 className="text-4xl font-bold mb-3">Tajribali Mentorlar</h2>
        <p className="text-gray-600 mb-10">
          Barcha kurslarimiz tajribali mentorlar tomonidan tayyorlangan
        </p>
        <div className="flex flex-wrap justify-center gap-6">
          {mentors.map((mentor) => (
            <div
              key={mentor.id}
              className="w-52 h-64 bg-white rounded-xl shadow hover:shadow-lg overflow-hidden"
            >
              <img
                src={mentor.img}
                alt={mentor.name}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 bg-gradient-to-r from-white to-blue-50">
        <h2 className="text-4xl font-bold text-center mb-3">Izohlar</h2>
        <p className="text-gray-600 text-center mb-10">
          O‘quvchilarimiz tomonidan qoldirilgan izohlar
        </p>
        <div className="flex flex-wrap justify-center gap-6">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="bg-white p-6 rounded-xl shadow-md w-80 hover:shadow-lg transition"
            >
              <span className="text-orange-500 text-3xl font-bold">“</span>
              <p className="text-gray-700 mb-4">{review.comment}</p>
              <div className="flex items-center gap-3">
                <img
                  src={review.avatar}
                  alt={review.name}
                  className="w-10 h-10 rounded-full"
                />
                <div>
                  <h3 className="font-semibold">{review.name}</h3>
                  <p className="text-sm text-gray-500">{review.text}</p>
                  <p className="text-sm text-gray-400">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-8 space-x-2">
          <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
          <span className="w-2 h-2 bg-gray-300 rounded-full"></span>
          <span className="w-2 h-2 bg-gray-300 rounded-full"></span>
          <span className="w-2 h-2 bg-gray-300 rounded-full"></span>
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
  );
}
