# Запрошення на день народження Ксенії

Святковий React-квіз із магічним інтерфейсом для інтерактивного запрошення на подорож у зоопарк.

## Стек
- React
- Vite
- Plain CSS

## Запуск
```bash
npm install
npm run dev
```

## Збірка
```bash
npm run build
npm run preview
```

## Структура
- `src/data/questions.js` — дані 10 питань
- `src/components/*` — екранні та UI-компоненти
- `src/styles/global.css` — базові стилі й змінні
- `src/styles/app.css` — стилі застосунку та анімації
- `api/telegram.js` — Vercel serverless endpoint для відправки результатів у Telegram

## Telegram інтеграція (Vercel)
Після завершення квізу фронтенд відправляє payload на `/api/telegram`:
```js
{
  guestName,
  score,
  total,
  answers
}
```

Щоб це працювало на Vercel, додай Environment Variables:
- `TELEGRAM_BOT_TOKEN` — токен бота від BotFather
- `TELEGRAM_CHAT_ID` — chat id Ксенії (або групи)

Після додавання змінних зроби redeploy.
