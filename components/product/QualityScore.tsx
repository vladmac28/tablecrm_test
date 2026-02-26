import { Badge } from "@/components/ui/badge";

export default function QualityScore({ score }: { score: number }) {
  const clamped = Math.max(0, Math.min(100, score));
  const label = clamped >= 85 ? "Отлично" : clamped >= 65 ? "Норм" : "Нужно улучшить";
  return (
    <div className="flex items-center justify-between">
      <div className="text-sm text-muted-foreground">Качество карточки</div>
      <div className="flex items-center gap-2">
        <Badge variant={clamped >= 65 ? "default" : "outline"}>{label}</Badge>
        <div className="font-semibold tabular-nums">{clamped}/100</div>
      </div>
    </div>
  );
}
