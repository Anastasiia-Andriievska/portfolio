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
    ko: 'UN-Habitat 데스크톱 대시보드 둘러보기: 프로젝트 목록, 지도, 필터, 프로젝트 상세 정보',
  },
}

export const habitatSections = [
  {
    id: 'problem',
    title: { en: 'Problem', ua: 'Проблема', ko: '문제' },
    blocks: [
      {
        type: 'text',
        text: {
          en: 'Reconstruction and environmental risk data for the Borodianka community is hard to see in one place. Without a shared, clear picture, it is difficult to understand what is being rebuilt, where, and under what risks, or to plan recovery transparently.',
          ua: 'Дані про відбудову й екологічні ризики Бородянської громади важко побачити в одному місці. Без спільної зрозумілої картини складно збагнути, що відбудовують, де й за яких ризиків, і прозоро планувати відновлення.',
          ko: '보로댠카 지역의 재건과 환경 위험 데이터는 한곳에서 보기 어렵습니다. 모두가 공유하는 명확한 그림이 없으면 무엇이 어디에서 어떤 위험 속에 재건되고 있는지 이해하기도, 복구를 투명하게 계획하기도 어렵습니다.',
        },
      },
    ],
  },
  {
    id: 'process',
    title: { en: 'Process', ua: 'Процес', ko: '과정' },
    blocks: [
      {
        type: 'text',
        text: {
          en: 'The team brought together a project manager, developers, testers, and two designers, myself included. Since the product concept and solution were already in place when we joined, our primary focus was crafting a user-friendly and clear application. Design began with basic wireframes, and from there we jumped into creating the screens.',
          ua: 'У команді були проєктний менеджер, розробники, тестувальники та дві людини в дизайні, зокрема я. Коли ми долучилися, концепція та рішення продукту вже існували, тож ми зосередилися на тому, щоб застосунок був зручним і зрозумілим. Дизайн почався з простих вайрфреймів, а від них ми перейшли до екранів.',
          ko: '팀은 프로젝트 매니저, 개발자, 테스터, 그리고 저를 포함한 디자이너 두 명으로 구성되었습니다. 저희가 합류했을 때는 제품의 콘셉트와 솔루션이 이미 정해져 있었기 때문에, 사용하기 쉽고 명확한 애플리케이션을 만드는 데 집중했습니다. 디자인은 기본 와이어프레임에서 시작해 바로 화면 제작으로 이어졌습니다.',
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
            ko: '대시보드의 회색 와이어프레임: 위쪽에 통계, 왼쪽에 프로젝트 목록, 오른쪽에 지도',
          },
        },
        after: {
          src: `${img}/after.webp`,
          alt: {
            en: 'Final dashboard: 21 locations, 217 projects, filters, project cards with progress and a map of the Borodianka community',
            ua: 'Готовий дашборд: 21 локація, 217 проєктів, фільтри, картки проєктів із прогресом і мапа Бородянської громади',
            ko: '완성된 대시보드: 21개 지역, 217개 프로젝트, 필터, 진행률이 있는 프로젝트 카드, 보로댠카 지역 지도',
          },
        },
      },
      {
        type: 'text',
        text: {
          en: 'The project involved designing the user interface and custom visual assets, including icons and map legends. Both desktop and mobile versions of the application were developed. All interfaces follow UN-Habitat brand guidelines and accessibility standards and stay consistent in Ukrainian and English. Design documentation was also prepared to support future scaling.',
          ua: 'Ми спроєктували інтерфейс і власні візуальні елементи, зокрема іконки й легенди мап. Застосунок розробили у версіях для комп’ютера й телефона. Усі інтерфейси відповідають брендбуку UN-Habitat і стандартам доступності та узгоджені українською й англійською. Для майбутнього масштабування також підготовлено дизайн-документацію.',
          ko: '사용자 인터페이스와 함께 아이콘, 지도 범례 등 맞춤형 시각 요소를 디자인했습니다. 애플리케이션은 데스크톱과 모바일 버전으로 모두 개발되었습니다. 모든 인터페이스는 UN-Habitat 브랜드 가이드라인과 접근성 표준을 따르며, 우크라이나어와 영어에서 일관성을 유지합니다. 향후 확장을 위한 디자인 문서도 준비했습니다.',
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
          ko: '대시보드의 모바일 버전: 지도, 선택한 프로젝트와 상세 정보',
        },
      },
    ],
  },
  {
    id: 'team',
    title: { en: 'Role', ua: 'Роль', ko: '역할' },
    blocks: [
      {
        type: 'text',
        text: {
          en: 'I was a UI/UX designer on the project, working side by side with one more designer, a project manager, developers and testers. Like points on a map, each of us marked a part of the route.',
          ua: 'Я була UI/UX дизайнеркою проєкту й працювала пліч-о-пліч із ще однією людиною в дизайні, проєктним менеджером, розробниками й тестувальниками. Як точки на мапі, кожен із нас позначав свою частину маршруту.',
          ko: '저는 UI/UX 디자이너로서 또 다른 디자이너 한 명, 프로젝트 매니저, 개발자, 테스터와 긴밀하게 협업했습니다. 지도 위의 점들처럼, 저희는 각자 여정의 한 부분을 표시했습니다.',
        },
      },
      {
        type: 'map',
        // Порядок = маршрут. x, y — місце мітки у відсотках мапи
        pins: [
          { x: 24, y: 33, name: { en: 'Project Manager', ua: 'Проєктний менеджер', ko: '프로젝트 매니저' } },
          { x: 62, y: 44, name: { en: 'UI/UX Designers', ua: 'UI/UX дизайн', ko: 'UI/UX 디자이너' }, me: { en: 'I’m one of them', ua: 'Тут і я', ko: '저도 여기 있어요' } },
          { x: 25, y: 69, name: { en: 'Developers', ua: 'Розробники', ko: '개발자' } },
          { x: 66, y: 80, name: { en: 'Testers', ua: 'Тестувальники', ko: '테스터' } },
        ],
      },
    ],
  },
]
