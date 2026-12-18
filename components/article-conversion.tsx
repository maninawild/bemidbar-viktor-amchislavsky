import Link from "next/link";

export function ArticleConversion() {
  return (
    <aside className="article-conversion" aria-labelledby="article-conversion-title">
      <div>
        <p className="eyebrow">Связаться с Виктором</p>
        <h2 id="article-conversion-title">Лекция, экскурсия или комментарий для СМИ</h2>
        <p>Уточните тему и формат — запрос сразу попадёт в контактную форму.</p>
      </div>
      <div className="article-conversion-actions">
        <Link className="button button-primary" href="/contacts?tema=Пригласить Виктора на лекцию">
          Пригласить на лекцию
        </Link>
        <Link className="button button-secondary" href="/contacts?tema=Комментарий для СМИ">
          Запросить комментарий
        </Link>
      </div>
    </aside>
  );
}
