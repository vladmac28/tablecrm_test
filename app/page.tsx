import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Page() {
  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <div className="max-w-xl w-full rounded-2xl border bg-card shadow-soft p-6 space-y-3">
        <h1 className="text-xl font-semibold">TableCRM — тестовый модуль</h1>
        <p className="text-sm text-muted-foreground">
          Экран создания карточки товара: формы, предпросмотр, генерация SEO/описаний (mock), отправка через server-proxy.
        </p>
        <Button asChild>
          <Link href="/products/new">Создать товар</Link>
        </Button>
      </div>
    </main>
  );
}
