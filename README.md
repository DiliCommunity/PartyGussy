# PartyGussy - Игра вопросов и ответов

Игра, где пользователи задают вопросы и соревнуются в самых смешных ответах!

## Возможности

- 🌐 Работает в веб-браузере, Telegram и VK мини-приложениях
- 🎮 Интерактивная игра с вопросами и ответами
- 🗳️ Система голосования за лучшие ответы
- 🏆 Награды для топ-3 победителей
- 💰 Система монет
- 📊 История игр и профиль пользователя

## Технологии

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Vercel Postgres
- Vercel KV (Redis)
- Telegram Bot API
- VK Mini Apps API

## Установка

```bash
npm install
```

## Разработка

```bash
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000)

## Переменные окружения

Создайте файл `.env.local`:

```
# Database
POSTGRES_URL=
POSTGRES_PRISMA_URL=
POSTGRES_URL_NON_POOLING=

# Redis
KV_URL=
KV_REST_API_URL=
KV_REST_API_TOKEN=
KV_REST_API_READ_ONLY_TOKEN=

# Telegram
TELEGRAM_BOT_TOKEN=
TELEGRAM_WEBHOOK_SECRET=

# VK
VK_APP_ID=
VK_APP_SECRET=
NEXT_PUBLIC_VK_APP_ID=

# App
NEXT_PUBLIC_APP_URL=
```

## Деплой на Vercel

1. Подключите репозиторий к Vercel
2. Добавьте переменные окружения в настройках проекта
3. Настройте Postgres и KV в Vercel
4. Деплой произойдет автоматически

## Telegram Bot

Настройте webhook через API:
```
POST https://api.telegram.org/bot<TOKEN>/setWebhook
{
  "url": "https://your-domain.vercel.app/api/telegram/webhook"
}
```

