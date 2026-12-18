import type { Metadata } from "next";
import Link from "next/link";
import { ArticleCard } from "@/components/article-card";
import { JsonLd } from "@/components/json-ld";
import { getArticles } from "@/lib/articles";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Публикации Виктора Амчиславского | Новости, история и Петербург",
  description:
    "Статьи и новости Виктора Амчиславского о русско-еврейской истории, еврейском Петербурге, лекциях, культурной памяти и наследии Санкт-Петербурга.",
  path: "/articles"
});

type ArticlesPageProps = {
  searchParams?: {
    kind?: string;
    tag?: string;
    page?: string;
  };
};

const PAGE_SIZE = 4;
const kindFilters = [
  { label: "Все", value: "" },
  { label: "Новости", value: "Новость" },
  { label: "Статьи", value: "Статья" }
] as const;

function articlesHref({ kind, tag, page }: { kind?: string; tag?: string; page?: number }) {
  const params = new URLSearchParams();
  if (kind) params.set("kind", kind);
  if (tag) params.set("tag", tag);
  if (page && page > 1) params.set("page", String(page));
  const query = params.toString();
  return query ? `/articles?${query}` : "/articles";
}

export default function ArticlesPage({ searchParams }: ArticlesPageProps) {
  const articles = getArticles();
  const selectedKind = searchParams?.kind === "Новость" || searchParams?.kind === "Статья"
    ? searchParams.kind
    : "";
  const allTags = Array.from(new Set(articles.flatMap((article) => article.tags))).sort((a, b) =>
    a.localeCompare(b, "ru")
  );
  const selectedTag = allTags.includes(searchParams?.tag ?? "") ? searchParams?.tag ?? "" : "";
  const filteredArticles = articles.filter(
    (article) => (!selectedKind || article.kind === selectedKind) && (!selectedTag || article.tags.includes(selectedTag))
  );
  const totalPages = Math.max(1, Math.ceil(filteredArticles.length / PAGE_SIZE));
  const requestedPage = Number.parseInt(searchParams?.page ?? "1", 10);
  const currentPage = Number.isFinite(requestedPage) ? Math.min(Math.max(requestedPage, 1), totalPages) : 1;
  const visibleArticles = filteredArticles.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  return (
    <>
      <section className="page-hero">
        <p className="eyebrow">Публикации</p>
        <h1>Новости, тексты и заметки Виктора Амчиславского</h1>
        <p>
          Авторские статьи, новости лекций и короткие записи о городе,
          памяти и русско-еврейском наследии.
        </p>
      </section>
      <section className="section articles-section">
        <div className="articles-toolbar">
          <nav className="archive-toolbar" aria-label="Тип публикации">
            {kindFilters.map((filter) => (
              <Link
                className={selectedKind === filter.value ? "filter-chip active" : "filter-chip"}
                href={articlesHref({ kind: filter.value, tag: selectedTag })}
                key={filter.label}
              >
                {filter.label}
              </Link>
            ))}
          </nav>
          <form className="tag-filter" method="get">
            {selectedKind && <input type="hidden" name="kind" value={selectedKind} />}
            <label htmlFor="article-tag">Тема</label>
            <select id="article-tag" name="tag" defaultValue={selectedTag}>
              <option value="">Все темы</option>
              {allTags.map((tag) => <option value={tag} key={tag}>{tag}</option>)}
            </select>
            <button type="submit">Показать</button>
          </form>
        </div>

        {visibleArticles.length > 0 ? (
          <div className="article-grid">
            {visibleArticles.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        ) : (
          <div className="empty-state" role="status">
            <h2>Публикаций по этому фильтру пока нет</h2>
            <Link className="text-link" href="/articles">Показать все публикации</Link>
          </div>
        )}

        {filteredArticles.length > 0 && (
          <nav className="pagination" aria-label="Страницы публикаций">
            {currentPage > 1 ? (
              <Link href={articlesHref({ kind: selectedKind, tag: selectedTag, page: currentPage - 1 })}>← Назад</Link>
            ) : <span aria-disabled="true">← Назад</span>}
            <span>Страница {currentPage} из {totalPages}</span>
            {currentPage < totalPages ? (
              <Link href={articlesHref({ kind: selectedKind, tag: selectedTag, page: currentPage + 1 })}>Дальше →</Link>
            ) : <span aria-disabled="true">Дальше →</span>}
          </nav>
        )}
      </section>
      <JsonLd data={breadcrumbJsonLd([{ name: "Главная", path: "/" }, { name: "Публикации", path: "/articles" }])} />
    </>
  );
}
