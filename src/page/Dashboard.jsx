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
} from "lucide-react";

export default function Dashboard() {
  const [openProfile, setOpenProfile] = useState(false);
  const [openSettings, setOpenSettings] = useState(false);
  const [openNotifications, setOpenNotifications] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  // Dark mode toggle
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  const notifications = [
    {
      id: 1,
      avatar: "https://i.ibb.co/2gQ0XxH/avatar1.png",
      text: "Tania send you a message",
      time: "13 minutes ago",
    },
    {
      id: 2,
      avatar: "https://i.ibb.co/TMbN7Qh/avatar2.png",
      text: "Natali replied to your email.",
      time: "1 hour ago",
    },
    {
      id: 3,
      avatar: "https://i.ibb.co/k16LBKN/paypal.png",
      text: "You've received a payment.",
      time: "5 hours ago",
    },
  ];

  return (
    <div className="flex h-screen bg-gray-100 text-gray-900 dark:bg-[#0d1117] dark:text-gray-200">
      {/* Sidebar */}
      <aside className="w-64 bg-white text-gray-800 flex flex-col border-r border-gray-200 dark:bg-gray-900 dark:text-white dark:border-gray-700">
        <div className="p-5 flex items-center justify-between border-b border-gray-200 dark:border-gray-700">
          <h1 className="text-2xl font-bold">
            va<span className="text-blue-400">zifa</span>
          </h1>
          <button className="bg-gray-200 text-gray-700 px-2 py-1 text-xs rounded dark:bg-gray-700 dark:text-gray-300">
            BOSHQARUV PANELI
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          <a
            href="#"
            className="flex items-center space-x-3 bg-blue-600 text-white p-3 rounded-md"
          >
            <Home className="w-5 h-5" />
            <span>Asosiy</span>
          </a>
          <a
            href="#"
            className="flex items-center space-x-3 hover:bg-gray-200 p-3 rounded-md dark:hover:bg-gray-800"
          >
            <BookOpen className="w-5 h-5" />
            <span>Kurslar</span>
          </a>
          <a
            href="#"
            className="flex items-center space-x-3 hover:bg-gray-200 p-3 rounded-md dark:hover:bg-gray-800"
          >
            <MessageSquare className="w-5 h-5" />
            <span>Izohlar</span>
          </a>
          <a
            href="#"
            className="flex items-center space-x-3 hover:bg-gray-200 p-3 rounded-md text-red-600 dark:hover:bg-gray-800"
          >
            <LogOut className="w-5 h-5" />
            <span>Chiqish</span>
          </a>
        </nav>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="flex items-center justify-between bg-white shadow px-6 py-4 relative dark:bg-gray-800">
          <h2 className="font-semibold text-lg flex items-center space-x-2">
            <span className="text-gray-600 dark:text-gray-300">🕒</span>
            <span>Mentor</span>
          </h2>

          <div className="flex items-center space-x-4">
            {/* Notification */}
            <div className="relative">
              <button
                onClick={() => setOpenNotifications(!openNotifications)}
                className="relative"
              >
                <Bell className="w-6 h-6 text-gray-600 dark:text-gray-300" />
                <span className="absolute -top-1 -right-1 bg-red-500 text-xs text-white px-1 rounded-full">
                  {notifications.length}
                </span>
              </button>

              {openNotifications && (
                <div className="absolute right-0 mt-3 w-80 bg-white dark:bg-gray-900 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
                  {notifications.map((n) => (
                    <div
                      key={n.id}
                      className="flex items-start gap-3 px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer border-b dark:border-gray-700"
                    >
                      <img
                        src={n.avatar}
                        alt="avatar"
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      <div>
                        <p className="text-sm font-medium text-gray-800 dark:text-gray-200">
                          {n.text}
                        </p>
                        <p className="text-xs text-gray-500 flex items-center gap-1 dark:text-gray-400">
                          ⏱ {n.time}
                        </p>
                      </div>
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
                  <h3 className="font-semibold text-gray-800 dark:text-gray-200">
                    Sozlamalar
                  </h3>
                  <p className="flex items-center gap-2 text-sm text-gray-500 mt-1 dark:text-gray-400">
                    <Bell className="w-4 h-4" /> Hammasi joyida
                  </p>
                </div>
              )}
            </div>

            {/* Dark mode */}
            <button onClick={() => setDarkMode(!darkMode)}>
              {darkMode ? (
                <Sun className="w-6 h-6 text-yellow-400" />
              ) : (
                <Moon className="w-6 h-6 text-gray-600" />
              )}
            </button>

            {/* Mentor profile */}
            <div className="relative">
              <button
                onClick={() => setOpenProfile(!openProfile)}
                className="flex items-center space-x-2 bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded-lg"
              >
                <img
                  src="https://i.ibb.co/1mxrRrn/avatar.png"
                  alt="mentor"
                  className="w-8 h-8 rounded-full"
                />
                <div className="text-sm text-left">
                  <p className="font-medium">Davlat Berdinazarov</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    MENTOR
                  </p>
                </div>
              </button>

              {/* Dropdown menu */}
              {openProfile && (
                <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-900 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
                  <a
                    href="/profil"
                    className="flex items-center gap-2 px-4 py-2 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800"
                  >
                    <User className="w-4 h-4" /> Mening profilim
                  </a>
                  <hr className="dark:border-gray-700" />
                  <a
                    href="/logout"
                    className="flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-gray-100 dark:hover:bg-gray-800"
                  >
                    <LogOut className="w-4 h-4" /> Chiqish
                  </a>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 p-6">
          <h1 className="text-2xl font-bold mb-2">Asosiy</h1>
          <p className="text-gray-600 dark:text-gray-400">
            Boshqaruv paneli <span className="text-green-500">●</span>
          </p>
        </main>
      </div>
    </div>
  );
}
