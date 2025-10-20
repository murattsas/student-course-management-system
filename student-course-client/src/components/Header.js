import React from "react";

function Header({ language, setLanguage, theme, setTheme, text }) {
  const toggleLanguage = () => {
    setLanguage(language === "tr" ? "en" : "tr");
  };

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <nav
      className={`navbar navbar-expand-lg shadow-sm mb-4 ${
        theme === "light" ? "bg-white" : "bg-dark"
      }`}
      style={{ borderRadius: "12px", padding: "10px 20px" }}
    >
      <div className="container-fluid d-flex justify-content-between align-items-center">
        <h3
          className={`fw-bold ${
            theme === "light" ? "text-primary" : "text-light"
          }`}
        >
          🎓 {language === "tr" ? text.tr.appName : text.en.appName}
        </h3>

        <div>
          <button
            onClick={toggleLanguage}
            className="btn btn-outline-primary me-2"
          >
            {language === "tr" ? "EN" : "TR"}
          </button>
          <button onClick={toggleTheme} className="btn btn-outline-secondary">
            {theme === "light" ? "🌙" : "☀️"}
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Header;
