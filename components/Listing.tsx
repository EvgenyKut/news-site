import Link from "next/link";
import { getArticles } from "@/lib/articles";
import { categories } from "@/lib/site";
import { ArticleCard } from "./ArticleCard";

/** Фильтр по рубрикам сделан обычными ссылками, чтобы каждая рубрика индексировалась */
export function Listing({ active, withFeatured = false }: { active?: string; withFeatured?: boolean }) {
  const all = getArticles();
  const list = active ? all.filter((a) => a.category === active) : all;
  const [first, ...rest] = list;
  const grid = withFeatured ? rest : list;
  const tabs = [
    { href: "/", slug: undefined, name: "Все", count: all.length },
    ...categories.map((c) => ({
      href: `/category/${c.slug}`,
      slug: c.slug as string | undefined,
      name: c.name,
      count: all.filter((a) => a.category === c.slug).length,
    })),
  ];
  return (
    <section className="wrap listing">
      <nav className="tabs" aria-label="Рубрики">
        {tabs.map((t) => (
          <Link key={t.href} href={t.href} aria-current={t.slug === active ? "page" : undefined}>
            {t.name} <span>{t.count}</span>
          </Link>
        ))}
      </nav>
      {withFeatured && first && <ArticleCard article={first} featured />}
      <div className="grid">
        {grid.map((a) => (
          <ArticleCard key={a.id} article={a} />
        ))}
      </div>
      {!list.length && <p>В этой рубрике пока нет статей.</p>}
    </section>
  );
}
