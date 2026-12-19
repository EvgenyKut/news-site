import Link from "next/link";
import { Article, formatDate, getCategory, readingTime } from "@/lib/articles";

export function ArticleCard({ article, featured = false }: { article: Article; featured?: boolean }) {
  const Title = featured ? "h2" : "h3";
  return (
    <article className={featured ? "card featured" : "card"}>
      <div className="meta">
        <span className="chip">{getCategory(article.category)!.name}</span>
        <time dateTime={article.date}>{formatDate(article.date)}</time>
      </div>
      <Title>
        <Link href={`/news/${article.id}`}>{article.title}</Link>
      </Title>
      <p>{article.description}</p>
      <span className="more">Читать · {readingTime(article.body)} мин →</span>
    </article>
  );
}
