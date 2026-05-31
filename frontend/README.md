# Family_CF — Elite CrossFit (Frontend)

Сайт кроссфит-зала Family_CF на React + TypeScript + Vite.

## Запуск локально

**Требования:** Node.js

1. Установите зависимости:
   `npm install`
2. Скопируйте `.env.example` в `.env` и при необходимости укажите адрес backend в `VITE_API_URL`
   (по умолчанию `http://localhost:8000/api`)
3. Запустите dev-сервер:
   `npm run dev`

## Скрипты

- `npm run dev` — режим разработки
- `npm run build` — продакшн-сборка в `dist/`
- `npm run preview` — предпросмотр сборки
- `npm run lint` — проверка типов (`tsc --noEmit`)

Backend (Django REST API) находится в каталоге `../backend`.
