import { useState } from "react";
import { getTheme, setTheme } from "../theme.js";

export default function ThemeToggle() {
  const [t, setT] = useState(getTheme());
  const toggle = () => {
    const next = t === "dark" ? "light" : "dark";
    setTheme(next);
    setT(next);
  };
  return (
    <button className="theme-btn" onClick={toggle} title="Сменить тему">
      {t === "dark" ? "☀" : "☾"}
    </button>
  );
}