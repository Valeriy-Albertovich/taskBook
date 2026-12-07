import { useState } from "react";
import { useBasket, basketActions } from "../basket.js";
import { findTask } from "../data.js";
import TaskCard from "../components/TaskCard.jsx";

export default function Current() {
  const basket = useBasket();
  const [copied, setCopied] = useState(false);

  const link = `${location.origin}${location.pathname}#/set?t=${basket.join(",")}`;

  const copy = async () => {
    await navigator.clipboard.writeText(link);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="page">
      <h1>Подборка ({basket.length})</h1>

      {basket.length === 0 ? (
        <p className="muted">
          Пока пусто. Открой любую тему и нажимай «+ В подборку» у нужных задач.
        </p>
      ) : (
        <>
          <div className="toolbar">
            <button className="btn primary" onClick={copy}>
              {copied ? "Скопировано ✓" : "Скопировать ссылку для детей"}
            </button>
            <a className="btn" href={link} target="_blank" rel="noreferrer">
              Открыть как у детей
            </a>
            <button className="btn danger push" onClick={basketActions.clear}>
              Очистить
            </button>
          </div>
          {basket.map((id) => {
            const task = findTask(id);
            return task && <TaskCard key={id} task={task} controls="remove" />;
          })}
        </>
      )}
    </div>
  );
}