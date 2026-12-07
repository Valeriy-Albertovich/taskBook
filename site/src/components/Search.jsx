import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { search } from "../search.js";
import { pageUrl } from "../content.js";

export default function Search() {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const r = useMemo(() => search(q), [q]);

  const close = () => { setOpen(false); setQ(""); };
  const empty = r && !r.pages.length && !r.topics.length && !r.tasks.length;

  return (
    <div
      className="search-box"
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}
    >
      <input
        value={q}
        placeholder="Найти тему или задачу"
        onChange={(e) => { setQ(e.target.value); setOpen(true); }}
        onFocus={() => setOpen(true)}
        onKeyDown={(e) => e.key === "Escape" && close()}
      />
      {open && r && (
        <div className="search-results" onMouseDown={(e) => e.preventDefault()}>
          {empty && <div className="sr-empty">Ничего не найдено</div>}

          {r.pages.length > 0 && <div className="sr-group">Теория</div>}
          {r.pages.map((p) => (
            <Link key={p.path} to={pageUrl(p)} className="sr-item" onClick={close}>
              {p.title}
              {p.description && <small>{p.description}</small>}
            </Link>
          ))}

          {r.topics.length > 0 && <div className="sr-group">Темы задач</div>}
          {r.topics.map((t) => (
            <Link key={t.slug} to={`/topic/${t.slug}`} className="sr-item" onClick={close}>
              {t.groups[0].title}
              <small>{t.slug}</small>
            </Link>
          ))}

          {r.tasks.length > 0 && <div className="sr-group">Задачи</div>}
          {r.tasks.map((k) => (
            <Link
              key={k.id}
              to={`/topic/${k.slug}?task=${k.id}`}
              className="sr-item"
              onClick={close}
            >
              {k.id}
              <small>{k.text.length > 90 ? k.text.slice(0, 90) + "…" : k.text}</small>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}