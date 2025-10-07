"use client";
import { useEffect, useState } from "react";
import "./DarkModeToggle.css";

export default function DarkModeToggle() {
  const [dark, setDark] = useState(false);

  // Load saved theme
  useEffect(() => {
    const savedTheme = localStorage.getItem("dark-mode");
    if (savedTheme === "true") {
      setDark(true);
      document.body.classList.add("dark");
    }
  }, []);

  // Apply theme & save preference
  useEffect(() => {
    if (dark) {
      document.body.classList.add("dark");
      localStorage.setItem("dark-mode", "true");
    } else {
      document.body.classList.remove("dark");
      localStorage.setItem("dark-mode", "false");
    }
  }, [dark]);

  return (
    <div className="toggle-switch">
      <input
        type="checkbox"
        id="dark-toggle"
        className="checkbox"
        checked={!dark} // ✅ flip this!
        onChange={() => setDark(!dark)}
      />
      <label htmlFor="dark-toggle" className="switch-label">
        <span className="slider"></span>
      </label>
    </div>
  );
}
