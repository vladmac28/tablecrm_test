import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import type { ProductFormValues } from "@/lib/validators.product";

export default function ProductPreview({ v }: { v: ProductFormValues }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between gap-3">
          <span className="truncate">{v.name || "(без названия)"}</span>
          <Badge>{v.type}</Badge>
        </CardTitle>
        <CardDescription>Предпросмотр того, как это увидит покупатель</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-baseline justify-between">
          <div className="text-sm text-muted-foreground">Цена</div>
          <div className="text-xl font-semibold tabular-nums">{Number(v.marketplace_price || 0)} ₽</div>
        </div>
        <Separator />
        <div className="space-y-2">
          <div className="text-sm font-medium">Краткое описание</div>
          <p className="text-sm text-muted-foreground whitespace-pre-wrap">{v.description_short || "—"}</p>
        </div>
        <div className="space-y-2">
          <div className="text-sm font-medium">Подробно</div>
          <p className="text-sm text-muted-foreground whitespace-pre-wrap">{v.description_long || "—"}</p>
        </div>
        <Separator />
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div>
            <div className="text-muted-foreground">Артикул</div>
            <div className="font-medium break-all">{v.code || "—"}</div>
          </div>
          <div>
            <div className="text-muted-foreground">Категория</div>
            <div className="font-medium">{v.category || "—"}</div>
          </div>
          <div>
            <div className="text-muted-foreground">Unit</div>
            <div className="font-medium">{v.unit || "—"}</div>
          </div>
          <div>
            <div className="text-muted-foreground">Cashback</div>
            <div className="font-medium">{v.cashback_type}</div>
          </div>
        </div>
        {(v.seo_title || v.seo_description || (v.seo_keywords?.length ?? 0) > 0) && (
          <>
            <Separator />
            <div className="space-y-2">
              <div className="text-sm font-medium">SEO</div>
              <div className="text-xs text-muted-foreground">Title</div>
              <div className="text-sm">{v.seo_title || "—"}</div>
              <div className="text-xs text-muted-foreground mt-2">Description</div>
              <div className="text-sm">{v.seo_description || "—"}</div>
              <div className="text-xs text-muted-foreground mt-2">Keywords</div>
              <div className="flex flex-wrap gap-2">
                {(v.seo_keywords || []).map((k) => (
                  <Badge key={k} variant="outline">{k}</Badge>
                ))}
              </div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
