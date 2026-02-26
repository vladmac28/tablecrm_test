import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json();

  const token = process.env.TABLECRM_TOKEN;
  if (!token) {
    return NextResponse.json({ error: "Missing TABLECRM_TOKEN" }, { status: 500 });
  }

  const url = `https://app.tablecrm.com/api/v1/nomenclature/?token=${token}`;

  const r = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });

  const text = await r.text();
  let data: any = null;
  try {
    data = JSON.parse(text);
  } catch {
    data = text;
  }

  return NextResponse.json(data, { status: r.status });
}
