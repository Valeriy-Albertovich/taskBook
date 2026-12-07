import { useSyncExternalStore } from "react";

const KEY = "basket";
const listeners = new Set();

const read = () => {
  try { return JSON.parse(localStorage.getItem(KEY)) ?? []; }
  catch { return []; }
};
let cache = read();

const write = (arr) => {
  cache = arr;
  try { localStorage.setItem(KEY, JSON.stringify(arr)); } catch { /* не страшно */ }
  listeners.forEach((l) => l());
};

export const basketActions = {
  toggle: (id) => write(cache.includes(id) ? cache.filter((x) => x !== id) : [...cache, id]),
  remove: (id) => write(cache.filter((x) => x !== id)),
  clear: () => write([]),
};

export const useBasket = () =>
  useSyncExternalStore(
    (cb) => { listeners.add(cb); return () => listeners.delete(cb); },
    () => cache
  );