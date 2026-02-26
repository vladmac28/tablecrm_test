import { NextResponse } from "next/server";

function polish(text: string) {
  const t = (text || "").replace(/\s+/g, " ").trim();
  if (!t) return "";
  // простая "прическа": добавим структуру
  const sentences = t.split(/(?<=[.!?])\s+/).filter(Boolean);
  if (sentences.length <= 2) return t;
  const head = sentences.slice(0, 2).join(" ");
  const rest = sentences.slice(2);
  const bullets = rest.slice(0, 6).map((s) => `• ${s.replace(/^[•\-\*]\s*/, "").trim()}`);
  return [head, "", ...bullets].join("\n");
}

export async function POST(req: Request) {
  const { description_long } = await req.json();
  return NextResponse.json({ description_long: polish(String(description_long || "")) });
}
