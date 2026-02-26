import { NextResponse } from "next/server";

// mock: в реальном проекте — классификатор/LLM
export async function POST(req: Request) {
  const { name } = await req.json();
  const n = String(name || "").toLowerCase();

  // простая эвристика для демо
  let category = 2477;
  let global_category_id = 127;

  if (/(кофе|чай|еда|напит)/.test(n)) {
    category = 2401;
    global_category_id = 10;
  } else if (/(кроссов|кед|ботин|одежд|футболк|куртк)/.test(n)) {
    category = 2502;
    global_category_id = 20;
  } else if (/(телефон|ноутбук|планшет|наушник|мышь|клавиат)/.test(n)) {
    category = 2603;
    global_category_id = 30;
  }

  return NextResponse.json({ category, global_category_id, reason: "Эвристика по ключевым словам (mock)" });
}
