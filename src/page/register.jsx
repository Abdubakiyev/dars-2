import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

export default function Register() {
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [fullName, setFullName] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Parollar mos emas!");
      return;
    }

    try {
      await axios.post("https://fn3.fixoo.uz/auth/register", {
        phone,
        password,
        otp,
        fullName,
      });
      alert("Ro'yxatdan muvaffaqiyatli o'tdingiz 🎉");
    } catch (err) {
      console.error("Xatolik:", err);
      alert("Ro'yxatdan o'tishda xatolik yuz berdi!");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white shadow-lg rounded-2xl flex w-full max-w-5xl overflow-hidden">
        <div className="hidden md:flex w-1/2 bg-blue-50 items-center justify-center p-10">
          <img
            src="https://cdn-icons-png.flaticon.com/512/942/942748.png"
            alt="signup"
            className="w-3/4"
          />
        </div>

        <div className="w-full md:w-1/2 p-10">
          <h2 className="text-2xl font-bold text-center mb-6">
            Ro'yxatdan o'tish
          </h2>

          <form onSubmit={handleRegister} className="space-y-5">
            <div className="relative">
              <input
                type="tel"
                placeholder="+998901234567"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full border rounded-lg pl-10 pr-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                required
              />
              <span className="absolute left-3 top-2.5 text-gray-400">📱</span>
            </div>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Parol"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border rounded-lg pl-4 pr-10 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-2.5 text-gray-400"
              >
                {showPassword ? "🙈" : "👁️"}
              </button>
            </div>

            <div className="relative">
              <input
                type="text"
                placeholder="SMS kod (1234)"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                className="w-full border rounded-lg pl-10 pr-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                required
              />
              <span className="absolute left-3 top-2.5 text-gray-400">🔑</span>
            </div>

            <div className="relative">
              <input
                type="text"
                placeholder="F.I.Sh"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full border rounded-lg pl-10 pr-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                required
              />
              <span className="absolute left-3 top-2.5 text-gray-400">👤</span>
            </div>

            <Link
              to="/"
              className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Ro'yxatdan o'tish
            </Link>

            <p className="text-center text-gray-600 text-sm">
              Menda hisob mavjud?{" "}
              <Link
                to="/login"
                className="text-blue-600 font-medium hover:underline"
              >
                Login
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
