import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";
import { categories } from "./site";

export type Article = {
  id: number;
  title: string;
  description: string;
  category: string;
  date: string;
  updated?: string;
  author: string;
  body: string;
};

const dir = path.join(process.cwd(), "content/articles");

/** Имя файла = ID статьи: content/articles/7.md → /news/7 */
export function getArticles(): Article[] {
  return fs
    .readdirSync(dir)
    .filter((f) => /^\d+\.md$/.test(f))
    .map((file) => {
      const { data, content } = matter(fs.readFileSync(path.join(dir, file), "utf8"));
      for (const key of ["title", "description", "category", "date", "author"])
        if (!data[key]) throw new Error(`${file}: не заполнено поле "${key}"`);
      if (!categories.some((c) => c.slug === data.category))
        throw new Error(`${file}: нет рубрики "${data.category}" в lib/site.ts`);
      return { ...(data as Omit<Article, "id" | "body">), id: Number(file.slice(0, -3)), body: content };
    })
    .sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id);
}

export const getArticle = (id: string) => getArticles().find((a) => String(a.id) === id);
export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
export const toHtml = (md: string) => marked.parse(md, { async: false });
export const readingTime = (text: string) => Math.max(1, Math.round(text.split(/\s+/).length / 180));
export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("ru-RU", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(iso));
