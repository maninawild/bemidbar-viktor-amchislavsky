import type { Metadata } from "next";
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

export default function ArticlesPage() {
  const articles = getArticles();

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
      <section className="section">
        <div className="article-grid">
          {articles.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      </section>
      <JsonLd data={breadcrumbJsonLd([{ name: "Главная", path: "/" }, { name: "Публикации", path: "/articles" }])} />
    </>
  );
}
