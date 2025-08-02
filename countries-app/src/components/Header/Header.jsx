import React, { useState, useEffect } from "react";
import "./styles.css";
import { FaMoon, FaSun } from "react-icons/fa";

const Header = () => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Add or remove 'dark' class on body based on isDark
    if (isDark) {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
  }, [isDark]);

  return (
    <div className="header-container">
      <h2 className="header-title">Where in the world?</h2>
      
      <p
        className="mode-toggle"
        onClick={() => setIsDark(!isDark)}
        style={{ cursor: "pointer", userSelect: "none" }}
      >
        {isDark ? <FaSun /> : <FaMoon />} {isDark ? "Light Mode" : "Dark Mode"}
      </p>
    </div>
  );
};

export default Header;
