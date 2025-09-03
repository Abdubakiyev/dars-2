import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

export default function Login() {
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("https://fn3.fixoo.uz/auth/login", {
        phone,
        password,
      });

      console.log("Login response:", res.data);

      localStorage.setItem("token", res.data.token);

      alert("Kirish muvaffaqiyatli ✅");
      navigate("/home"); 
    } catch (err) {
      console.error("Xatolik:", err);
      alert("Login yoki parol noto‘g‘ri ❌");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white shadow-lg rounded-2xl flex w-full max-w-4xl overflow-hidden">
        <div className="hidden md:flex w-1/2 bg-blue-50 items-center justify-center p-10">
          <img
            src="https://cdn-icons-png.flaticon.com/512/942/942748.png"
            alt="login"
            className="w-3/4"
          />
        </div>

        <div className="w-full md:w-1/2 p-10">
          <h2 className="text-2xl font-bold text-center mb-6">Kirish</h2>

          <form onSubmit={handleLogin} className="space-y-5">
            <div className="relative">
              <input
                type="tel"
                placeholder="Telefon raqam (+998)"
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

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Kirish
            </button>

            <p className="text-center text-gray-600 text-sm">
              Hisobingiz yo'qmi?{" "}
              <Link
                to="/verification"
                className="text-blue-600 font-medium hover:underline"
              >
                Register
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
