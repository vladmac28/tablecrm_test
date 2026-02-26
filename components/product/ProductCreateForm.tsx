"use client";

import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";

import { productSchema, type ProductFormValues } from "@/lib/validators.product";

import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

import ProductPreview from "@/components/product/ProductPreview";
import SeoPanel from "@/components/product/SeoPanel";
import QualityScore from "@/components/product/QualityScore";

const DRAFT_KEY = "tablecrm_product_draft_v1";

function calcScore(v: ProductFormValues) {
  let s = 0;
  if (v.name?.length >= 3) s += 15;
  if (v.code?.length >= 2) s += 10;
  if (Number(v.marketplace_price || 0) > 0) s += 10;
  if (v.description_short?.length >= 30) s += 15;
  if (v.description_long?.length >= 80) s += 20;
  if ((v.seo_title || "").length >= 20) s += 10;
  if ((v.seo_description || "").length >= 60) s += 10;
  if ((v.seo_keywords || []).length >= 5) s += 10;
  return Math.min(100, s);
}

async function postJSON<T>(url: string, payload: any): Promise<T> {
  const r = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  const data = await r.json();
  if (!r.ok) throw new Error(data?.error || `HTTP ${r.status}`);
  return data;
}

export default function ProductCreateForm() {
  const [busy, setBusy] = useState(false);
  const [seoBusy, setSeoBusy] = useState(false);

  const form = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: "",
      type: "product",
      description_short: "",
      description_long: "",
      code: "",
      unit: 116,
      category: 2477,
      cashback_type: "lcard_cashback",
      seo_title: "",
      seo_description: "",
      seo_keywords: [],
      global_category_id: 127,
      marketplace_price: 500,
      chatting_percent: 4,
      address: "",
      latitude: 0,
      longitude: 0
    }
  });

  const v = form.watch();
  const score = useMemo(() => calcScore(v), [v]);

  // load draft
  useEffect(() => {
    try {
      const raw = localStorage.getItem(DRAFT_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        form.reset({ ...form.getValues(), ...parsed });
        toast.message("Черновик восстановлен");
      }
    } catch {}
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // autosave draft
  useEffect(() => {
    const t = setTimeout(() => {
      try {
        localStorage.setItem(DRAFT_KEY, JSON.stringify(v));
      } catch {}
    }, 400);
    return () => clearTimeout(t);
  }, [v]);

  const patch = (p: Partial<ProductFormValues>) => {
    for (const [k, val] of Object.entries(p)) {
      // @ts-expect-error dynamic
      form.setValue(k, val, { shouldDirty: true, shouldTouch: true, shouldValidate: false });
    }
  };

  const onAutofill = async () => {
    setBusy(true);
    try {
      const data = await postJSON<Partial<ProductFormValues>>("/api/ai/autofill", { name: v.name });
      patch(data);
      toast.success("Поля заполнены из названия");
    } catch (e: any) {
      toast.error(e.message || "Ошибка autofill");
    } finally {
      setBusy(false);
    }
  };

  const onPolish = async () => {
    setBusy(true);
    try {
      const data = await postJSON<{ description_long: string }>("/api/ai/polish", { description_long: v.description_long });
      patch({ description_long: data.description_long });
      toast.success("Описание улучшено");
    } catch (e: any) {
      toast.error(e.message || "Ошибка polish");
    } finally {
      setBusy(false);
    }
  };

  const onPickCategory = async () => {
    setBusy(true);
    try {
      const data = await postJSON<{ category: number; global_category_id: number; reason: string }>("/api/ai/category", { name: v.name });
      patch({ category: data.category, global_category_id: data.global_category_id });
      toast.success(`Категория назначена: ${data.category}`);
    } catch (e: any) {
      toast.error(e.message || "Ошибка category");
    } finally {
      setBusy(false);
    }
  };

  const onGenerateSeo = async () => {
    setSeoBusy(true);
    try {
      const data = await postJSON<{ seo_title: string; seo_description: string; seo_keywords: string[] }>("/api/ai/seo", {
        name: v.name,
        description_short: v.description_short
      });
      patch(data);
      toast.success("SEO сгенерировано");
    } catch (e: any) {
      toast.error(e.message || "Ошибка SEO");
    } finally {
      setSeoBusy(false);
    }
  };

  const onClearDraft = () => {
    localStorage.removeItem(DRAFT_KEY);
    form.reset();
    toast.message("Черновик очищен");
  };

  const onSubmit = form.handleSubmit(async (values) => {
    setBusy(true);
    try {
      // TableCRM ожидает массив объектов
      const payload = [values];
      const res = await postJSON<any>("/api/tablecrm/nomenclature", payload);
      toast.success("Товар создан (ответ получен)");
      console.log("TableCRM response:", res);
    } catch (e: any) {
      toast.error(e.message || "Ошибка отправки");
    } finally {
      setBusy(false);
    }
  });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Данные товара</CardTitle>
            <CardDescription>Заполни базовые поля. Можно ускориться кнопками ниже.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <QualityScore score={score} />
            <Separator />

            <div className="grid gap-2">
              <Label>Название</Label>
              <Input {...form.register("name")} placeholder="Например: Кроссовки Nike Air" />
              {form.formState.errors.name && (
                <p className="text-sm text-destructive">{form.formState.errors.name.message}</p>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label>Артикул (code)</Label>
                <Input {...form.register("code")} placeholder="SKU-123" />
              </div>
              <div className="grid gap-2">
                <Label>Цена</Label>
                <Input type="number" {...form.register("marketplace_price")} />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label>Unit</Label>
                <Input type="number" {...form.register("unit")} />
              </div>
              <div className="grid gap-2">
                <Label>Category</Label>
                <Input type="number" {...form.register("category")} />
              </div>
            </div>

            <div className="grid gap-2">
              <Label>Краткое описание</Label>
              <Textarea {...form.register("description_short")} placeholder="2–3 предложения" />
            </div>

            <div className="grid gap-2">
              <Label>Длинное описание</Label>
              <Textarea {...form.register("description_long")} placeholder="Подробно, можно списком" className="min-h-[140px]" />
            </div>

            <div className="grid gap-2">
              <Label>Адрес (опционально)</Label>
              <Input {...form.register("address")} placeholder="Казань, ул. ..." />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label>Latitude</Label>
                <Input type="number" step="any" {...form.register("latitude")} />
              </div>
              <div className="grid gap-2">
                <Label>Longitude</Label>
                <Input type="number" step="any" {...form.register("longitude")} />
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex flex-wrap gap-2">
            <Button type="button" variant="secondary" onClick={onAutofill} disabled={busy || !v.name}>
              Заполнить из названия
            </Button>
            <Button type="button" variant="secondary" onClick={onPickCategory} disabled={busy || !v.name}>
              Подобрать категорию
            </Button>
            <Button type="button" variant="secondary" onClick={onPolish} disabled={busy || !v.description_long}>
              Причесать текст
            </Button>
            <Button type="button" variant="outline" onClick={onClearDraft}>
              Очистить черновик
            </Button>
          </CardFooter>
        </Card>

        <SeoPanel v={v} onChange={patch} onGenerate={onGenerateSeo} busy={seoBusy} />

        <Card>
          <CardHeader>
            <CardTitle>Отправка</CardTitle>
            <CardDescription>Отправляет данные на /api/tablecrm/nomenclature (server proxy)</CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={onSubmit} disabled={busy} className="w-full">
              {busy ? "Отправка..." : "Создать товар"}
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-6">
        <ProductPreview v={v} />

        <Card>
          <CardHeader>
            <CardTitle>Подсказки</CardTitle>
            <CardDescription>Что обычно повышает конверсию карточки</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-muted-foreground">
            <div>• Короткое описание: 2–3 предложения + 1–2 преимущества.</div>
            <div>• Длинное: структура (абзац + список) и конкретика (материалы, комплектация).</div>
            <div>• SEO: title 40–70 символов, description 90–160, ключи без спама.</div>
            <div>• Артикул: единый формат, чтобы удобно искать в складе и поддержке.</div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
