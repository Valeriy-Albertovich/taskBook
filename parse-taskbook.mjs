// Использование:
//   node parse-taskbook.mjs <папка_с_html> <папка_для_json>
// Пример (Windows):
//   node parse-taskbook.mjs C:\task\PT4Help\tasks src\data
//
// Без внешних библиотек, нужен только Node.js 18+.
// Исходные файлы НЕ изменяются, из VS Code их лучше вообще не сохранять
// (там кодировка windows-1251 легко портится).

import fs from "node:fs";
import path from "node:path";

const [, , inDir, outDir] = process.argv;
if (!inDir || !outDir) {
  console.error("Использование: node parse-taskbook.mjs <папка_с_html> <папка_для_json>");
  process.exit(1);
}
fs.mkdirSync(outDir, { recursive: true });

// Файлы, которые не являются списками задач
const SKIP = new Set(["index.html"]);

const NAMED = {
  nbsp: "\u00A0", laquo: "«", raquo: "»", minus: "−", ndash: "–", mdash: "—",
  hellip: "…", times: "×", middot: "·", deg: "°", le: "≤", ge: "≥", ne: "≠",
  plusmn: "±", frac12: "½", sect: "§",
};
const unknownEntities = new Set();
const warnings = [];

// &#183; -> ·, &nbsp; -> неразрывный пробел. &lt; &gt; &amp; оставляем как есть,
// чтобы текст корректно показывался при выводе как HTML.
function decodeEntities(s) {
  return s.replace(/&(#x?[0-9a-fA-F]+|[a-zA-Z0-9]+);/g, (m, body) => {
    if (body === "lt" || body === "gt" || body === "amp") return m;
    if (body[0] === "#") {
      const code = body[1].toLowerCase() === "x"
        ? parseInt(body.slice(2), 16)
        : parseInt(body.slice(1), 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : m;
    }
    if (NAMED[body]) return NAMED[body];
    unknownEntities.add(m);
    return m;
  });
}

const clean = (s) => decodeEntities(s).replace(/\s+/g, " ").trim();
const stripTags = (s) => s.replace(/<[^>]*>/g, "");

function parseFile(filePath, slug) {
  const buf = fs.readFileSync(filePath);
  const html = new TextDecoder("windows-1251").decode(buf);

  // Режем документ на «токены»: заголовки и абзацы по порядку
  const re = /<h1([^>]*)>([\s\S]*?)<\/h1>|<p\s+class="([^"]*)"[^>]*>([\s\S]*?)<\/p>/gi;

  const groups = [];
  let group = null;
  let task = null;
  const ensureGroup = () => {
    if (!group) {
      group = { title: "", comment: [], tasks: [] };
      groups.push(group);
    }
    return group;
  };

  let m;
  while ((m = re.exec(html))) {
    if (m[2] !== undefined) {
      // <h1>
      const isPart = /class="part"/.test(m[1]);
      const title = clean(stripTags(m[2]));
      if (isPart || !title) continue; // общий заголовок «Группы учебных заданий»
      group = { title, comment: [], tasks: [] };
      groups.push(group);
      task = null;
      continue;
    }

    const cls = m[3];
    const inner = m[4];

    if (cls === "ptTask") {
      const label = inner.match(/<span\s+class="ptSpecial"[^>]*>([\s\S]*?)<\/span>/i);
      if (label) {
        const idMatch = stripTags(label[1]).match(/([A-Za-z_]+\d+)/);
        if (!idMatch) {
          warnings.push(`${slug}: не удалось определить номер задания: ${clean(inner).slice(0, 60)}`);
        }
        const id = idMatch ? idMatch[1] : `${slug}-unknown-${ensureGroup().tasks.length + 1}`;
        // Текст после метки, ведущие ". " убираем
        const text = clean(inner.replace(label[0], "")).replace(/^\.\s*/, "");
        task = { id, statement: [text], examples: [] };
        ensureGroup().tasks.push(task);
      } else if (task) {
        // продолжение условия без метки
        task.statement.push(clean(inner));
      } else {
        ensureGroup().comment.push(clean(inner));
      }
    } else if (cls === "ptComment") {
      if (task === null || groups.length === 0) ensureGroup().comment.push(clean(inner));
      else task.statement.push(clean(inner)); // комментарий внутри задания, если такое встретится
    } else if (task) {
      // ptTaskCenter (формулы по центру) и прочие абзацы, относящиеся к заданию
      task.statement.push(clean(inner));
    }

    if (/<img\b/i.test(inner)) {
      warnings.push(`${slug}: в задании ${task ? task.id : "?"} есть картинка (<img>), её надо скопировать отдельно`);
    }
  }

  return groups;
}

const index = [];
const files = fs.readdirSync(inDir).filter((f) => f.toLowerCase().endsWith(".html") && !SKIP.has(f.toLowerCase()));

for (const f of files.sort()) {
  const slug = path.basename(f, ".html");
  const groups = parseFile(path.join(inDir, f), slug).filter((g) => g.tasks.length > 0);
  if (groups.length === 0) {
    warnings.push(`${slug}: задач не найдено, файл пропущен`);
    continue;
  }
  const out = { slug, groups };
  fs.writeFileSync(path.join(outDir, `${slug}.json`), JSON.stringify(out, null, 2), "utf8");
  const count = groups.reduce((n, g) => n + g.tasks.length, 0);
  index.push({ slug, groups: groups.map((g) => g.title).filter(Boolean), count });
  console.log(`${slug}: ${groups.length} групп, ${count} заданий`);
}

fs.writeFileSync(path.join(outDir, "index.json"), JSON.stringify(index, null, 2), "utf8");

const total = index.reduce((n, t) => n + t.count, 0);
console.log(`\nИтого: ${index.length} файлов, ${total} заданий`);
if (unknownEntities.size) console.log("Незнакомые HTML-сущности (дай знать, добавим):", [...unknownEntities].join(" "));
if (warnings.length) console.log("\nПредупреждения:\n - " + warnings.join("\n - "));