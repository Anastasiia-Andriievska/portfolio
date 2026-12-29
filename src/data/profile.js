// Особисте. Поля виду { uk, en } перекладаються автоматично. Заміни TODO на справжній текст.
export const profile = {
  name: 'Anastasiia',
  initials: 'A',
  role: { uk: 'Product / UI-UX дизайнерка', en: 'Product / UI-UX Designer' },
  tagline: {
    uk: 'Проєктую інтерфейси, які легко зрозуміти з першого погляду. Люблю, коли за рішенням стоїть чітка причина.',
    en: 'I design interfaces that are clear at first glance. I like it when every decision has a reason behind it.',
  },

  available: true, // бейдж «available for work»
  timezone: 'Europe/Kyiv',

  contacts: {
    email: 'nast.and2001@gmail.com',
    linkedin: 'https://www.linkedin.com/in/anastasiia-andriievska-136244223/',
    behance: 'https://www.behance.net/your-profile', // TODO
  },

  photos: [null, null, null], // 2–3 фото: '/images/about/1.webp' ...
  cv: '/cv/Anastasiia-CV.pdf', // поклади файл у public/cv/

  story: {
    uk: [
      'TODO: 2–3 речення про те, як ти прийшла в дизайн: графічний дизайн, потім UI/UX.',
      'TODO: що тебе цікавить у продуктовому дизайні і яких проєктів шукаєш.',
    ],
    en: [
      'TODO: 2–3 sentences on how you got into design: graphic design first, then UI/UX.',
      "TODO: what interests you in product design and what kind of projects you're looking for.",
    ],
  },
}
