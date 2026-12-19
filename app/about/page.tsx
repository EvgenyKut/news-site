import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "О проекте",
  description: `Кто делает «${site.name}» и по каким правилам мы пишем.`,
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <article className="article">
      <h1>О проекте</h1>
      <div className="prose">
        <p>«{site.name}» объясняет технологии простым языком: что это, почему это важно и что делать читателю.</p>
        <h2>Как мы пишем</h2>
        <ul>
          <li>Проверяем факты по первоисточникам и даём на них ссылки.</li>
          <li>Помечаем рекламные материалы.</li>
          <li>Исправляем ошибки и указываем дату обновления.</li>
        </ul>
        <h2>Контакты</h2>
        <p>Укажите здесь настоящие контакты редакции и название компании. Поисковики учитывают это при оценке доверия к сайту.</p>
      </div>
    </article>
  );
}
