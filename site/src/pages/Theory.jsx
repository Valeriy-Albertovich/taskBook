import { Link, useParams } from "react-router-dom";
import { SECTIONS, findPage, neighbors, pageUrl } from "../content.js";
import Markdown from "../components/Markdown.jsx";
import { useEffect } from "react";
import { saveLast } from "../lastVisited.js";


export default function Theory() {
  const { section, slug } = useParams();
  const page = findPage(section, slug);
  useEffect(() => {
    if (page) saveLast({ to: pageUrl(page), title: page.title });
    }, [page]);
    
  if (!page) return <div className="page">Страница не найдена</div>;

  const sec = SECTIONS.find((s) => s.id === section);
  const { prev, next } = neighbors(page);

  return (
    <article className="page">
      <div className="crumbs">{sec?.title} / {page.title}</div>
      <h1>{page.title}</h1>
      {page.description && <p className="lead">{page.description}</p>}
      <hr />
      <Markdown>{page.body}</Markdown>
      <div className="pager">
        {prev ? (
          <Link to={pageUrl(prev)}>
            <small>← Предыдущая тема</small>
            {prev.title}
          </Link>
        ) : <span />}
        {next ? (
          <Link to={pageUrl(next)} className="next">
            <small>Следующая тема →</small>
            {next.title}
          </Link>
        ) : <span />}
      </div>
    </article>
  );
}