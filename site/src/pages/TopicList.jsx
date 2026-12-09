import { Link } from "react-router-dom";
import { useBasket } from "../basket.js";
import { SECTIONS, pagesOf, pageUrl } from "../content.js";
import { mainTopics } from "../data.js";
import { loadLast } from "../lastVisited.js";

export default function TopicList() {
  const basket = useBasket();
  const last = loadLast();

  return (
    <div className="page">
      <h1>по полочкам</h1>
      <p className="lead">
        Учебник по C++ и Arduino. Читай теорию, разбирайся, пробуй и пиши сам: готовых решений здесь нет. Сори, но что поделать. Работай давай. 
      </p>

      <div className="tiles">
        {last && (
          <Link to={last.to} className="tile accent">
            <small>Продолжить</small>
            <strong>{last.title}</strong>
          </Link>
        )}
        {SECTIONS.map((s) => {
          const list = pagesOf(s.id);
          return (
            list.length > 0 && (
              <Link key={s.id} to={pageUrl(list[0])} className="tile">
                <small>{list.length} тем</small>
                <strong>{s.title}</strong>
              </Link>
            )
          );
        })}
        {mainTopics[0] && (
          <Link to={`/topic/${mainTopics[0].slug}`} className="tile">
            <small>{mainTopics.length} основных тем</small>
            <strong>Задачи</strong>
          </Link>
        )}
        <Link to="/current" className="tile">
          <small>Подборка</small>
          <strong>Задач: {basket.length}</strong>
        </Link>
      </div>
    </div>
  );
}