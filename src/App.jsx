import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./page/home";
import Kurslar from "./page/kurslar";
import About from "./page/about";
import Contact from "./page/contact";
import Login from "./page/login";
import Register from "./page/register";
import Verification from "./page/verification";
import Dashboard from "./page/Dashboard";
import Profile from "./page/mentor.profil";
import Categories from "./page/kurs";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/kurslar" element={<Kurslar />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/verification" element={<Verification />} />
        <Route path="/mentor" element={<Dashboard />} />
        <Route path="/profil" element={<Profile />} />
        <Route path="/kurs/categories" element={<Categories />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
