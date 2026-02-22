# AstraDent Landing

Одностраничный лендинг стоматологической клиники (Next.js App Router + Tailwind + TypeScript + Framer Motion).

## Запуск

```bash
npm i
npm run dev
```

Откройте: http://localhost:3000

## Сборка

```bash
npm run build
npm run start
```

## Картинки

- Большинство фото — Unsplash (через `next/image`).
- Фото «До/После» лежат локально в `public/images/before-after/`.

## Если при установке была ошибка ERESOLVE (Windows)

1) Удалите папку `node_modules` (если есть) и файл `package-lock.json`
2) Установите зависимости заново:

```bash
npm i
```
