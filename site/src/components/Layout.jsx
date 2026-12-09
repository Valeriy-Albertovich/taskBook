import { useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import { useBasket } from "../basket.js";
import { SECTIONS, pagesOf, pageUrl } from "../content.js";
import { mainTopics, extraTopics } from "../data.js";
import Search from "./Search.jsx";
import ThemeToggle from "./ThemeToggle.jsx";

function NavGroup({ icon, title, items, visible }) {
  const [open, setOpen] = useState(true);
  const [all, setAll] = useState(false);
  if (items.length === 0) return null;

  const shown = all ? items : items.slice(0, visible);
  const hidden = items.length - shown.length;

  return (
    <div className="nav-group">
      <button className="nav-group-head" onClick={() => setOpen(!open)}>
        <span className="nav-icon">{icon}</span>
        <span className="nav-title">{title}</span>
        <span className="nav-count">{items.length}</span>
        <span className="nav-chev">{open ? "⌄" : "›"}</span>
      </button>
      {open && (
        <div className="nav-items">
          {shown.map((it) => (
            <NavLink
              key={it.to}
              to={it.to}
              title={it.hint}
              className={({ isActive }) => "nav-item" + (isActive ? " active" : "")}
            >
              {it.label}
            </NavLink>
          ))}
          {hidden > 0 && (
            <button className="nav-more" onClick={() => setAll(true)}>Ещё {hidden} тем</button>
          )}
          {all && items.length > visible && (
            <button className="nav-more" onClick={() => setAll(false)}>Свернуть</button>
          )}
        </div>
      )}
    </div>
  );
}

const cap = (s) => s[0].toUpperCase() + s.slice(1);

export default function Layout() {
  const basket = useBasket();
  const [menu, setMenu] = useState(false);

  const taskItems = [...mainTopics, ...extraTopics].map((t) => ({
    to: `/topic/${t.slug}`,
    label: cap(t.slug),
    hint: t.groups[0].title,
  }));

  return (
    <>
      <header className="topbar">
        <button className="burger" onClick={() => setMenu(!menu)} aria-label="Меню">☰</button>
        <Link to="/" className="brand">
          <span className="brand-mark">&lt;/&gt;</span>
          <span className="brand-text">чисто по полочкам</span>
        </Link>
        <span className="tagline">Учебник по C++ и Arduino</span>
        <div className="search">
          <Search />
          <Link className="basket-btn" to="/current">Подборка({basket.length})</Link>
        </div>
        <ThemeToggle />
      </header>

      <div className="shell">
        {menu && <div className="overlay" onClick={() => setMenu(false)} />}
        <aside
          className={`sidebar${menu ? " open" : ""}`}
          onClick={(e) => e.target.closest("a") && setMenu(false)}
        >
          <div className="nav-label">СОДЕРЖАНИЕ</div>
          {SECTIONS.map((s) => (
            <NavGroup
              key={s.id}
              icon={s.icon}
              title={s.title}
              visible={9}
              items={pagesOf(s.id).map((p) => ({ to: pageUrl(p), label: p.title }))}
            />
          ))}
          <NavGroup icon="☑" title="Задачи" items={taskItems} visible={mainTopics.length} />
          <div className="side-note">
            <strong>Разбирайтесь. Пробуйте. Пишите сами.</strong>
            <span>Давайте мозги не делайте, все и так понятно.</span>
          </div>
        </aside>
        <main className="main">
          <Outlet />
        </main>
      </div>
    </>
  );
}