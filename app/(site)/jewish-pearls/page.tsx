import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { OrnamentIcon } from "@/components/ornament-icon";
import { jewishPearls } from "@/lib/site";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Jewish Pearls | Бемидбар",
  description:
    "Jewish Pearls — отдельный проект Виктора Амчиславского о людях, местах и сюжетах еврейской памяти Петербурга.",
  path: "/jewish-pearls"
});

export default function JewishPearlsPage() {
  return (
    <>
      <section className="page-hero jewish-pearls-hero">
        <p className="eyebrow">{jewishPearls.status}</p>
        <h1>{jewishPearls.title}</h1>
        <p>{jewishPearls.description}</p>
        <Link className="button button-primary" href="/contacts?tema=Jewish%20Pearls">
          Связаться
        </Link>
      </section>

      <section className="section jewish-pearls-note light-section">
        <OrnamentIcon name="pearls" />
        <p>
          Проект будет собирать короткие сюжеты, адреса, имена и культурные
          связи, из которых складывается живая карта еврейской памяти города.
        </p>
      </section>

      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Главная", path: "/" },
          { name: "Jewish Pearls", path: "/jewish-pearls" }
        ])}
      />
    </>
  );
}
