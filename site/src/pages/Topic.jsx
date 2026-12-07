import { useEffect } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import { topics } from "../data.js";
import { saveLast } from "../lastVisited.js";
import TaskCard from "../components/TaskCard.jsx";

const Html = ({ html }) => <span dangerouslySetInnerHTML={{ __html: html }} />;
const cap = (s) => s[0].toUpperCase() + s.slice(1);

export default function Topic() {
  const { slug } = useParams();
  const [params] = useSearchParams();
  const target = params.get("task");
  const topic = topics.find((t) => t.slug === slug);

  useEffect(() => {
    if (topic) saveLast({ to: `/topic/${slug}`, title: topic.groups[0].title });
  }, [topic, slug]);

  useEffect(() => {
    if (target) document.getElementById(`task-${target}`)?.scrollIntoView({ block: "center" });
  }, [target, slug]);

  if (!topic) return <div className="page">Тема не найдена</div>;

  return (
    <div className="page">
      <div className="crumbs">Задачи / {cap(slug)}</div>
      <h1>{topic.groups[0].title}</h1>
      {topic.groups.map((g, gi) => (
        <section key={g.title} className="group">
          {gi > 0 && <h2>{g.title}</h2>}
          {g.comment.length > 0 && (
            <aside className="note">
              <strong className="note-label">Заметка</strong>
              <div>
                {g.comment.map((c, i) => (
                  <p key={i}><Html html={c} /></p>
                ))}
              </div>
            </aside>
          )}
          {g.tasks.map((task) => (
            <TaskCard key={task.id} task={task} highlight={task.id === target} />
          ))}
        </section>
      ))}
    </div>
  );
}