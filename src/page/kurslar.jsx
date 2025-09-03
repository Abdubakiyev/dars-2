import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function Kurslar() {
  const [active, setActive] = useState("Barcha kurslar");
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const coursess = [
    {
      id: 1,
      title: "PHP LARAVEL",
      teacher: "Ergashev Abdulla",
      originalPrice: 997500,
      discountedPrice: 399000,
      discount: 60,
      tag: "PHP LARAVEL",
      image: "/images/php-laravel.png", 
      tagColor: "bg-green-500"
    },
    {
      id: 2,
      title: "FOUNDATION",
      teacher: "Safarov Oybek",
      originalPrice: 747500,
      discountedPrice: 299000,
      discount: 60,
      tag: "FOUNDATION",
      image: "/images/foundation.png",
      tagColor: "bg-blue-500"
    }
  ];



  const [formData, setFormData] = useState({
    name: "",
    about: "",
    price: "",
    level: "BEGINNER",
    categoryId: "",
    published: true,
    mentorId: "",
    banner: null,
    introVideo: null,
  });

  const categories = [
    "Barcha kurslar",
    "Backend",
    "Frontend",
    "Foundation",
    "Mobil",
    "IT Matematika",
    "Buxgalteriya",
  ];
  const fetchCourses = async (category) => {
    setLoading(true);
    setError(null);

    try {
      let url = `https://fn3.fixoo.uz/courses?offset=0&limit=8`;
      if (category !== "Barcha kurslar") {
        url += `&search=${encodeURIComponent(category)}`;
      }
      const res = await axios.get(url);

      console.log("API javobi:", res.data.data);

      if (res.data.courses) {
        console.log(res.data);

      } else if (res.data) {
        setCourses(res.data.data);
      } else {
        setCourses([]);
        console.error("Kurslar ma'lumotlari array emas");
      }
    } catch (e) {
      console.error(e);
      setError("Kurslarni yuklashda xatolik yuz berdi");
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    fetchCourses(active);
  }, [active]);


  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    if (type === "file") {
      setFormData({ ...formData, [name]: files[0] });
    } else if (type === "checkbox") {
      setFormData({ ...formData, [name]: e.target.checked });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };


  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("name", formData.name);
    data.append("about", formData.about);
    data.append("price", formData.price);
    data.append("level", formData.level);
    data.append("categoryId", formData.categoryId);
    data.append("published", formData.published);
    data.append("mentorId", formData.mentorId);
    if (formData.banner) data.append("banner", formData.banner);
    if (formData.introVideo) data.append("introVideo", formData.introVideo);

    try {
      const response = await axios.post(
        "https://fn3.fixoo.uz/courses?offset=0&limit=8",
        data,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );
      alert("Yangi kurs muvaffaqiyatli yaratildi!");

      fetchCourses(active);

      setFormData({
        name: "",
        about: "",
        price: "",
        level: "BEGINNER",
        categoryId: "",
        published: true,
        mentorId: "",
        banner: null,
        introVideo: null,
      });
    } catch (error) {
      console.error(error);
      alert("Kurs yaratishda xatolik yuz berdi");
    }
  };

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
            <Link to="/kurslar" className="hover:text-blue-600">
              Kurslar
            </Link>
            <Link to="/about" className="hover:text-blue-600">
              About
            </Link>
            <Link to="/contact" className="hover:text-blue-600">
              Contact
            </Link>
          </nav>
          <div className="flex items-center space-x-3">
            <button className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-100 shadow hover:bg-gray-200">
              ⚙️
            </button>
            <button className="bg-black text-white px-4 py-2 rounded-md">
              Examify
            </button>
            <Link to="/login" className="bg-blue-600 text-white px-4 py-2 rounded-md">
              Kirish
            </Link>
          </div>
        </div>
      </header>


      <section className="w-full flex flex-col items-center py-16 px-5 mt-[80px] bg-gradient-to-r from-[#fff] to-[#fff7f2]">
        <h1 className="text-4xl font-bold mb-3 text-center">Ommabop kurslar</h1>
        <p className="text-gray-600 text-center max-w-2xl mb-8">
          Kasbga yo'naltirilgan amaliy mashg'ulotlar yordamida tez va samarali
          ravishda mutaxassislar safiga qo'shiling. Har bir mashg'ulot sohaning
          yetakchi mutaxassislari tomonidan eng zamonaviy o'quv dasturi asosida tayyorlangan.
        </p>


        <div className="flex flex-wrap gap-3 justify-center mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-5 py-2 rounded-lg border transition-all shadow-sm ${active === cat
                  ? "bg-blue-600 text-white border-blue-600"
                  : "bg-white text-blue-600 border-blue-400 hover:bg-blue-100"
                }`}
            >
              {cat}
            </button>
          ))}
        </div>

          d<section className="py-10 px-4 bg-gray-50">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
            {courses.map((course) => (
              <div
                key={course.id}
                className="bg-white rounded-lg shadow-md overflow-hidden"
              >
               
                <div className={`${course.tagColor} text-white px-4 py-1 inline-block rounded-br-lg`}>
                  {course.tag}
                </div>


              
                <div className="bg-gradient-to-r from-red-500 to-red-300 p-6 flex justify-center">
                  <img src={`https://fn3.fixoo.uz/uploads/banner/${course.banner}`} alt={course.name} className="h-24" />
                </div>

              
                <div className="p-4 space-y-2">
                  <div className="text-sm text-gray-600 font-medium">
                    {course.teacher}
                  </div>
                  <h3 className="text-xl font-bold">{course.mentor.fullName}</h3>

                  <div className="text-sm text-gray-500">Chegirma: <span className="font-bold">{course.price / 20}%</span></div>

                  <div className="flex items-center space-x-2">
                    <del className="text-gray-400 text-sm">{course.price.toLocaleString()} uzs</del>
                    <span className="text-lg font-bold text-gray-900">{course.price / 20} uzs</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>


        {loading && <p className="text-center text-gray-600">Yuklanmoqda...</p>}
        {error && <p className="text-center text-red-600">{error}</p>}


        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl w-full mb-12">
          {!loading && !error && courses.length === 0 && (
            <p className="text-center col-span-2 text-gray-600">
              Tanlangan kategoriyada kurslar topilmadi.
            </p>
          )}

          {coursess.map((course) => (
            <div
              key={course.id}
              className="rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all bg-white"
            >
              <div className="p-6 flex justify-center items-center bg-gray-100">
                <img
                  src={course.image || "/updated_images/default.png"}
                  alt={course.title}
                  className="h-20"
                />
              </div>
              <div className="p-5">
                <div className="flex items-center gap-3 mb-3">
                  <img
                    src={course.authorImage || "/img/default-author.webp"}
                    alt={course.author}
                    className="w-10 h-10 rounded-full border"
                  />
                  <p className="font-semibold">{course.author}</p>
                </div>
                <h3 className="text-lg font-bold mb-2">{course.title}</h3>
                {course.discount !== undefined && (
                  <p className="text-gray-600 mb-1">Chegirma: {course.discount}%</p>
                )}
                {course.oldPrice && (
                  <p className="text-sm text-gray-400 line-through">
                    {course.oldPrice.toLocaleString()} UZS
                  </p>
                )}
                {course.newPrice && (
                  <p className="text-2xl font-bold text-blue-600">
                    {course.newPrice.toLocaleString()} UZS
                  </p>
                )}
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
            Bogʻlanish
          </button>
        </div>
        <footer className="w-full border-t border-gray-300 flex justify-between text-sm text-gray-600 px-4 py-4">
          <span>© ITLIVE 2024. Barcha huquqlar himoyalangan</span>
          <a href="#" className="hover:underline">
            Xavfsizlik
          </a>
        </footer>
      </section>
    </div>
  );
}
