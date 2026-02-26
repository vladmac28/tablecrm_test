import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import type { ProductFormValues } from "@/lib/validators.product";

export default function SeoPanel({
  v,
  onChange,
  onGenerate,
  busy
}: {
  v: ProductFormValues;
  onChange: (patch: Partial<ProductFormValues>) => void;
  onGenerate: () => void;
  busy: boolean;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>SEO</CardTitle>
        <CardDescription>Можно заполнить вручную или сгенерировать (mock)</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-2">
          <Label>SEO title</Label>
          <Input
            value={v.seo_title || ""}
            onChange={(e) => onChange({ seo_title: e.target.value })}
            placeholder="До 70 символов"
          />
        </div>
        <div className="grid gap-2">
          <Label>SEO description</Label>
          <Textarea
            value={v.seo_description || ""}
            onChange={(e) => onChange({ seo_description: e.target.value })}
            placeholder="До 160 символов"
          />
        </div>
        <div className="grid gap-2">
          <Label>SEO keywords (через запятую)</Label>
          <Input
            value={(v.seo_keywords || []).join(", ")}
            onChange={(e) =>
              onChange({
                seo_keywords: e.target.value
                  .split(",")
                  .map((s) => s.trim())
                  .filter(Boolean)
              })
            }
            placeholder="купить, цена, доставка"
          />
        </div>
        <Button type="button" variant="secondary" onClick={onGenerate} disabled={busy}>
          {busy ? "Генерация..." : "Сгенерировать SEO"}
        </Button>
      </CardContent>
    </Card>
  );
}
