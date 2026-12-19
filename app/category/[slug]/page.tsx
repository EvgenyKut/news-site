import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Listing } from "@/components/Listing";
import { getCategory } from "@/lib/articles";
import { categories } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => categories.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = getCategory((await params).slug);
  return c ? { title: c.name, description: c.description, alternates: { canonical: `/category/${c.slug}` } } : {};
}

export default async function CategoryPage({ params }: Props) {
  const c = getCategory((await params).slug);
  if (!c) notFound();
  return (
    <>
      <section className="hero small">
        <div className="wrap">
          <p className="eyebrow">Рубрика</p>
          <h1>{c.name}</h1>
          <p className="lead">{c.description}</p>
        </div>
      </section>
      <Listing active={c.slug} />
    </>
  );
}
