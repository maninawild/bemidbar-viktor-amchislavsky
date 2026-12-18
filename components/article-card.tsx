import Image from "next/image";
import Link from "next/link";
import { Article } from "@/lib/articles";
import { OrnamentIcon } from "@/components/ornament-icon";

export function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="article-card">
      {article.coverImage && (
        <Link className="article-card-image" href={`/articles/${article.slug}`} tabIndex={-1} aria-hidden="true">
          <Image
            src={article.coverImage}
            alt=""
            fill
            quality={78}
            sizes="(max-width: 620px) calc(100vw - 2rem), (max-width: 1100px) calc(50vw - 2rem), 360px"
          />
        </Link>
      )}
      <OrnamentIcon name="article" />
      <p className="meta">
        {article.kind} · {" "}
        {new Intl.DateTimeFormat("ru-RU", {
          day: "numeric",
          month: "long",
          year: "numeric"
        }).format(new Date(article.date))}
      </p>
      <h3>
        <Link href={`/articles/${article.slug}`}>{article.title}</Link>
      </h3>
      <p>{article.excerpt}</p>
      {article.tags.length > 0 && (
        <div className="tags">
          {article.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      )}
    </article>
  );
}
