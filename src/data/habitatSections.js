// Секції кейсу UN-Habitat. Блоки малює components/case/CaseBlocks.jsx.
const img = '/images/cases/un-habitat'

export const habitatCover = {
  src: `${img}/web.mp4`,
  poster: `${img}/web-poster.webp`,
  width: 1920,
  height: 1080,
  label: {
    en: 'Tour of the UN-Habitat dashboard on desktop: project list, map, filters and project details',
    ua: 'Огляд дашборда UN-Habitat на комп’ютері: список проєктів, мапа, фільтри й деталі проєкту',
  },
}

export const habitatSections = [
  {
    id: 'problem',
    title: { en: 'Problem', ua: 'Проблема' },
    blocks: [
      {
        type: 'text',
        text: {
          en: 'Reconstruction and environmental risk data for the Borodianka community is hard to see in one place. Without a shared, clear picture, it is difficult to understand what is being rebuilt, where, and under what risks, or to plan recovery transparently.',
          ua: 'Дані про відбудову й екологічні ризики Бородянської громади важко побачити в одному місці. Без спільної зрозумілої картини складно збагнути, що відбудовують, де й за яких ризиків, і прозоро планувати відновлення.',
        },
      },
    ],
  },
  {
    id: 'process',
    title: { en: 'Process', ua: 'Процес' },
    blocks: [
      {
        type: 'text',
        text: {
          en: 'The team brought together a project manager, developers, testers, and two designers, myself included. Since the product concept and solution were already in place when we joined, our primary focus was crafting a user-friendly and clear application. Design began with basic wireframes, and from there we jumped into creating the screens.',
          ua: 'У команді були проєктний менеджер, розробники, тестувальники та дві людини в дизайні, зокрема я. Коли ми долучилися, концепція та рішення продукту вже існували, тож ми зосередилися на тому, щоб застосунок був зручним і зрозумілим. Дизайн почався з простих вайрфреймів, а від них ми перейшли до екранів.',
        },
      },
      {
        type: 'compare',
        width: 2000,
        height: 1422,
        before: {
          src: `${img}/before.webp`,
          alt: {
            en: 'Grey wireframe of the dashboard: statistics on top, a project list on the left and a map on the right',
            ua: 'Сірий вайрфрейм дашборда: статистика вгорі, список проєктів ліворуч і мапа праворуч',
          },
        },
        after: {
          src: `${img}/after.webp`,
          alt: {
            en: 'Final dashboard: 21 locations, 217 projects, filters, project cards with progress and a map of the Borodianka community',
            ua: 'Готовий дашборд: 21 локація, 217 проєктів, фільтри, картки проєктів із прогресом і мапа Бородянської громади',
          },
        },
      },
      {
        type: 'text',
        text: {
          en: 'The project involved designing the user interface and custom visual assets, including icons and map legends. Both desktop and mobile versions of the application were developed. All interfaces follow UN-Habitat brand guidelines and accessibility standards and stay consistent in Ukrainian and English. Design documentation was also prepared to support future scaling.',
          ua: 'Ми спроєктували інтерфейс і власні візуальні елементи, зокрема іконки й легенди мап. Застосунок розробили у версіях для комп’ютера й телефона. Усі інтерфейси відповідають брендбуку UN-Habitat і стандартам доступності та узгоджені українською й англійською. Для майбутнього масштабування також підготовлено дизайн-документацію.',
        },
      },
      {
        type: 'video',
        src: `${img}/mobile.mp4`,
        poster: `${img}/mobile-poster.webp`,
        width: 1920,
        height: 1080,
        tall: true, // телефон у центрі кадру: на вузькому екрані обрізаємо порожні боки
        label: {
          en: 'Mobile version of the dashboard: the map, a selected project and its details',
          ua: 'Мобільна версія дашборда: мапа, вибраний проєкт і його деталі',
        },
      },
    ],
  },
  {
    id: 'team',
    title: { en: 'Role', ua: 'Роль' },
    blocks: [
      {
        type: 'text',
        text: {
          en: 'I was a UI/UX designer on the project, working side by side with one more designer, a project manager, developers and testers. Like points on a map, each of us marked a part of the route.',
          ua: 'Я була UI/UX дизайнеркою проєкту й працювала пліч-о-пліч із ще однією людиною в дизайні, проєктним менеджером, розробниками й тестувальниками. Як точки на мапі, кожен із нас позначав свою частину маршруту.',
        },
      },
      {
        type: 'map',
        // Порядок = маршрут. x, y — місце мітки у відсотках мапи
        pins: [
          { x: 24, y: 32, name: { en: 'Project Manager', ua: 'Проєктний менеджер' } },
          { x: 84, y: 28, name: { en: 'UI/UX Designer', ua: 'UI/UX дизайн' } },
          { x: 55, y: 50, name: { en: 'UI/UX Designer', ua: 'UI/UX дизайнерка' }, me: { en: 'That’s me', ua: 'Це я' } },
          { x: 23, y: 69, name: { en: 'Developers', ua: 'Розробники' } },
          { x: 66, y: 80, name: { en: 'Testers', ua: 'Тестувальники' } },
        ],
      },
    ],
  },
]
