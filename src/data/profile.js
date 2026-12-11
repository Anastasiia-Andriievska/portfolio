// Усе про тебе — в одному місці. Заміни плейсхолдери на справжні дані.
export const profile = {
  name: 'Anastasiia',
  role: 'Product / UI-UX Designer',
  tagline:
    'Проєктую інтерфейси, які легко зрозуміти з першого погляду. Люблю, коли за рішенням стоїть чітка причина.',

  contacts: {
    email: 'hello@example.com', // TODO: твоя пошта
    linkedin: 'https://www.linkedin.com/in/your-profile', // TODO
    behance: 'https://www.behance.net/your-profile', // TODO
  },

  photo: null, // наприклад '/images/about/photo.webp'
  cv: '/cv/Anastasiia-CV.pdf', // поклади файл у public/cv/

  story: [
    'TODO: 2–3 речення про те, як ти прийшла в дизайн: графічний дизайн, потім UI/UX.',
    'TODO: що тебе цікавить у продуктовому дизайні і яких проєктів шукаєш.',
  ],

  experience: [
    {
      period: '2025 — зараз',
      title: 'UI/UX & Graphic Designer',
      place: 'Group107 Digital (ФОП, Diia City)',
      text: 'Відеореклама, презентації та брендові матеріали.',
    },
    {
      period: 'Bootcamp',
      title: 'Team Lead, UI/UX',
      place: 'Kharkiv IT Cluster',
      text: 'Керувала дизайн-частиною командного проєкту.',
    },
  ],

  education: [
    {
      period: 'TODO',
      title: 'Bachelor, Computer Science',
      place: 'Vinnytsia National Technical University',
    },
    {
      period: 'TODO',
      title: 'Programming school',
      place: 'Kood/Jõhvi, Estonia',
    },
  ],

  // 3–5 сертифікатів
  certificates: [
    { title: 'TODO: назва сертифіката', issuer: 'TODO', year: '2025' },
  ],

  tools: ['Figma', 'Photoshop', 'Illustrator', 'After Effects', 'Miro', 'React (базово)'],
}
