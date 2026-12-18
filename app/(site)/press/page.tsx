import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { bio, site, statusItems } from "@/lib/site";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Для СМИ | Пресс-кит Виктора Амчиславского",
  description:
    "Биография, темы для комментариев и фотографии Виктора Амчиславского для редакций, организаторов и культурных проектов.",
  path: "/press"
});

const pressPhotos = [
  {
    src: "/images/viktor/viktor-amchislavsky-hero.webp",
    width: 1800,
    height: 1200,
    title: "Официальный портрет",
    caption: "Виктор Амчиславский. Горизонтальный портрет для редакционных материалов.",
    fileType: "WEBP · 1800 × 1200"
  },
  {
    src: "/images/viktor/viktor-waterfront-hero.png",
    width: 1536,
    height: 1024,
    title: "Портрет на набережной",
    caption: "Виктор Амчиславский в Петербурге. Подходит для широкого кадра и обложки.",
    fileType: "PNG · 1536 × 1024"
  },
  {
    src: "/images/viktor/viktor-scooter-colorized.jpg",
    width: 1800,
    height: 1200,
    title: "Архивный портрет",
    caption: "Архивный портрет Виктора Амчиславского для биографических материалов.",
    fileType: "JPG · 1800 × 1200"
  },
  {
    src: "/images/news/bukvoed-dyagilev-2026/bukvoed-01.jpg",
    width: 2048,
    height: 1536,
    title: "После лекции в «Буквоеде»",
    caption: "Виктор Амчиславский после лекции о Сергее Дягилеве и его еврейских сподвижниках.",
    fileType: "JPG · 2048 × 1536"
  }
] as const;

const expertise = [
  "Еврейская история Санкт-Петербурга и Большая Хоральная синагога",
  "Русско-еврейское культурное наследие и городская память",
  "История иудаизма, архивные исследования и культурные биографии",
  "Авторские экскурсии, лекции и образовательные проекты"
];

export default function PressPage() {
  return (
    <>
      <section className="page-hero press-hero">
        <p className="eyebrow">Для СМИ и организаторов</p>
        <h1>Пресс-кит Виктора Амчиславского</h1>
        <p>Проверенная биография, темы для комментариев и оригиналы фотографий в одном месте.</p>
        <div className="actions">
          <a className="button button-primary" href="/downloads/viktor-amchislavsky-press-kit.zip" download>
            Скачать пресс-кит ZIP
          </a>
          <Link className="button button-secondary" href="/contacts?tema=Запрос СМИ">
            Запросить комментарий
          </Link>
        </div>
      </section>

      <section className="section press-summary light-section">
        <div>
          <p className="eyebrow">Короткая биография</p>
          <h2>О Викторе</h2>
        </div>
        <div>
          <p>{bio}</p>
          <ul>
            {statusItems.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      </section>

      <section className="section press-expertise light-section" aria-labelledby="press-expertise-title">
        <p className="eyebrow">Темы</p>
        <h2 id="press-expertise-title">Экспертные комментарии и выступления</h2>
        <ul className="press-topic-grid">
          {expertise.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </section>

      <section className="section press-photos light-section" aria-labelledby="press-photos-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Фотографии</p>
            <h2 id="press-photos-title">Файлы для публикации</h2>
          </div>
          <p>Кредит: личный архив Виктора Амчиславского; фотограф не указан.</p>
        </div>
        <div className="press-photo-grid">
          {pressPhotos.map((photo) => (
            <figure className="press-photo-card" key={photo.src}>
              <div className="press-photo-image">
                <Image
                  src={photo.src}
                  alt={photo.caption}
                  fill
                  quality={78}
                  sizes="(max-width: 700px) calc(100vw - 2rem), (max-width: 1100px) calc(50vw - 2rem), 560px"
                />
              </div>
              <figcaption>
                <span>{photo.fileType}</span>
                <h3>{photo.title}</h3>
                <p>{photo.caption}</p>
                <a href={photo.src} download>Скачать оригинал</a>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="press-usage-note">
          <h2>Условия использования</h2>
          <p>
            Перед публикацией, кадрированием, обработкой или коммерческим использованием согласуйте условия через
            раздел «Контакты». В подписи укажите: «Личный архив Виктора Амчиславского; фотограф не указан».
          </p>
          <Link className="text-link" href="/contacts?tema=Согласование фотографии для публикации">
            Согласовать использование фотографии
          </Link>
        </div>
      </section>

      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Главная", path: "/" },
            { name: "Для СМИ", path: "/press" }
          ]),
          ...pressPhotos.map((photo) => ({
            "@context": "https://schema.org",
            "@type": "ImageObject",
            contentUrl: `${site.url}${photo.src}`,
            caption: photo.caption,
            creditText: "Личный архив Виктора Амчиславского; фотограф не указан",
            acquireLicensePage: `${site.url}/contacts?tema=Согласование%20фотографии%20для%20публикации`,
            creator: { "@type": "Person", name: "Виктор Амчиславский" }
          }))
        ]}
      />
    </>
  );
}
