import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { getArticleBySlug, getArticles, markdownToHtml } from "@/lib/articles";
import { site } from "@/lib/site";
import { breadcrumbJsonLd, ogImage, seoKeywords } from "@/lib/seo";

type Props = {
  params: { slug: string };
};

export function generateStaticParams() {
  return getArticles().map((article) => ({ slug: article.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const article = getArticleBySlug(params.slug);

  if (!article || !article.published) {
    return {};
  }

  return {
    title: {
      absolute: `${article.title} | Виктор Амчиславский`
    },
    description: article.excerpt,
    keywords: [...seoKeywords, ...article.tags],
    alternates: {
      canonical: `/articles/${article.slug}`
    },
    openGraph: {
      title: article.title,
      description: article.excerpt,
      url: `${site.url}/articles/${article.slug}`,
      type: "article",
      publishedTime: article.date,
      authors: ["Виктор Амчиславский"],
      images: article.coverImage
        ? [
            {
              url: article.coverImage,
              width: 1800,
              height: 1200,
              alt: article.title
            }
          ]
        : [ogImage]
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.excerpt,
      images: [article.coverImage ?? ogImage.url]
    }
  };
}

export default async function ArticlePage({ params }: Props) {
  const article = getArticleBySlug(params.slug);

  if (!article || !article.published) {
    notFound();
  }

  const content = await markdownToHtml(article.body);
  const [leadImage, ...galleryImages] = article.media;

  return (
    <article className="article-page">
      <p className="eyebrow">{article.kind}</p>
      <h1>{article.title}</h1>
      <p className="article-date">
        {new Intl.DateTimeFormat("ru-RU", {
          day: "numeric",
          month: "long",
          year: "numeric"
        }).format(new Date(article.date))}
      </p>
      <p className="article-excerpt">{article.excerpt}</p>
      {leadImage && (
        <figure className="article-lead-media">
          <Image
            src={leadImage.src}
            alt={leadImage.alt}
            width={leadImage.width}
            height={leadImage.height}
            priority
            sizes="(max-width: 900px) 100vw, 820px"
          />
          <figcaption>
            {leadImage.caption} <span>{leadImage.credit}</span>
          </figcaption>
        </figure>
      )}
      <div className="prose" dangerouslySetInnerHTML={{ __html: content }} />
      {galleryImages.length > 0 && (
        <section className="article-media-section" aria-labelledby="article-media-title">
          <div className="article-media-heading">
            <h2 id="article-media-title">Фотографии</h2>
            <a href="/gallery">Открыть медиагалерею</a>
          </div>
          <div className="article-media-grid">
            {galleryImages.map((media) => (
              <figure key={media.src}>
                <Image
                  src={media.src}
                  alt={media.alt}
                  width={media.width}
                  height={media.height}
                  sizes="(max-width: 700px) 100vw, 50vw"
                />
                <figcaption>
                  {media.caption} <span>{media.credit}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Главная", path: "/" },
            { name: "Публикации", path: "/articles" },
            { name: article.title, path: `/articles/${article.slug}` }
          ]),
          {
            "@context": "https://schema.org",
            "@type": article.kind === "Новость" ? "NewsArticle" : "Article",
            headline: article.title,
            description: article.excerpt,
            datePublished: article.date,
            dateModified: article.date,
            inLanguage: "ru",
            url: `${site.url}/articles/${article.slug}`,
            image:
              article.media.length > 0
                ? article.media.map((media) => `${site.url}${media.src}`)
                : article.coverImage
                  ? `${site.url}${article.coverImage}`
                  : `${site.url}${ogImage.url}`,
            author: {
              "@type": "Person",
              name: "Виктор Амчиславский",
              url: site.url
            },
            publisher: {
              "@type": "Organization",
              name: "Бемидбар",
              url: site.url
            },
            keywords: article.tags.join(", ")
          }
        ]}
      />
    </article>
  );
}
