# Руководство по развертыванию PartyGussy

## Подготовка

### 1. Создание репозитория на GitHub

1. Создайте новый репозиторий на GitHub
2. Склонируйте его локально
3. Скопируйте все файлы проекта в репозиторий
4. Закоммитьте и запушьте изменения:

```bash
git add .
git commit -m "Initial commit"
git push origin main
```

### 2. Настройка Vercel

1. Перейдите на [vercel.com](https://vercel.com)
2. Войдите через GitHub
3. Нажмите "New Project"
4. Выберите ваш репозиторий
5. Vercel автоматически определит Next.js проект

### 3. Настройка базы данных (Postgres)

1. В панели Vercel перейдите в раздел "Storage"
2. Создайте новую Postgres базу данных
3. Скопируйте следующие переменные окружения:
   - `POSTGRES_URL`
   - `POSTGRES_PRISMA_URL`
   - `POSTGRES_URL_NON_POOLING`

### 4. Настройка Redis (KV)

1. В панели Vercel перейдите в раздел "Storage"
2. Создайте новый KV (Redis) store
3. Скопируйте следующие переменные окружения:
   - `KV_URL`
   - `KV_REST_API_URL`
   - `KV_REST_API_TOKEN`
   - `KV_REST_API_READ_ONLY_TOKEN`

### 5. Добавление переменных окружения в Vercel

В настройках проекта Vercel добавьте все переменные из `.env.example`:

**Database:**
- `POSTGRES_URL`
- `POSTGRES_PRISMA_URL`
- `POSTGRES_URL_NON_POOLING`

**Redis:**
- `KV_URL`
- `KV_REST_API_URL`
- `KV_REST_API_TOKEN`
- `KV_REST_API_READ_ONLY_TOKEN`

**Telegram:**
- `TELEGRAM_BOT_TOKEN` - токен бота от @BotFather
- `TELEGRAM_WEBHOOK_SECRET` - секретный ключ для webhook (опционально)

**VK:**
- `VK_APP_ID` - ID приложения из VK
- `VK_APP_SECRET` - секретный ключ приложения
- `NEXT_PUBLIC_VK_APP_ID` - публичный ID приложения

**App:**
- `NEXT_PUBLIC_APP_URL` - URL вашего приложения на Vercel (например, `https://your-app.vercel.app`)

### 6. Инициализация базы данных

После первого деплоя, выполните инициализацию БД:

**Вариант 1: Через API endpoint**
```bash
curl -X POST https://your-app.vercel.app/api/init-db
```

**Вариант 2: Локально (если настроены переменные окружения)**
```bash
npx tsx scripts/init-db.ts
```

### 7. Настройка Telegram бота

1. Создайте бота через [@BotFather](https://t.me/BotFather)
2. Получите токен бота
3. Добавьте токен в переменные окружения Vercel как `TELEGRAM_BOT_TOKEN`
4. Настройте webhook:

```bash
# После деплоя выполните:
npx tsx scripts/setup-telegram-webhook.ts
```

Или вручную:
```bash
curl -X POST "https://api.telegram.org/bot<YOUR_BOT_TOKEN>/setWebhook" \
  -H "Content-Type: application/json" \
  -d '{"url": "https://your-app.vercel.app/api/telegram/webhook"}'
```

5. Создайте мини-приложение в [@BotFather](https://t.me/BotFather):
   - Отправьте `/newapp`
   - Выберите вашего бота
   - Укажите название и описание
   - Укажите URL: `https://your-app.vercel.app`
   - Загрузите иконку (512x512px)

### 8. Настройка VK мини-приложения

1. Перейдите в [VK Apps](https://vk.com/apps?act=manage)
2. Создайте новое приложение
3. Выберите тип "Мини-приложение"
4. Заполните информацию:
   - Название приложения
   - Описание
   - Иконка (512x512px)
   - URL приложения: `https://your-app.vercel.app`
5. Скопируйте App ID и App Secret
6. Добавьте их в переменные окружения Vercel
7. В настройках приложения включите "Мини-приложение"

## Проверка работы

1. **Веб-версия**: Откройте `https://your-app.vercel.app`
2. **Telegram**: Откройте вашего бота и нажмите на кнопку меню мини-приложения
3. **VK**: Откройте ваше приложение через поиск или прямую ссылку

## Обновление

После каждого изменения в коде:

```bash
git add .
git commit -m "Your commit message"
git push origin main
```

Vercel автоматически задеплоит изменения.

## Мониторинг

- Логи доступны в панели Vercel в разделе "Deployments"
- Метрики базы данных в разделе "Storage"
- Метрики Redis в разделе "Storage"

## Troubleshooting

### База данных не инициализирована
- Проверьте переменные окружения
- Выполните инициализацию через API endpoint

### Telegram webhook не работает
- Проверьте токен бота
- Убедитесь, что URL правильный и доступен
- Проверьте логи в Vercel

### VK приложение не загружается
- Проверьте App ID и Secret
- Убедитесь, что URL правильный
- Проверьте настройки приложения в VK

