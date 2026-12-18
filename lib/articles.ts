import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";

const articlesDirectory = path.join(process.cwd(), "content/articles");

export type Article = {
  title: string;
  slug: string;
  date: string;
  kind: "Статья" | "Новость";
  excerpt: string;
  coverImage?: string;
  media: ArticleMedia[];
  tags: string[];
  published: boolean;
  body: string;
};

export type ArticleMedia = {
  src: string;
  alt: string;
  caption: string;
  credit: string;
  width: number;
  height: number;
};

export async function markdownToHtml(markdown: string) {
  const result = await remark().use(html).process(markdown);
  return result.toString();
}

export function getArticles(includeDrafts = false): Article[] {
  if (!fs.existsSync(articlesDirectory)) {
    return [];
  }

  return fs
    .readdirSync(articlesDirectory)
    .filter((fileName) => fileName.endsWith(".md"))
    .map((fileName) => {
      const fullPath = path.join(articlesDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, "utf8");
      const { data, content } = matter(fileContents);

      return {
        title: data.title,
        slug: data.slug ?? fileName.replace(/\.md$/, ""),
        date: data.date,
        kind: data.kind === "Новость" ? "Новость" : "Статья",
        excerpt: data.excerpt,
        coverImage: data.coverImage,
        media: data.media ?? [],
        tags: data.tags ?? [],
        published: data.published ?? false,
        body: content
      } satisfies Article;
    })
    .filter((article) => includeDrafts || article.published)
    .sort((a, b) => Number(new Date(b.date)) - Number(new Date(a.date)));
}

export function getArticleBySlug(slug: string) {
  return getArticles(true).find((article) => article.slug === slug);
}

export function getRelatedArticles(article: Article, limit = 3) {
  const articleTags = new Set(article.tags.map((tag) => tag.toLocaleLowerCase("ru")));

  return getArticles()
    .filter((candidate) => candidate.slug !== article.slug)
    .map((candidate) => ({
      article: candidate,
      score: candidate.tags.reduce(
        (total, tag) => total + (articleTags.has(tag.toLocaleLowerCase("ru")) ? 1 : 0),
        candidate.kind === article.kind ? 0.25 : 0
      )
    }))
    .sort((a, b) => b.score - a.score || Number(new Date(b.article.date)) - Number(new Date(a.article.date)))
    .slice(0, limit)
    .map(({ article: candidate }) => candidate);
}
