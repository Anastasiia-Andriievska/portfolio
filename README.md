# Portfolio (tarot concept)

Vite + React + React Router, чистий CSS. Деплой: GitHub → Vercel.

## Запуск

```bash
npm install
npm run dev      # локально, http://localhost:5173
npm run build    # збірка в dist/
```

## Де що лежить

```
public/                 статичні файли (favicon, og-image.png, cv/, images/)
src/
  data/
    profile.js          ім'я, контакти, про мене, досвід, освіта, сертифікати, інструменти
    projects/
      index.js          порядок карт у розкладі
      pulseteamx.js     кейс 1 (один файл = один кейс)
      unexa.js          кейс 2
      group107.js       кейс 3
  styles/
    tokens.css          кольори, шрифти, відступи, розмір карт
    base.css            базові стилі, компоненти, адаптив
  components/           TarotCard, CardDeck, Symbol, Header, Footer, Layout, CaseSection
  pages/                Home, Projects, ProjectDetail, About, NotFound
```

## Що замінити

- Тексти `TODO` у `src/data/*`
- Контакти в `profile.js`
- `public/og-image.png` (1200×630) для Open Graph
- `public/cv/Anastasiia-CV.pdf`
- Зображення кладіть у `public/images/...` у форматі WebP

## Деплой на Vercel

1. Запушити в GitHub.
2. Vercel → Add New Project → обрати репозиторій. Framework: Vite (визначиться сам).
3. `vercel.json` вже налаштовує переписування маршрутів для React Router.
