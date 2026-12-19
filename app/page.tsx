import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { Listing } from "@/components/Listing";
import { site } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/", types: { "application/rss+xml": "/rss.xml" } } };

export default function Home() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebSite", name: site.name, url: site.url, description: site.description }} />
      <section className="hero">
        <div className="wrap">
          <p className="eyebrow">Новости и разборы</p>
          <h1>Технологии без шума, <em>по делу.</em></h1>
          <p className="lead">{site.description}</p>
        </div>
      </section>
      <Listing withFeatured />
    </>
  );
}
