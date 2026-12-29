import { habitatCover, habitatSections } from './habitatSections.js'
import { pulseCover, pulseSections } from './pulseSections.js'
import { unexaSections } from './unexaSections.js'

// Усі тексти карт і кейсів. Поля виду { en, ua } перекладаються автоматично.
// Заміни TODO на справжній текст. Порядок у масиві = порядок карт зліва направо.

// Заголовки секцій кейсу (однакові для всіх кейсів)
export const caseSections = [
  { id: 'overview', title: { en: 'Overview', ua: 'Огляд' } },
  { id: 'problem', title: { en: 'Problem', ua: 'Проблема' } },
  { id: 'process', title: { en: 'Process', ua: 'Процес' } },
  { id: 'solution', title: { en: 'Solution', ua: 'Рішення' }, carousel: true },
  { id: 'result', title: { en: 'Result', ua: 'Результат' } },
  { id: 'reflection', title: { en: 'Reflection', ua: 'Підсумки' } },
]

export const cases = [
  {
    slug: 'unexa',
    numeral: 'I',
    title: 'Unexa',
    image: '/images/cards/unexa.webp',
    blurb: {
      en: 'A platform that helps students explore and compare global art and design programs.',
      ua: 'Платформа, що допомагає студентам досліджувати й порівнювати світові програми з мистецтва та дизайну.',
    },
    lead: {
      en: 'Unexa brings together art & design university programs from across the globe, enabling students to search, compare, and keep track of their options without the standard overwhelm or irrelevant rankings.',
      ua: 'Unexa збирає університетські програми з мистецтва й дизайну з усього світу. Студенти можуть шукати, порівнювати й зберігати варіанти без перевантаження та зайвих рейтингів.',
    },
    meta: {
      role: { en: 'Product Designer & Co-founder', ua: 'Продуктова дизайнерка та співзасновниця' },
      team: { en: 'Team project', ua: 'Командний проєкт' },
      type: { en: 'Web application', ua: 'Вебзастосунок' },
    },
    cover: '/images/cases/unexa/cover.webp',
    coverLink: 'https://landingpage-tan-theta.vercel.app/', // клік по обкладинці
    coverAlt: { en: 'Unexa landing page: Built for students still figuring out where to study next', ua: 'Лендинг Unexa із заголовком Built for students still figuring out where to study next' },
    sections: unexaSections, // власні секції замість caseSections + body
  },
  {
    slug: 'pulse-team-x',
    numeral: 'II',
    title: 'PulseTeamX',
    image: '/images/cards/pulse-team-x.webp',
    blurb: {
      en: 'An HR platform that helps teams track sentiment and prevent burnout early.',
      ua: 'HR-платформа, яка допомагає командам відстежувати настрої й вчасно запобігати вигоранню.',
    },
    lead: {
      en: 'PulseTeamX is an HR-tech SaaS platform designed to help teams surface how people are really feeling — before small issues turn into burnout, conflict, or resignations. We designed an intuitive, anonymous platform that makes it easy for companies to check in with their teams regularly, turning subjective gut feelings into clear, actionable insight.',
      ua: 'PulseTeamX — це HR-tech SaaS-платформа, яка допомагає побачити, як люди в команді почуваються насправді, перш ніж дрібні труднощі переростуть у вигорання, конфлікти чи звільнення. Ми спроєктували зрозумілу анонімну платформу, з якою компаніям легко регулярно дізнаватися про стан команд і перетворювати суб’єктивні відчуття на чіткі дані для дій.',
    },
    meta: {
      role: { en: 'Team Lead, UI/UX Designer', ua: 'Тімлідка, UI/UX дизайнерка' },
      team: { en: 'Team project', ua: 'Командний проєкт' },
      type: { en: 'SaaS platform', ua: 'SaaS-платформа' },
    },
    coverVideo: pulseCover, // відео замість обкладинки
    sections: pulseSections,
  },
  {
    slug: 'un-habitat',
    numeral: 'III',
    title: 'UN-Habitat',
    image: '/images/cards/un-habitat.webp',
    blurb: {
      en: 'A dashboard visualizing reconstruction and environmental risk data for transparent recovery planning.',
      ua: 'Дашборд, що візуалізує дані про відбудову й екологічні ризики для прозорого планування відновлення.',
    },
    lead: {
      en: 'This project was about developing a GIS-Based Recovery Dashboard for Borodianka hromada (Kyiv Oblast). The dashboard will visualize reconstruction and environmental risk data through clear, user-friendly maps and interfaces to support transparent recovery planning.',
      ua: 'Проєкт присвячено GIS-дашборду відновлення для Бородянської громади (Київська область). Дашборд візуалізуватиме дані про відбудову й екологічні ризики за допомогою зрозумілих, зручних мап та інтерфейсів, щоб підтримати прозоре планування відновлення.',
    },
    meta: {
      role: { en: 'UI/UX Designer', ua: 'UI/UX дизайнерка' },
      team: { en: 'Team project', ua: 'Командний проєкт' },
      type: { en: 'GIS-based dashboard', ua: 'GIS-дашборд' },
    },
    coverVideo: habitatCover,
    sections: habitatSections,
  },
]

export const findCase = (slug) => cases.find((c) => c.slug === slug)