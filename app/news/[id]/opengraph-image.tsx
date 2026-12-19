import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";
import { getArticle, getArticles } from "@/lib/articles";
import { site } from "@/lib/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Обложка статьи";
export const generateStaticParams = () => getArticles().map((a) => ({ id: String(a.id) }));

const font = (subset: string) =>
  fs.readFileSync(path.join(process.cwd(), `node_modules/@fontsource/golos-text/files/golos-text-${subset}-800-normal.woff`));

export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  const a = getArticle((await params).id);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "#f3f6fd", color: "#020617", fontFamily: "cyr" }}>
        <div style={{ display: "flex", color: "#2563eb", fontSize: 36 }}>{site.name}</div>
        <div style={{ display: "flex", fontSize: 68, lineHeight: 1.15 }}>{a?.title ?? site.title}</div>
        <div style={{ display: "flex", width: 160, height: 12, borderRadius: 6, background: "#2563eb" }} />
      </div>
    ),
    { ...size, fonts: [{ name: "cyr", data: font("cyrillic"), weight: 800 }, { name: "lat", data: font("latin"), weight: 800 }] },
  );
}
