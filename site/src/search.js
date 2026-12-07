import { topics } from "./data.js";
import { SECTIONS, pagesOf } from "./content.js";

const strip = (s) =>
  s
    .replace(/<[^>]*>/g, " ")
    .replace(/&gt;/g, ">")
    .replace(/&lt;/g, "<")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();

const taskIndex = topics.flatMap((t) =>
  t.groups.flatMap((g) =>
    g.tasks.map((k) => ({ id: k.id, slug: t.slug, text: strip(k.statement.join(" ")) }))
  )
);
const pageIndex = SECTIONS.flatMap((s) => pagesOf(s.id));

export function search(query) {
  const q = query.trim().toLowerCase();
  if (q.length < 2) return null;

  const pages = pageIndex
    .filter((p) => `${p.title} ${p.description} ${p.body}`.toLowerCase().includes(q))
    .slice(0, 6);

  const tops = topics
    .filter((t) => t.slug.includes(q) || t.groups.some((g) => g.title.toLowerCase().includes(q)))
    .slice(0, 6);

  // сначала совпадения по номеру (короткие номера выше), потом по тексту условия
  const byId = taskIndex
    .filter((k) => k.id.toLowerCase().startsWith(q))
    .sort((a, b) => a.id.length - b.id.length);
  const byText = taskIndex.filter(
    (k) => !k.id.toLowerCase().startsWith(q) && k.text.toLowerCase().includes(q)
  );
  const tasks = [...byId, ...byText].slice(0, 8);

  return { pages, topics: tops, tasks };
}