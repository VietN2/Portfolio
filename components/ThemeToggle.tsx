"use client";

import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<"dark" | "light" | null>(null);

  useEffect(() => {
    const current = document.documentElement.getAttribute("data-theme");
    setTheme(current === "light" ? "light" : "dark");
  }, []);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      // private mode — theme just won't persist
    }
    setTheme(next);
  };

  return (
    <button
      onClick={toggle}
      aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
      className="mono-label border border-line px-3 py-1.5 transition-colors hover:bg-fg hover:text-bg"
      style={{ color: "inherit" }}
    >
      {/* Render both labels until mounted to avoid hydration mismatch */}
      {theme === null ? "· · ·" : theme === "dark" ? "Light" : "Dark"}
    </button>
  );
}
