# 🚀 Инструкция по деплою на Vercel

## Шаг 1: Подготовка GitHub репозитория

1. Создайте новый репозиторий на GitHub (например, `PartyGussy`)
2. Откройте терминал в папке проекта и выполните:

```bash
git init
git add .
git commit -m "Initial commit: PartyGussy game"
git branch -M main
git remote add origin https://github.com/ВАШ_USERNAME/PartyGussy.git
git push -u origin main
```

## Шаг 2: Деплой на Vercel

1. Перейдите на [vercel.com](https://vercel.com)
2. Войдите через GitHub
3. Нажмите **"Add New..."** → **"Project"**
4. Выберите ваш репозиторий `PartyGussy`
5. Vercel автоматически определит Next.js
6. Нажмите **"Deploy"** (пока без переменных окружения)

## Шаг 3: Настройка базы данных Postgres

1. В панели Vercel проекта перейдите в **"Storage"**
2. Нажмите **"Create Database"** → выберите **"Postgres"**
3. Выберите регион (например, `Washington, D.C. (iad1)`)
4. Нажмите **"Create"**
5. После создания скопируйте переменные:
   - `POSTGRES_URL`
   - `POSTGRES_PRISMA_URL`
   - `POSTGRES_URL_NON_POOLING`

## Шаг 4: Настройка Redis (KV)

1. В том же разделе **"Storage"** нажмите **"Create Database"**
2. Выберите **"KV"** (Redis)
3. Выберите регион
4. Нажмите **"Create"**
5. Скопируйте переменные:
   - `KV_URL`
   - `KV_REST_API_URL`
   - `KV_REST_API_TOKEN`
   - `KV_REST_API_READ_ONLY_TOKEN`

## Шаг 5: Добавление переменных окружения

1. В настройках проекта Vercel перейдите в **"Settings"** → **"Environment Variables"**
2. Добавьте все переменные:

### Database
```
POSTGRES_URL = (скопировано из Storage)
POSTGRES_PRISMA_URL = (скопировано из Storage)
POSTGRES_URL_NON_POOLING = (скопировано из Storage)
```

### Redis
```
KV_URL = (скопировано из Storage)
KV_REST_API_URL = (скопировано из Storage)
KV_REST_API_TOKEN = (скопировано из Storage)
KV_REST_API_READ_ONLY_TOKEN = (скопировано из Storage)
```

### Telegram (пока можно оставить пустым)
```
TELEGRAM_BOT_TOKEN = 
TELEGRAM_WEBHOOK_SECRET = 
```

### VK (пока можно оставить пустым)
```
VK_APP_ID = 
VK_APP_SECRET = 
NEXT_PUBLIC_VK_APP_ID = 
```

### App URL
```
NEXT_PUBLIC_APP_URL = https://ваш-проект.vercel.app
```
⚠️ **Важно:** Замените `ваш-проект` на реальное имя вашего проекта из Vercel

3. Нажмите **"Save"** для каждой переменной

## Шаг 6: Передеплой с переменными

1. Перейдите в **"Deployments"**
2. Нажмите на последний деплой → **"Redeploy"**
3. Или сделайте новый коммит:
```bash
git commit --allow-empty -m "Redeploy with env variables"
git push
```

## Шаг 7: Инициализация базы данных

После успешного деплоя:

1. Откройте ваш сайт: `https://ваш-проект.vercel.app`
2. Откройте в браузере: `https://ваш-проект.vercel.app/api/init-db`
3. Или через curl:
```bash
curl -X POST https://ваш-проект.vercel.app/api/init-db
```

Должен вернуться ответ: `{"message":"Database initialized successfully"}`

## Шаг 8: Проверка работы

1. Откройте `https://ваш-проект.vercel.app`
2. Должна загрузиться игра
3. Попробуйте создать вопрос
4. Проверьте, что всё работает

## Шаг 9: Настройка Telegram бота (опционально)

1. Создайте бота через [@BotFather](https://t.me/BotFather):
   - Отправьте `/newbot`
   - Следуйте инструкциям
   - Скопируйте токен

2. Добавьте токен в Vercel:
   - `TELEGRAM_BOT_TOKEN = ваш_токен`

3. Настройте webhook:
```bash
curl -X POST "https://api.telegram.org/bot<ВАШ_ТОКЕН>/setWebhook" \
  -H "Content-Type: application/json" \
  -d '{"url": "https://ваш-проект.vercel.app/api/telegram/webhook"}'
```

4. Создайте мини-приложение:
   - Отправьте `/newapp` в @BotFather
   - Выберите вашего бота
   - Укажите URL: `https://ваш-проект.vercel.app`

## Шаг 10: Настройка VK приложения (опционально)

1. Перейдите в [VK Apps](https://vk.com/apps?act=manage)
2. Создайте новое приложение → **"Мини-приложение"**
3. Заполните данные:
   - Название: PartyGussy
   - URL: `https://ваш-проект.vercel.app`
4. Скопируйте App ID и App Secret
5. Добавьте в Vercel:
   - `VK_APP_ID = ваш_id`
   - `VK_APP_SECRET = ваш_secret`
   - `NEXT_PUBLIC_VK_APP_ID = ваш_id`

## ✅ Готово!

Теперь ваша игра доступна:
- 🌐 Веб: `https://ваш-проект.vercel.app`
- 📱 Telegram: через вашего бота
- 🔵 VK: через ваше приложение

## 🔍 Проверка логов

Если что-то не работает:
1. В Vercel перейдите в **"Deployments"**
2. Откройте последний деплой
3. Нажмите **"View Function Logs"**
4. Проверьте ошибки

## 📝 Полезные команды

```bash
# Проверить статус деплоя
vercel ls

# Посмотреть логи
vercel logs

# Локальный деплой (если установлен Vercel CLI)
vercel
```

## ⚠️ Важные замечания

1. **БД инициализируется один раз** - не нужно вызывать `/api/init-db` повторно
2. **Переменные окружения** применяются только после передеплоя
3. **Telegram и VK** можно настроить позже - веб-версия работает сразу
4. **HTTPS обязателен** для Telegram и VK мини-приложений

---

**Удачи с деплоем! 🚀**

