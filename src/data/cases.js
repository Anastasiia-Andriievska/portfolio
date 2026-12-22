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
      en: 'A platform that helps students explore and compare global art and design programs.',
      ua: 'Платформа, що допомагає студентам досліджувати й порівнювати світові програми з мистецтва та дизайну.',
    },
    meta: {
      role: { en: 'UI/UX design', ua: 'UI/UX дизайн' },
      team: { en: 'Team project', ua: 'Командний проєкт' },
      focus: { en: 'University comparison', ua: 'Порівняння університетів' },
      tools: { en: 'Figma', ua: 'Figma' },
    },
    cover: null, // '/images/cases/unexa/cover.webp'
    // Текст секцій: id з caseSections. null = показати плейсхолдер.
    // Можна рядок або масив абзаців, наприклад: { en: ['p1', 'p2'], ua: ['а1', 'а2'] }
    body: {
      overview: null,
      problem: null,
      process: null,
      solution: null,
      result: null,
      reflection: null,
    },
    slides: [null, null, null, null], // екрани для каруселі: '/images/cases/unexa/1.webp'
  },
  {
    slug: 'pulse-team-x',
    numeral: 'II',
    title: 'Pulse Team X',
    image: '/images/cards/pulse-team-x.webp',
    blurb: {
      en: 'An HR platform that helps teams track sentiment and prevent burnout early.',
      ua: 'HR-платформа, яка допомагає командам відстежувати настрої й вчасно запобігати вигоранню.',
    },
    lead: {
      en: 'An HR platform that helps teams track sentiment and prevent burnout early.',
      ua: 'HR-платформа, яка допомагає командам відстежувати настрої й вчасно запобігати вигоранню.',
    },
    meta: {
      role: { en: 'UI/UX design', ua: 'UI/UX дизайн' },
      team: { en: 'Team project', ua: 'Командний проєкт' }, // TODO
      focus: { en: 'Team sentiment', ua: 'Настрої в команді' }, // TODO
      tools: { en: 'Figma', ua: 'Figma' },
    },
    cover: null,
    body: { overview: null, problem: null, process: null, solution: null, result: null, reflection: null },
    slides: [null, null, null, null],
  },
  {
    slug: 'un-habitat',
    numeral: 'III',
    title: 'Un Habitat',
    image: '/images/cards/un-habitat.webp',
    blurb: {
      en: 'A dashboard visualizing reconstruction and environmental risk data for transparent recovery planning.',
      ua: 'Дашборд, що візуалізує дані про відбудову й екологічні ризики для прозорого планування відновлення.',
    },
    lead: {
      en: 'A dashboard visualizing reconstruction and environmental risk data for transparent recovery planning.',
      ua: 'Дашборд, що візуалізує дані про відбудову й екологічні ризики для прозорого планування відновлення.',
    },
    meta: {
      role: { en: 'UI/UX design', ua: 'UI/UX дизайн' },
      team: { en: 'Team project', ua: 'Командний проєкт' }, // TODO
      focus: { en: 'Data visualization', ua: 'Візуалізація даних' }, // TODO
      tools: { en: 'Figma', ua: 'Figma' },
    },
    cover: null,
    body: { overview: null, problem: null, process: null, solution: null, result: null, reflection: null },
    slides: [null, null, null, null],
  },
]

export const findCase = (slug) => cases.find((c) => c.slug === slug)