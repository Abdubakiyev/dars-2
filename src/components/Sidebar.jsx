import { useState } from "react";
import { FaChevronDown, FaHome, FaBook, FaCommentDots, FaSignOutAlt } from "react-icons/fa";

export default function Sidebar() {
  const [openCourses, setOpenCourses] = useState(false);

  return (
    <div className="w-64 h-screen bg-[#0e1016] text-white flex flex-col px-4 py-6">
      <div className="text-2xl font-bold mb-10">
        <span className="text-blue-400">iT</span>live<sup className="text-sm ml-1">🧠</sup>
      </div>

      <p className="text-xs text-gray-300 uppercase mb-3">Boshqaruv Paneli</p>

      <nav className="flex flex-col gap-2">
        <button className="flex items-center gap-2 bg-blue-600 rounded px-3 py-2">
          <FaHome /> Asosiy
        </button>

        <div>
          <button
            onClick={() => setOpenCourses(!openCourses)}
            className="flex items-center justify-between w-full px-3 py-2 rounded hover:bg-gray-700"
          >
            <span className="flex items-center gap-2">
              <FaBook /> Kurslar
            </span>
            <FaChevronDown className={`${openCourses ? "rotate-180" : ""} transition-transform`} />
          </button>
          {openCourses && (
            <div className="ml-6 mt-1 space-y-1 text-sm">
              <p className="hover:underline cursor-pointer">Kurs 1</p>
              <p className="hover:underline cursor-pointer">Kurs 2</p>
            </div>
          )}
        </div>

        <button className="flex items-center gap-2 px-3 py-2 rounded hover:bg-gray-700">
          <FaCommentDots /> Izohlar
        </button>

        <button className="flex items-center gap-2 mt-auto px-3 py-2 rounded hover:bg-gray-700 text-red-400">
          <FaSignOutAlt /> Chiqish
        </button>
      </nav>
    </div>
  );
}
