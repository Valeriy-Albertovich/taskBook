export const getTheme = () =>
  document.documentElement.dataset.theme === "light" ? "light" : "dark";

export function setTheme(t) {
  document.documentElement.dataset.theme = t;
  try { localStorage.setItem("theme", t); } catch { /* не страшно */ }
}