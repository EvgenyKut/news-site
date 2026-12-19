# Сводка — новостной сайт на Next.js

## Запуск
Нужен Node.js 20.9 или новее.

    npm install
    npm run dev          # http://localhost:3000

Боевая сборка:

    cp .env.example .env.local   # впишите свой домен ДО сборки
    npm run build
    npm start

## Как добавить статью
Создайте файл `content/articles/<ID>.md`. ID из имени файла становится адресом: `7.md` → `/news/7`.

    ---
    title: "Заголовок"
    description: "Описание для поиска, 1–2 предложения"
    category: security        # security | gadgets | internet
    date: "2026-12-09"
    updated: "2026-12-10"     # необязательно
    author: "Редакция"
    ---

    Текст в Markdown. Подзаголовки через ##.

После добавления пересоберите и перезапустите сайт (на Vercel это происходит само после пуша).
Не меняйте ID опубликованных статей: старые ссылки перестанут работать.

## Где что менять
- `lib/site.ts` — название, описание, рубрики
- `app/page.tsx` — заголовок на главной
- `app/about/page.tsx` — о проекте и контакты
- `app/globals.css` — цвета (переменные в начале)

## Что уже есть для SEO
title и description, canonical, Open Graph с картинкой для каждой статьи,
разметка NewsArticle и BreadcrumbList, /sitemap.xml, /robots.txt, /rss.xml.

## После публикации
1. Добавьте сайт в Яндекс Вебмастер и Google Search Console, отправьте sitemap.xml.
2. Замените демо-статьи своими.
3. Заполните настоящие контакты на странице «О проекте».

## Выкладка на сервер (Ubuntu, 2 ГБ памяти или больше)
1. В DNS домена создайте A-записи `@` и `www` на IP сервера.
2. Скопируйте архив со своего компьютера:  `scp svodka.zip root@IP:/root/`
3. На сервере (`ssh root@IP`):

        apt update && apt install -y unzip
        curl -fsSL https://get.docker.com | sh
        unzip svodka.zip && cd svodka
        echo "DOMAIN=ваш-домен.ru" > .env
        docker compose up -d --build

4. Откройте https://ваш-домен.ru. Если не открылся: `docker compose logs caddy web`.

Обновление: загрузите новые файлы и снова выполните `docker compose up -d --build`.

## Cloudflare Pages (статический вариант)
Сайт собирается в папку `out/` (`npm run build`). В Cloudflare Pages, подключив репозиторий GitHub:
- Build command: `npm run build`
- Build output directory: `out`
- Переменные: `NEXT_PUBLIC_SITE_URL` = https://ваш-домен, `NODE_VERSION` = 22

Каждый коммит в ветку main публикуется автоматически. Папку `out/` можно так же загрузить на любой обычный хостинг.

## Cloudflare Workers (если панель создала Worker, а не Pages)
Настройки лежат в `wrangler.jsonc`: раздаётся папка `out/`.
- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Переменные сборки (Settings → Build → Variables): `NEXT_PUBLIC_SITE_URL`, `NODE_VERSION=22`
