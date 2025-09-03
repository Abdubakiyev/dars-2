import React, { useState, useEffect } from "react";
import {
  Home,
  BookOpen,
  MessageSquare,
  LogOut,
  Bell,
  Settings,
  Moon,
  Sun,
  User,
  Pencil,
} from "lucide-react";

export default function Profile() {
  const [darkMode, setDarkMode] = useState(false);
  const [openProfile, setOpenProfile] = useState(false);
  const [openSettings, setOpenSettings] = useState(false);
  const [openNotifications, setOpenNotifications] = useState(false);

  const [activeTab, setActiveTab] = useState("info"); // default Shaxsiy ma'lumotlar
  const [name, setName] = useState("Davlat Berdinazarov");
  const [image, setImage] = useState(
    "https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg"
  );

  // Telefon state
  const [oldPhone, setOldPhone] = useState("");
  const [newPhone, setNewPhone] = useState("");

  // 🔑 parol inputlari uchun state
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);

  // Dark mode localStorage
  useEffect(() => {
    const savedMode = localStorage.getItem("theme");
    if (savedMode === "dark") {
      setDarkMode(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  const notifications = [
    { id: 1, text: "Tania send you a message", time: "13 minutes ago" },
    { id: 2, text: "Natali replied to your email.", time: "1 hour ago" },
    { id: 3, text: "You've received a payment.", time: "5 hours ago" },
  ];

  // Rasm tanlash
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(URL.createObjectURL(file));
    }
  };

  return (
    <div className="flex h-screen bg-gray-100 text-gray-900 dark:bg-[#0d1117] dark:text-gray-200">
      {/* Sidebar */}
      <aside className="w-64 bg-white text-gray-800 flex flex-col border-r border-gray-200 dark:bg-gray-900 dark:text-white dark:border-gray-700">
        <div className="p-5 flex items-center justify-between border-b border-gray-200 dark:border-gray-700">
          <h1 className="text-2xl font-bold">
            iT<span className="text-blue-400">live</span>
          </h1>
          <button className="bg-gray-200 text-gray-700 px-2 py-1 text-xs rounded dark:bg-gray-700 dark:text-gray-300">
            BOSHQARUV PANELI
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          <a href="#" className="flex items-center space-x-3 p-3 rounded-md hover:bg-gray-200 dark:hover:bg-gray-800">
            <Home className="w-5 h-5" />
            <span>Asosiy</span>
          </a>
          <a href="#" className="flex items-center space-x-3 p-3 rounded-md hover:bg-gray-200 dark:hover:bg-gray-800">
            <BookOpen className="w-5 h-5" />
            <span>Kurslar</span>
          </a>
          <a href="#" className="flex items-center space-x-3 p-3 rounded-md hover:bg-gray-200 dark:hover:bg-gray-800">
            <MessageSquare className="w-5 h-5" />
            <span>Izohlar</span>
          </a>
          <a href="#" className="flex items-center space-x-3 p-3 rounded-md text-red-600 hover:bg-gray-200 dark:hover:bg-gray-800">
            <LogOut className="w-5 h-5" />
            <span>Chiqish</span>
          </a>
        </nav>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="flex items-center justify-between bg-white shadow px-6 py-4 relative dark:bg-gray-800">
          <h2 className="font-semibold text-lg">Mentor</h2>

          <div className="flex items-center space-x-4">
            {/* Notification */}
            <div className="relative">
              <button onClick={() => setOpenNotifications(!openNotifications)} className="relative">
                <Bell className="w-6 h-6 text-gray-600 dark:text-gray-300" />
                <span className="absolute -top-1 -right-1 bg-red-500 text-xs text-white px-1 rounded-full">
                  {notifications.length}
                </span>
              </button>

              {openNotifications && (
                <div className="absolute right-0 mt-3 w-80 bg-white dark:bg-gray-900 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
                  {notifications.map((n) => (
                    <div key={n.id} className="px-4 py-3 border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800">
                      <p className="text-sm text-gray-800 dark:text-gray-200">{n.text}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">⏱ {n.time}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Settings */}
            <div className="relative">
              <button onClick={() => setOpenSettings(!openSettings)}>
                <Settings className="w-6 h-6 text-gray-600 dark:text-gray-300" />
              </button>
              {openSettings && (
                <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-gray-900 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-3">
                  <h3 className="font-semibold text-gray-800 dark:text-gray-200">Sozlamalar</h3>
                  <p className="text-sm text-gray-500 mt-1 dark:text-gray-400">Hammasi joyida ✅</p>
                </div>
              )}
            </div>

            {/* Dark mode */}
            <button onClick={() => setDarkMode(!darkMode)}>
              {darkMode ? <Sun className="w-6 h-6 text-yellow-400" /> : <Moon className="w-6 h-6 text-gray-600" />}
            </button>

            {/* Profile dropdown */}
            <div className="relative">
              <button
                onClick={() => setOpenProfile(!openProfile)}
                className="flex items-center space-x-2 bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded-lg"
              >
                <img src={image} alt="mentor" className="w-8 h-8 rounded-full" />
                <div className="text-sm text-left">
                  <p className="font-medium">{name}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">MENTOR</p>
                </div>
              </button>

              {openProfile && (
                <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-900 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
                  <a href="/profil" className="flex items-center gap-2 px-4 py-2 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800">
                    <User className="w-4 h-4" /> Mening profilim
                  </a>
                  <hr className="dark:border-gray-700" />
                  <a href="/logout" className="flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-gray-100 dark:hover:bg-gray-800">
                    <LogOut className="w-4 h-4" /> Chiqish
                  </a>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 p-6">
          <h1 className="text-2xl font-bold mb-4">Shaxsiy ma'lumotlar</h1>

          <div className="flex bg-white dark:bg-gray-900 shadow rounded-lg overflow-hidden">
            {/* Tabs */}
            <div className="w-64 border-r border-gray-200 dark:border-gray-700">
              <ul className="flex flex-col">
                <li
                  className={`px-4 py-3 cursor-pointer ${activeTab === "info" ? "bg-gray-100 dark:bg-gray-800 font-medium" : "hover:bg-gray-100 dark:hover:bg-gray-800"}`}
                  onClick={() => setActiveTab("info")}
                >
                  Shaxsiy ma'lumotlar
                </li>
                <li
                  className={`px-4 py-3 cursor-pointer ${activeTab === "edit" ? "bg-gray-100 dark:bg-gray-800 font-medium" : "hover:bg-gray-100 dark:hover:bg-gray-800"}`}
                  onClick={() => setActiveTab("edit")}
                >
                  Profilni o'zgartirish
                </li>
                <li
                  className={`px-4 py-3 cursor-pointer ${activeTab === "password" ? "bg-gray-100 dark:bg-gray-800 font-medium" : "hover:bg-gray-100 dark:hover:bg-gray-800"}`}
                  onClick={() => setActiveTab("password")}
                >
                  Parolni o'zgartirish
                </li>
                <li
                  className={`px-4 py-3 cursor-pointer ${activeTab === "phone" ? "bg-gray-100 dark:bg-gray-800 font-medium" : "hover:bg-gray-100 dark:hover:bg-gray-800"}`}
                  onClick={() => setActiveTab("phone")}
                >
                  Telefonni o'zgartirish
                </li>
                <li className="px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer">Qurilmalar</li>
              </ul>
            </div>

            {/* Info / Edit / Password / Phone */}
            <div className="flex-1 p-6">
              {activeTab === "info" && (
                <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6">
                  <img src={image} alt="React Logo" className="w-20 h-20 mb-4" />
                  <p><span className="font-semibold">To‘liq ism:</span> {name}</p>
                  <p><span className="font-semibold">Telefon:</span> +998902406016</p>
                  <p><span className="font-semibold">Yaratilgan sana:</span> Sep 29, 2024, 12:01:10 AM</p>
                </div>
              )}

              {activeTab === "edit" && (
                <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6 max-w-lg">
                  {/* Rasm tanlash */}
                  <div className="flex items-center space-x-4 mb-6">
                    <img src={image} alt="profile" className="w-20 h-20 rounded-full object-cover" />
                    <label className="cursor-pointer bg-gray-200 text-gray-700 px-3 py-2 rounded-md text-sm dark:bg-gray-700 dark:text-gray-300">
                      + Rasm tanlang
                      <input type="file" className="hidden" onChange={handleImageChange} />
                    </label>
                  </div>

                  {/* Ism familiya */}
                  <label className="block mb-2 text-sm font-medium">Ism Familiya</label>
                  <div className="relative mb-4">
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full border-b border-gray-300 dark:border-gray-600 bg-transparent focus:outline-none pr-8"
                    />
                    <Pencil className="absolute right-2 top-2 w-4 h-4 text-gray-400" />
                  </div>

                  {/* Tasdiqlash */}
                  <button className="bg-green-500 text-white px-6 py-2 rounded hover:bg-green-600">
                    Tasdiqlash
                  </button>
                </div>
              )}

              {activeTab === "password" && (
                <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6 max-w-lg">
                  <h2 className="text-lg font-semibold mb-4">Parolni o‘zgartirish</h2>

                  {/* Joriy parol */}
                  <label className="block mb-2 text-sm font-medium">Joriy Parol</label>
                  <div className="relative mb-4">
                    <input
                      type={showCurrentPassword ? "text" : "password"}
                      placeholder="Joriy parolni kiriting"
                      className="w-full border-b border-gray-300 dark:border-gray-600 bg-transparent focus:outline-none pr-8"
                    />
                    <span
                      className="absolute right-2 top-2 cursor-pointer text-gray-400"
                      onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                    >
                      {showCurrentPassword ? "🙈" : "👁️"}
                    </span>
                  </div>

                  {/* Yangi parol */}
                  <label className="block mb-2 text-sm font-medium">Yangi Parol</label>
                  <div className="relative mb-6">
                    <input
                      type={showNewPassword ? "text" : "password"}
                      placeholder="Yangi parolni kiriting"
                      className="w-full border-b border-gray-300 dark:border-gray-600 bg-transparent focus:outline-none pr-8"
                    />
                    <span
                      className="absolute right-2 top-2 cursor-pointer text-gray-400"
                      onClick={() => setShowNewPassword(!showNewPassword)}
                    >
                      {showNewPassword ? "🙈" : "👁️"}
                    </span>
                  </div>

                  <button className="bg-green-500 text-white px-6 py-2 rounded hover:bg-green-600">
                    Tasdiqlash
                  </button>
                </div>
              )}

              {activeTab === "phone" && (
                <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6 max-w-lg">
                  <h2 className="text-lg font-semibold mb-4">Telefonni o‘zgartirish</h2>

                  {/* Eski raqam */}
                  <label className="block mb-2 text-sm font-medium">Eski raqam</label>
                  <div className="relative mb-4">
                    <input
                      type="tel"
                      placeholder="+998"
                      value={oldPhone}
                      onChange={(e) => setOldPhone(e.target.value)}
                      className="w-full border rounded px-4 py-2 focus:outline-none"
                    />
                    <span className="absolute right-3 top-2.5 text-gray-400">📱</span>
                  </div>

                  {/* Yangi raqam */}
                  <label className="block mb-2 text-sm font-medium">Yangi raqam</label>
                  <div className="relative mb-6">
                    <input
                      type="tel"
                      placeholder="+998"
                      value={newPhone}
                      onChange={(e) => setNewPhone(e.target.value)}
                      className="w-full border rounded px-4 py-2 focus:outline-none"
                    />
                    <span className="absolute right-3 top-2.5 text-gray-400">📱</span>
                  </div>

                  <button className="bg-green-500 text-white px-6 py-2 rounded hover:bg-green-600">
                    Tasdiqlash
                  </button>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
