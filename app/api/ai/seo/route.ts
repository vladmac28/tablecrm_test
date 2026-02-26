import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { name, description_short } = await req.json();
  const base = String(name || "").trim();
  const short = String(description_short || "").trim();

  const seo_title = base ? `${base} — купить онлайн` : "Товар — купить онлайн";
  const seo_description = (short || `Купить ${base}. Быстрая доставка, удобная оплата, гарантия.`).slice(0, 160);
  const seo_keywords = Array.from(
    new Set(
      base
        .toLowerCase()
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 6)
        .concat(["купить", "цена", "доставка"])
    )
  ).slice(0, 10);

  return NextResponse.json({ seo_title, seo_description, seo_keywords });
}
