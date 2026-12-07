import { useBasket, basketActions } from "../basket.js";

const Html = ({ html }) => <span dangerouslySetInnerHTML={{ __html: html }} />;

// controls: "toggle" (кнопка в подборку), "remove" (убрать), "none" (для детей)
export default function TaskCard({ task, controls = "toggle", big = false, highlight = false }) {
  const basket = useBasket();
  const inBasket = basket.includes(task.id);

  return (
    <div
      id={`task-${task.id}`}
      className={`card${big ? " big" : ""}${highlight ? " highlight" : ""}`}
    >
      <div className="card-head">
        <span className="card-id">{task.id}</span>
        {controls === "toggle" && (
          <button
            className={`btn${inBasket ? " on" : ""}`}
            onClick={() => basketActions.toggle(task.id)}
          >
            {inBasket ? "✓ В подборке" : "+ В подборку"}
          </button>
        )}
        {controls === "remove" && (
          <button className="btn danger" onClick={() => basketActions.remove(task.id)}>
            Убрать
          </button>
        )}
      </div>
      {task.statement.map((p, i) => (
        <p key={i}><Html html={p} /></p>
      ))}
    </div>
  );
}