import ProductCreateForm from "@/components/product/ProductCreateForm";

export default function NewProductPage() {
  return (
    <main className="min-h-screen p-6">
      <div className="mx-auto max-w-6xl space-y-4">
        <div>
          <h1 className="text-2xl font-semibold">Создание карточки товара</h1>
          <p className="text-sm text-muted-foreground">
            Заполни поля вручную или используй быстрые подсказки. Отправка в TableCRM выполняется через серверный прокси.
          </p>
        </div>
        <ProductCreateForm />
      </div>
    </main>
  );
}
