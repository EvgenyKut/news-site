import type { Metadata } from "next";
import Link from "next/link";
import "@fontsource-variable/golos-text";
import "./globals.css";
import { categories, site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { siteName: site.name, locale: "ru_RU", type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>
        <a className="skip" href="#main">К содержимому</a>
        <header className="header">
          <div className="wrap">
            <Link href="/" className="logo">
              <i aria-hidden>С</i>
              <span>
                <b>{site.name}</b>
                <small>{site.tagline}</small>
              </span>
            </Link>
            <nav aria-label="Меню">
              {categories.map((c) => (
                <Link key={c.slug} href={`/category/${c.slug}`}>{c.name}</Link>
              ))}
              <Link href="/about">О проекте</Link>
            </nav>
            <a className="btn" href="/rss.xml">Подписаться</a>
          </div>
        </header>
        <main id="main">{children}</main>
        <footer className="footer">
          <div className="wrap">
            <span>© {new Date().getFullYear()} {site.name}</span>
            <span>
              <Link href="/about">О проекте</Link>
              <a href="/rss.xml">RSS</a>
              <a href="/sitemap.xml">Карта сайта</a>
            </span>
          </div>
        </footer>
      </body>
    </html>
  );
}
