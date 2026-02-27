# Настройка аутентификации GitHub

## Вариант 1: Personal Access Token (Рекомендуется)

### Шаг 1: Создайте Personal Access Token

1. Перейдите на GitHub: https://github.com/settings/tokens
2. Нажмите **"Generate new token"** → **"Generate new token (classic)"**
3. Заполните:
   - **Note**: `PartyGussy Project`
   - **Expiration**: Выберите срок действия (например, 90 дней)
   - **Scopes**: Отметьте `repo` (полный доступ к репозиториям)
4. Нажмите **"Generate token"**
5. **ВАЖНО**: Скопируйте токен сразу! Он показывается только один раз.

### Шаг 2: Используйте токен для push

После создания токена, выполните:

```powershell
git push origin main
```

Когда Git попросит пароль:
- **Username**: ваш GitHub username
- **Password**: вставьте Personal Access Token (НЕ ваш обычный пароль!)

### Шаг 3: Сохранить учетные данные (опционально)

Чтобы не вводить токен каждый раз:

```powershell
git config --global credential.helper wincred
```

Или использовать менеджер учетных данных Windows.

---

## Вариант 2: SSH ключи (Альтернатива)

### Шаг 1: Проверить существующие SSH ключи

```powershell
ls ~/.ssh
```

### Шаг 2: Создать новый SSH ключ (если нет)

```powershell
ssh-keygen -t ed25519 -C "your_email@example.com"
```

Нажмите Enter для всех вопросов (или укажите пароль для ключа).

### Шаг 3: Добавить SSH ключ в GitHub

1. Скопируйте публичный ключ:
```powershell
cat ~/.ssh/id_ed25519.pub
```

2. Перейдите на GitHub: https://github.com/settings/keys
3. Нажмите **"New SSH key"**
4. Вставьте скопированный ключ
5. Нажмите **"Add SSH key"**

### Шаг 4: Переключить репозиторий на SSH

```powershell
git remote set-url origin git@github.com:DiliCommunity/PartyGussy.git
```

### Шаг 5: Проверить подключение

```powershell
ssh -T git@github.com
```

Должно появиться: `Hi DiliCommunity! You've successfully authenticated...`

### Шаг 6: Push

```powershell
git push origin main
```

---

## Быстрое решение (если нужно срочно)

Если нужно быстро запушить код, используйте Personal Access Token:

1. Создайте токен на https://github.com/settings/tokens
2. Выполните:
```powershell
git push https://YOUR_TOKEN@github.com/DiliCommunity/PartyGussy.git main
```

Замените `YOUR_TOKEN` на ваш токен.

---

## Troubleshooting

### Ошибка: "Authentication failed"
- Убедитесь, что используете Personal Access Token, а не пароль
- Проверьте, что токен имеет права `repo`
- Проверьте срок действия токена

### Ошибка: "Permission denied"
- Убедитесь, что у вас есть права на запись в репозиторий `DiliCommunity/PartyGussy`
- Если репозиторий принадлежит организации, проверьте настройки доступа

### Ошибка: "Repository not found"
- Проверьте, что репозиторий существует
- Проверьте правильность имени репозитория и организации

