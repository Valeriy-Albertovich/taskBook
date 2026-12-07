import { useSearchParams } from "react-router-dom";
import { findTask } from "../data.js";
import TaskCard from "../components/TaskCard.jsx";
import ThemeToggle from "../components/ThemeToggle.jsx";

export default function SetView() {
  const [params] = useSearchParams();
  const ids = (params.get("t") || "").split(",").filter(Boolean);

  return (
    <div className="main">
      <div className="page">
        <div className="set-top">
          <h1>Задачи</h1>
          <ThemeToggle />
        </div>
        {ids.length === 0 && <p className="muted">Здесь пока нет задач.</p>}
        {ids.map((id) => {
          const task = findTask(id);
          return task ? (
            <TaskCard key={id} task={task} controls="none" big />
          ) : (
            <p key={id} className="danger-text">Задача {id} не найдена</p>
          );
        })}
      </div>
    </div>
  );
}