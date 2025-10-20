import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "./App.css";
import Students from "./components/Students";
import Courses from "./components/Courses";
import Header from "./components/Header";
import About from "./components/About";
import Contact from "./components/Contact";

function App() {
  const [language, setLanguage] = useState("tr");
  const [theme, setTheme] = useState("light");

  const text = {
    tr: {
      appName: "Öğrenci-Ders Sistemi",
      students: "Öğrenciler",
      courses: "Dersler",
      about: "Hakkında",
      contact: "İletişim",
    },
    en: {
      appName: "Student-Course System",
      students: "Students",
      courses: "Courses",
      about: "About",
      contact: "Contact",
    },
  };

  return (
    <Router>
      <div
        className={`container mt-4 ${
          theme === "light" ? "bg-light" : "bg-dark text-white"
        }`}
      >
        <Header
          language={language}
          setLanguage={setLanguage}
          theme={theme}
          setTheme={setTheme}
          text={text}
        />

        {/* 🌍 Menü Butonları */}
        <div className="d-flex justify-content-center mb-3 gap-3 flex-wrap">
          <Link to="/" className="btn btn-outline-primary">
            {language === "tr" ? text.tr.students : text.en.students}
          </Link>
          <Link to="/courses" className="btn btn-outline-primary">
            {language === "tr" ? text.tr.courses : text.en.courses}
          </Link>
          <Link to="/about" className="btn btn-outline-secondary">
            {language === "tr" ? text.tr.about : text.en.about}
          </Link>
          <Link to="/contact" className="btn btn-outline-secondary">
            {language === "tr" ? text.tr.contact : text.en.contact}
          </Link>
        </div>

        {/* 📄 Sayfalar */}
        <Routes>
          <Route
            path="/"
            element={<Students language={language} text={text} />}
          />
          <Route
            path="/courses"
            element={<Courses language={language} text={text} />}
          />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
