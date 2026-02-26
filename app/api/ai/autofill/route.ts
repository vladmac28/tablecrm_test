import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { name } = await req.json();
  const n = String(name || "").trim();
  const code = n
    ? n
        .toUpperCase()
        .replace(/[^A-Z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "")
        .slice(0, 32)
    : "ITEM-001";

  const description_short = n ? `${n}. Ключевые преимущества: качество, удобство, надежность.` : "Описание товара";
  const description_long = n
    ? `${n}.\n\n• Для кого: подходит для повседневного использования\n• Особенности: удобная форма, хорошие материалы\n• Комплектация: как на фото/в описании\n\nЕсли нужно — добавлю характеристики и варианты.`
    : "Подробное описание";

  const marketplace_price = 500;

  return NextResponse.json({ code, description_short, description_long, marketplace_price });
}
