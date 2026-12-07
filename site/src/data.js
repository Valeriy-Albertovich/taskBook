const files = import.meta.glob("./data/*.json", { eager: true, import: "default" });
const all = Object.values(files).filter((t) => t.slug);

// Основные темы, в нужном порядке. Всё, чего тут нет, уходит в «Доп. темы».
const MAIN = [
  "begin", "integer", "boolean", "if", "case", "for", "while",
  "series", "minmax", "func", "array", "matrix", "string",
];

export const mainTopics = MAIN.map((s) => all.find((t) => t.slug === s)).filter(Boolean);
export const extraTopics = all.filter((t) => !MAIN.includes(t.slug));
export const topics = [...mainTopics, ...extraTopics];

export const countTasks = (topic) =>
  topic.groups.reduce((n, g) => n + g.tasks.length, 0);

// Поиск задачи по номеру, регистр не важен
const byId = {};
for (const t of all)
  for (const g of t.groups)
    for (const k of g.tasks) byId[k.id.toLowerCase()] = k;
export const findTask = (id) => byId[id.toLowerCase()];
