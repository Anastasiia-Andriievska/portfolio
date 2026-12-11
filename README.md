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
  data/                 УВЕСЬ контент. Поля { uk, en } перекладаються автоматично
    profile.js          ім'я, роль, контакти, фото, історія, бейдж «available»
    experience.js       часова лінія (робота + освіта)
    certificates.js     сертифікати (картки)
    tools.js            інструменти (пігулки)
    readings.js         22 карти для Playground
    projects/
      index.js          порядок карт у розкладі
      pulseteamx.js     кейс 1 (один файл = один кейс)
      unexa.js          кейс 2
      group107.js       кейс 3 (status: 'published' | 'coming-soon')
  i18n/
    ui.js               переклади інтерфейсу UA/EN
    LanguageContext.jsx провайдер мови, хук useI18n()
  styles/               tokens.css (кольори, шрифти, відступи), base.css, components.css
  components/           TarotCard, CardDeck, Symbol, Header, BottomNav, Typewriter, LocalTime, ...
  hooks/                useTypewriter
  pages/                Home, Projects, ProjectDetail, About, Experience, Contact, Playground, NotFound
```

Маршрути: `/`, `/projects`, `/projects/:slug`, `/about`, `/experience`, `/contact`, `/playground`.

## Що замінити

- Тексти `TODO` у `src/data/*` (обидві мови)
- Контакти в `profile.js`
- `public/og-image.png` (1200×630) для Open Graph
- `public/cv/Anastasiia-CV.pdf`
- Зображення кладіть у `public/images/...` у форматі WebP

## Деплой на Vercel

1. Запушити в GitHub.
2. Vercel → Add New Project → обрати репозиторій. Framework: Vite (визначиться сам).
3. `vercel.json` вже налаштовує переписування маршрутів для React Router.
