import { FaBell, FaCamera, FaMoon } from "react-icons/fa";

export default function Header() {
  return (
    <header className="flex justify-end items-center gap-4 px-6 py-4 shadow bg-white">
      <FaBell className="text-gray-600 cursor-pointer" />
      <FaCamera className="text-gray-600 cursor-pointer" />
      <FaMoon className="text-gray-600 cursor-pointer" />

      <div className="flex items-center gap-2 ml-4">
        <img
          src="https://i.pravatar.cc/40"
          alt="avatar"
          className="w-10 h-10 rounded-full border"
        />
        <div>
          <p className="font-semibold">Davlat Berdinazarov</p>
          <p className="text-xs text-gray-500 uppercase">Mentor</p>
        </div>
      </div>
    </header>
  );
}
