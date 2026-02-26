# TableCRM — Product Create (test module)

## Что внутри
- Next.js (App Router, SSR)
- shadcn/ui (минимальный набор компонентов)
- React Hook Form + Zod
- Server-proxy для TableCRM (токен только на сервере)
- Mock "AI" endpoints: autofill / polish / seo / category
- Автосохранение черновика
- Предпросмотр карточки + score качества

## Запуск
```bash
npm i
cp .env.example .env.local
npm run dev
```

Открыть:
- http://localhost:3000/products/new

## Переменные окружения
- `TABLECRM_TOKEN` — токен TableCRM (не коммить в git)

## Как отправляется товар
Фронт шлёт в `/api/tablecrm/nomenclature` массив `[product]`, а route handler уже отправляет в TableCRM.

## Где менять поля
- форма: `components/product/ProductCreateForm.tsx`
- предпросмотр: `components/product/ProductPreview.tsx`
- SEO панель: `components/product/SeoPanel.tsx`
- TableCRM proxy: `app/api/tablecrm/nomenclature/route.ts`
