# 🚀 Гайд по деплою NeoLab Games на GitHub Pages

## ✅ Подготовка завершена!

Все пути в проекте уже исправлены для работы на GitHub Pages:
- ✅ Пути к изображениям и гифкам (img/)
- ✅ Пути к CSS и JS файлам
- ✅ Ссылки на страницы курсов
- ✅ Относительные пути во всех подстраницах

---

## 📋 Пошаговая инструкция

### Шаг 1: Создайте репозиторий на GitHub

1. Зайдите на [github.com](https://github.com) и войдите в аккаунт
2. Нажмите **"New repository"** (зелёная кнопка)
3. Введите название репозитория, например: `neolab-games`
4. Выберите **Public** (для бесплатного GitHub Pages)
5. **НЕ** ставьте галочки "Add README" или ".gitignore"
6. Нажмите **"Create repository"**

---

### Шаг 2: Инициализируйте Git в папке проекта

Откройте терминал в корневой папке проекта и выполните:

```bash
# Инициализация Git
git init

# Добавить все файлы
git add .

# Создать первый коммит
git commit -m "Initial commit: NeoLab Games website"
```

---

### Шаг 3: Подключите удалённый репозиторий

Замените `ВАШ_ЮЗЕРНЕЙМ` и `neolab-games` на ваши данные:

```bash
git remote add origin https://github.com/ВАШ_ЮЗЕРНЕЙМ/neolab-games.git

# Если у вас установлен SSH, используйте:
# git remote add origin git@github.com:ВАШ_ЮЗЕРНЕЙМ/neolab-games.git
```

---

### Шаг 4: Создайте ветку для GitHub Pages

**Вариант А: Использовать корень репозитория**

```bash
# Переименовать ветку в main (если нужно)
git branch -M main

# Отправить код на GitHub
git push -u origin main
```

**Вариант Б: Использовать папку `client` как корень сайта**

Рекомендуется, так как все файлы сайта находятся в `client/`:

```bash
# Создать отдельную ветку gh-pages из папки client
git subtree push --prefix client origin gh-pages
```

---

### Шаг 5: Настройте GitHub Pages

1. Зайдите в ваш репозиторий на GitHub
2. Перейдите в **Settings** (настройки)
3. В левом меню выберите **Pages**
4. В разделе **Source** выберите:
   - **Вариант А**: Ветка `main`, папка `/` (root)
   - **Вариант Б**: Ветка `gh-pages`, папка `/` (root) ⭐ **Рекомендуется**
5. Нажмите **Save**

---

### Шаг 6: Подождите 1-3 минуты

GitHub Pages автоматически развернёт ваш сайт. Вы увидите сообщение:

```
Your site is live at https://ВАШ_ЮЗЕРНЕЙМ.github.io/neolab-games/
```

---

## 🎯 Быстрая команда для деплоя (Вариант Б)

Выполните эти команды одну за другой:

```bash
cd C:\Users\sudxx\OneDrive\Desktop\neolab-games-main
git init
git add .
git commit -m "Initial commit: NeoLab Games website"
git remote add origin https://github.com/ВАШ_ЮЗЕРНЕЙМ/neolab-games.git
git push -u origin main
git subtree push --prefix client origin gh-pages
```

Затем настройте GitHub Pages на ветку `gh-pages`.

---

## 🔄 Обновление сайта в будущем

После внесения изменений:

```bash
# Добавить изменения
git add .

# Создать коммит
git commit -m "Описание изменений"

# Отправить на GitHub
git push origin main

# Обновить GitHub Pages (если используете ветку gh-pages)
git subtree push --prefix client origin gh-pages
```

---

## ⚠️ Важные моменты

1. **Папка client** содержит весь сайт - именно её содержимое должно быть в корне на GitHub Pages
2. **Папка server** не нужна для GitHub Pages (это статический хостинг)
3. Если возникнут проблемы с отображением:
   - Проверьте Console в браузере (F12)
   - Убедитесь, что используется ветка `gh-pages` с папкой client
   - Подождите 5-10 минут после первого деплоя

---

## 🎨 Структура после деплоя

На GitHub Pages будет доступно:

```
https://ВАШ_ЮЗЕРНЕЙМ.github.io/neolab-games/
├── index.html          (главная страница)
├── style.css           (стили)
├── script.js           (скрипты)
├── img/                (все гифки и изображения)
├── courses-pages/      (страницы курсов)
│   ├── game-coding/
│   ├── game-design/
│   └── ...
└── profile/
```

---

## 🆘 Решение проблем

### Сайт не открывается
- Подождите 3-5 минут после первого деплоя
- Проверьте Settings → Pages, что выбрана правильная ветка

### Не загружаются гифки
- Убедитесь, что используете `git subtree push --prefix client`
- Проверьте, что в браузере открывается именно содержимое папки client

### 404 ошибка на страницах курсов
- Пути уже исправлены, должно работать
- Очистите кеш браузера (Ctrl+Shift+R)

---

## 📞 Поддержка

Если что-то не работает:
1. Проверьте настройки GitHub Pages в репозитории
2. Посмотрите вкладку Actions в репозитории (логи деплоя)
3. Откройте Console в браузере (F12) для проверки ошибок

---

**Готово! Ваш сайт NeoLab Games готов к публикации! 🎉**
