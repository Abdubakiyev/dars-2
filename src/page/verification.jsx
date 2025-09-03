import React, { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function Verification() {
  const [phone, setPhone] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await axios.post("https://fn3.fixoo.uz/verification", {
        type: "register",
        phone,
      });
      alert("Telefon raqamga SMS yuborildi 📲");
    } catch (err) {
      console.error("Xatolik:", err);
      alert("Ro'yxatdan o'tishda xatolik yuz berdi!");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold text-center text-blue-600 mb-6">
          Ro'yxatdan o'tish
        </h2>

        <form onSubmit={handleRegister} className="space-y-5">
          <input
            type="tel"
            placeholder="+998901234567"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            required
          />

          <Link
              to="/register"
              className="bg-blue-600 text-white px-4 py-2 rounded-md inline-block text-center hover:bg-blue-700 transition"
            >
            Kirish
          </Link>
        </form>
      </div>
    </div>
  );
}
