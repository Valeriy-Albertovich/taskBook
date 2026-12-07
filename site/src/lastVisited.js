export const saveLast = (item) => {
  try { localStorage.setItem("last", JSON.stringify(item)); } catch { /* не страшно */ }
};
export const loadLast = () => {
  try { return JSON.parse(localStorage.getItem("last")); } catch { return null; }
};