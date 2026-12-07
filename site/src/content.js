// Все .md из src/content/<раздел>/NN-имя.md
const raw = import.meta.glob("./content/*/*.md", {
  eager: true,
  query: "?raw",
  import: "default",
});

export const SECTIONS = [
  { id: "cpp", title: "C++", icon: "</>" },
  { id: "arduino", title: "Arduino", icon: "◫" },
];

function parse(path, text) {
  const m = path.match(/\.\/content\/([^/]+)\/(?:\d+-)?([^/]+)\.md$/);
  const [, section, slug] = m;
  let meta = {};
  let body = text;
  const fm = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (fm) {
    body = text.slice(fm[0].length);
    for (const line of fm[1].split(/\r?\n/)) {
      const i = line.indexOf(":");
      if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
    }
  }
  return { path, section, slug, title: meta.title || slug, description: meta.description || "", body };
}

const pages = Object.entries(raw)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([path, text]) => parse(path, text));

export const pagesOf = (section) => pages.filter((p) => p.section === section);
export const findPage = (section, slug) =>
  pages.find((p) => p.section === section && p.slug === slug);
export const pageUrl = (p) => `/learn/${p.section}/${p.slug}`;

export const neighbors = (page) => {
  const list = pagesOf(page.section);
  const i = list.indexOf(page);
  return { prev: list[i - 1], next: list[i + 1] };
};