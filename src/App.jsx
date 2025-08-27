import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./page/home";
import Kurslar from "./page/kurslar";
import About from "./page/about";
import Contact from "./page/contact";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/kurslar" element={<Kurslar />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
