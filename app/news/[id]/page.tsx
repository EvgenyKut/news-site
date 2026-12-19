import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleCard } from "@/components/ArticleCard";
import { JsonLd } from "@/components/JsonLd";
import { formatDate, getArticle, getArticles, getCategory, readingTime, toHtml } from "@/lib/articles";
import { site } from "@/lib/site";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => getArticles().map((a) => ({ id: String(a.id) }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = getArticle((await params).id);
  if (!a) return {};
  return {
    title: a.title,
    description: a.description,
    authors: [{ name: a.author }],
    alternates: { canonical: `/news/${a.id}` },
    openGraph: {
      type: "article",
      siteName: site.name,
      locale: "ru_RU",
      url: `/news/${a.id}`,
      title: a.title,
      description: a.description,
      publishedTime: a.date,
      modifiedTime: a.updated ?? a.date,
    },
  };
}

export default async function ArticlePage({ params }: Props) {
  const a = getArticle((await params).id);
  if (!a) notFound();
  const category = getCategory(a.category)!;
  const url = `${site.url}/news/${a.id}`;
  const others = getArticles().filter((x) => x.id !== a.id);
  const related = [...others.filter((x) => x.category === a.category), ...others.filter((x) => x.category !== a.category)].slice(0, 3);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "NewsArticle",
          headline: a.title,
          description: a.description,
          datePublished: a.date,
          dateModified: a.updated ?? a.date,
          author: { "@type": "Organization", name: a.author },
          publisher: { "@type": "Organization", name: site.name, url: site.url },
          image: [`${url}/opengraph-image`],
          mainEntityOfPage: url,
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Главная", item: site.url },
            { "@type": "ListItem", position: 2, name: category.name, item: `${site.url}/category/${category.slug}` },
            { "@type": "ListItem", position: 3, name: a.title, item: url },
          ],
        }}
      />
      <article className="article">
        <nav className="crumbs" aria-label="Хлебные крошки">
          <Link href="/">Главная</Link> / <Link href={`/category/${category.slug}`}>{category.name}</Link>
        </nav>
        <h1>{a.title}</h1>
        <p className="lead">{a.description}</p>
        <div className="meta byline">
          <span>{a.author}</span>
          <time dateTime={a.date}>{formatDate(a.date)}</time>
          <span>{readingTime(a.body)} мин чтения</span>
        </div>
        {/* Markdown пишет только редакция. Если дадите писать посторонним, добавьте санитайзер HTML */}
        <div className="prose" dangerouslySetInnerHTML={{ __html: toHtml(a.body) }} />
      </article>
      <section className="wrap related">
        <h2>Читайте также</h2>
        <div className="grid three">
          {related.map((r) => (
            <ArticleCard key={r.id} article={r} />
          ))}
        </div>
      </section>
    </>
  );
}
