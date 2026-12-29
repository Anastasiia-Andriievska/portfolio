import { habitatCover, habitatSections } from './habitatSections.js'
import { pulseCover, pulseSections } from './pulseSections.js'
import { unexaSections } from './unexaSections.js'

// Усі тексти карт і кейсів. Поля виду { en, ua, ko } перекладаються автоматично.
// Заміни TODO на справжній текст. Порядок у масиві = порядок карт зліва направо.

// Заголовки секцій кейсу (однакові для всіх кейсів)
export const caseSections = [
  { id: 'overview', title: { en: 'Overview', ua: 'Огляд', ko: '개요' } },
  { id: 'problem', title: { en: 'Problem', ua: 'Проблема', ko: '문제' } },
  { id: 'process', title: { en: 'Process', ua: 'Процес', ko: '과정' } },
  { id: 'solution', title: { en: 'Solution', ua: 'Рішення', ko: '해결' }, carousel: true },
  { id: 'result', title: { en: 'Result', ua: 'Результат', ko: '결과' } },
  { id: 'reflection', title: { en: 'Reflection', ua: 'Підсумки', ko: '돌아보며' } },
]

export const cases = [
  {
    slug: 'unexa',
    numeral: 'I',
    title: 'Unexa',
    image: '/images/cards/unexa.webp',
    video: '/images/cards/unexa.mp4',
    blurb: {
      en: 'A platform that helps students explore and compare global art and design programs.',
      ua: 'Платформа, що допомагає студентам досліджувати й порівнювати світові програми з мистецтва та дизайну.',
      ko: '전 세계 아트·디자인 프로그램을 찾아보고 비교할 수 있도록 돕는 플랫폼.',
    },
    lead: {
      en: 'Unexa brings together art & design university programs from across the globe, enabling students to search, compare, and keep track of their options without the standard overwhelm or irrelevant rankings.',
      ua: 'Unexa збирає університетські програми з мистецтва й дизайну з усього світу. Студенти можуть шукати, порівнювати й зберігати варіанти без перевантаження та зайвих рейтингів.',
      ko: 'Unexa는 전 세계 대학의 아트·디자인 프로그램을 한곳에 모았다. 학생들은 정보의 홍수나 의미 없는 순위에 휘둘리지 않고 원하는 프로그램을 검색하고, 비교하고, 저장할 수 있다.',
    },
    meta: {
      role: { en: 'Product Designer & Co-founder', ua: 'Продуктова дизайнерка та співзасновниця', ko: '프로덕트 디자이너, 공동 창업자' },
      team: { en: 'Team project', ua: 'Командний проєкт', ko: '팀 프로젝트' },
      type: { en: 'Web application', ua: 'Вебзастосунок', ko: '웹 애플리케이션' },
    },
    cover: '/images/cases/unexa/cover.webp',
    coverLink: 'https://landingpage-tan-theta.vercel.app/', // клік по обкладинці
    coverAlt: { en: 'Unexa landing page: Built for students still figuring out where to study next', ua: 'Лендинг Unexa із заголовком Built for students still figuring out where to study next', ko: '“Built for students still figuring out where to study next”라는 문구가 있는 Unexa 랜딩 페이지' },
    sections: unexaSections, // власні секції замість caseSections + body
  },
  {
    slug: 'pulse-team-x',
    numeral: 'II',
    title: 'PulseTeamX',
    image: '/images/cards/pulse-team-x.webp',
    video: '/images/cards/pulse-team-x.mp4',
    blurb: {
      en: 'An HR platform that helps teams track sentiment and prevent burnout early.',
      ua: 'HR-платформа, яка допомагає командам відстежувати настрої й вчасно запобігати вигоранню.',
      ko: '팀의 분위기를 파악하고 번아웃을 미리 예방하도록 돕는 HR 플랫폼.',
    },
    lead: {
      en: 'PulseTeamX is an HR-tech SaaS platform designed to help teams surface how people are really feeling — before small issues turn into burnout, conflict, or resignations. We designed an intuitive, anonymous platform that makes it easy for companies to check in with their teams regularly, turning subjective gut feelings into clear, actionable insight.',
      ua: 'PulseTeamX — це HR-tech SaaS-платформа, яка допомагає побачити, як люди в команді почуваються насправді, перш ніж дрібні труднощі переростуть у вигорання, конфлікти чи звільнення. Ми спроєктували зрозумілу анонімну платформу, з якою компаніям легко регулярно дізнаватися про стан команд і перетворювати суб’єктивні відчуття на чіткі дані для дій.',
      ko: 'PulseTeamX는 작은 문제가 번아웃, 갈등, 퇴사로 이어지기 전에 구성원의 진짜 마음을 알 수 있도록 돕는 HR 테크 SaaS 플랫폼이다. 우리는 회사가 팀의 상태를 정기적으로 쉽게 확인할 수 있는 직관적인 익명 플랫폼을 디자인해, 주관적인 느낌을 명확하고 실행 가능한 인사이트로 바꾸었다.',
    },
    meta: {
      role: { en: 'Team Lead, UI/UX Designer', ua: 'Тімлід, UI/UX дизайнерка', ko: '팀 리드, UI/UX 디자이너' },
      team: { en: 'Team project', ua: 'Командний проєкт', ko: '팀 프로젝트' },
      type: { en: 'SaaS platform', ua: 'SaaS-платформа', ko: 'SaaS 플랫폼' },
    },
    coverVideo: pulseCover, // відео замість обкладинки
    sections: pulseSections,
  },
  {
    slug: 'un-habitat',
    numeral: 'III',
    title: 'UN-Habitat',
    image: '/images/cards/un-habitat.webp',
    video: '/images/cards/un-habitat.mp4',
    blurb: {
      en: 'A dashboard visualizing reconstruction and environmental risk data for transparent recovery planning.',
      ua: 'Дашборд, що візуалізує дані про відбудову й екологічні ризики для прозорого планування відновлення.',
      ko: '재건과 환경 위험 데이터를 시각화해 투명한 복구 계획을 돕는 대시보드.',
    },
    lead: {
      en: 'This project was about developing a GIS-Based Recovery Dashboard for Borodianka hromada (Kyiv Oblast). The dashboard will visualize reconstruction and environmental risk data through clear, user-friendly maps and interfaces to support transparent recovery planning.',
      ua: 'Проєкт присвячено GIS-дашборду відновлення для Бородянської громади (Київська область). Дашборд візуалізуватиме дані про відбудову й екологічні ризики за допомогою зрозумілих, зручних мап та інтерфейсів, щоб підтримати прозоре планування відновлення.',
      ko: '우크라이나 키이우주 보로댠카 지역 공동체를 위한 GIS 기반 복구 대시보드를 만드는 프로젝트였다. 이 대시보드는 명확하고 사용하기 쉬운 지도와 인터페이스로 재건 및 환경 위험 데이터를 시각화해 투명한 복구 계획을 지원한다.',
    },
    meta: {
      role: { en: 'UI/UX Designer', ua: 'UI/UX дизайнерка', ko: 'UI/UX 디자이너' },
      team: { en: 'Team project', ua: 'Командний проєкт', ko: '팀 프로젝트' },
      type: { en: 'GIS-based dashboard', ua: 'GIS-дашборд', ko: 'GIS 기반 대시보드' },
    },
    coverVideo: habitatCover,
    sections: habitatSections,
  },
]

export const findCase = (slug) => cases.find((c) => c.slug === slug)