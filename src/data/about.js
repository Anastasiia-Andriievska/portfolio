// Сторінка About. Усі тексти з CV. Поля { en, ua } перекладаються автоматично.
export const about = {
  title: { en: 'Hi, I’m Anastasiia', ua: 'Привіт, я Анастасія' },
  lead: {
    en: 'I’m a UI/UX and product designer with a degree in Computer Science. I turn research into clear interfaces and speak the same language as developers. I’ve built design systems at Volkswagen, designed a recovery dashboard as a United Nations volunteer, and co-founded my own product, Unexa.',
    ua: 'Я UI/UX та продуктова дизайнерка з дипломом із комп’ютерних наук. Перетворюю дослідження на зрозумілі інтерфейси й говорю з розробниками однією мовою. Створювала дизайн-системи у Volkswagen, проєктувала дашборд відбудови як волонтерка ООН і стала співзасновницею власного продукту, Unexa.',
  },
  facts: [
    { label: { en: 'Role', ua: 'Роль' }, value: { en: 'UI/UX and Product Designer', ua: 'UI/UX та продуктова дизайнерка' } },
    { label: { en: 'Now', ua: 'Зараз' }, value: { en: 'Unexa, Group107', ua: 'Unexa, Group107' } },
    { label: { en: 'Languages', ua: 'Мови' }, value: { en: 'English B2, Korean B1', ua: 'Англійська B2, корейська B1' } },
  ],
  card: { name: { en: 'The Empress', ua: 'Імператриця' }, text: { en: 'creativity and growth', ua: 'творчість і розвиток' } },

  // now: true — досі триває (зірка пульсує)
  experience: [
    {
      now: true,
      period: { en: 'July 2026 – Present', ua: 'Липень 2026 – зараз' },
      role: { en: 'Graphic Designer', ua: 'Графічна дизайнерка' },
      place: 'Group107',
      points: [
        { en: 'Design and build landing pages', ua: 'Проєктую й збираю лендинги' },
        { en: 'Create corporate presentations that follow brand guidelines', ua: 'Створюю корпоративні презентації за брендбуком' },
        { en: 'Produce social media visuals, AI-assisted video ads and print materials', ua: 'Роблю візуали для соцмереж, відеорекламу з допомогою ШІ та друковані матеріали' },
      ],
    },
    {
      now: true,
      period: { en: 'April 2026 – Present', ua: 'Квітень 2026 – зараз' },
      role: { en: 'Co-Founder and Product Designer', ua: 'Співзасновниця та продуктова дизайнерка' },
      place: 'Unexa',
      link: { to: '/projects/unexa', text: { en: 'See the case', ua: 'Дивитися кейс' } },
      points: [
        { en: 'Run user and market research that shapes the product', ua: 'Проводжу дослідження користувачів і ринку, на яких будується продукт' },
        { en: 'Designed the dashboard that compares university programs side by side', ua: 'Спроєктувала дашборд, який порівнює університетські програми поруч' },
        { en: 'Lead the database work in Supabase and draw the product illustrations', ua: 'Веду роботу з базою даних у Supabase і малюю ілюстрації продукту' },
      ],
    },
    {
      period: { en: 'Nov 2022 – Mar 2023', ua: 'Лист. 2022 – бер. 2023' },
      role: { en: 'UI/UX Designer, Intern', ua: 'UI/UX дизайнерка, стажування' },
      place: { en: 'Volkswagen AG, head office, Germany', ua: 'Volkswagen AG, головний офіс, Німеччина' },
      points: [
        { en: 'Developed scalable design systems and custom icon libraries', ua: 'Розробляла масштабовані дизайн-системи та власні бібліотеки іконок' },
        { en: 'Built interactive prototypes in Figma and Deon', ua: 'Створювала інтерактивні прототипи у Figma та Deon' },
        { en: 'Led user research and usability testing', ua: 'Вела дослідження користувачів і юзабіліті-тестування' },
      ],
    },
  ],

  leadership: [
    {
      period: { en: 'Apr – June 2026', ua: 'Квіт. – черв. 2026' },
      place: 'Kharkiv IT Cluster',
      role: { en: 'Team Lead, UI/UX Designer', ua: 'Тімлідка, UI/UX дизайнерка' },
      text: {
        en: 'Led a team of designers from concept to tested prototype and managed the timeline.',
        ua: 'Провела команду UI/UX дизайнерів від ідеї до протестованого прототипу й керувала термінами.',
      },
    },
    {
      period: { en: 'Nov 2025 – Jan 2026', ua: 'Лист. 2025 – січ. 2026' },
      place: { en: 'United Nations', ua: 'ООН' },
      role: { en: 'Visualization and Design Volunteer', ua: 'Волонтерка з візуалізації та дизайну' },
      text: {
        en: 'Designed the interface, icons and map legends for a GIS-based recovery dashboard, in two languages and with accessibility in mind.',
        ua: 'Спроєктувала інтерфейс, іконки й легенди мап для GIS-дашборда відбудови: двома мовами та з увагою до доступності.',
      },
    },
    {
      period: { en: 'Dec 2022 – Jul 2025', ua: 'Груд. 2022 – лип. 2025' },
      place: { en: 'AIESEC, Ukraine and Korea', ua: 'AIESEC, Україна та Корея' },
      role: { en: 'From local Vice President to Country Head', ua: 'Від локальної віцепрезидентки до керівниці напряму в країні' },
      text: {
        en: 'Headed the outgoing exchange department, built international partnerships and represented Korea at regional conferences.',
        ua: 'Очолювала напрям міжнародних обмінів, будувала партнерства й представляла Корею на регіональних конференціях.',
      },
    },
    {
      period: { en: 'Sep 2019 – Nov 2021', ua: 'Вер. 2019 – лист. 2021' },
      place: 'Board of European Students of Technology',
      role: { en: 'Graphic Designer, Design Lead', ua: 'Графічна дизайнерка, Design Lead' },
      text: {
        en: 'Led the design of 4 major events: brochures, banners, merch and social media.',
        ua: 'Керувала дизайном 4 великих подій: брошури, банери, мерч і соцмережі.',
      },
    },
  ],

  // Зліва направо, від першого до останнього
  education: [
    {
      period: '2018 – 2022',
      country: { en: 'Ukraine', ua: 'Україна' },
      place: { en: 'Vinnytsia National Technical University', ua: 'Вінницький національний технічний університет' },
      text: { en: 'Bachelor’s degree in Computer Science. Head of the faculty Student Union.', ua: 'Бакалаврка комп’ютерних наук. Голова студради факультету.' },
    },
    {
      period: '2022 – 2024',
      country: { en: 'Estonia', ua: 'Естонія' },
      place: 'kood/Jõhvi',
      text: { en: 'Software Engineering and UI/UX design. Student mentor.', ua: 'Програмна інженерія та UI/UX дизайн. Менторка студентів.' },
    },
    {
      period: '2024 – 2025',
      country: { en: 'South Korea', ua: 'Південна Корея' },
      place: { en: 'Chonnam National University', ua: 'Національний університет Чоннам' },
      text: { en: 'Korean language and Artificial Intelligence. Scholarship recipient.', ua: 'Корейська мова та штучний інтелект. Стипендіатка.' },
    },
  ],

  skills: [
    {
      title: { en: 'What I do', ua: 'Що я роблю' },
      items: [
        { en: 'UI/UX design', ua: 'UI/UX дизайн' },
        { en: 'Design systems', ua: 'Дизайн-системи' },
        { en: 'Prototyping', ua: 'Прототипування' },
        { en: 'User research', ua: 'Дослідження користувачів' },
        { en: 'Usability testing', ua: 'Юзабіліті-тестування' },
      ],
    },
    { title: { en: 'Design tools', ua: 'Інструменти дизайну' }, items: ['Figma', 'Photoshop', 'Illustrator', 'Affinity', 'CapCut'] },
    {
      title: { en: 'Code and AI', ua: 'Код і ШІ' },
      items: ['HTML', 'CSS', 'Claude', 'Gemini', 'Vibe coding', { en: 'AI images and video', ua: 'ШІ-зображення та відео' }],
    },
  ],

  // lit — яка частина місяця освітлена (0–1)
  languages: [
    { name: { en: 'Ukrainian', ua: 'Українська' }, level: { en: 'Native', ua: 'Рідна' }, lit: 1 },
    { name: { en: 'English', ua: 'Англійська' }, level: 'B2', lit: 0.76 },
    { name: { en: 'Korean', ua: 'Корейська' }, level: 'B1, TOPIK 3', lit: 0.5 },
    { name: { en: 'Polish', ua: 'Польська' }, level: 'A2', lit: 0.3 },
    { name: { en: 'German', ua: 'Німецька' }, level: 'A1', lit: 0.14 },
    { name: { en: 'Estonian', ua: 'Естонська' }, level: 'A1', lit: 0.14 },
  ],

  certificates: [
    { name: 'Web Designer', by: 'Genius Space', year: '2026' },
    { name: 'Google AI', by: 'Google', year: '2026' },
    { name: 'TOPIK II, level 3', by: 'NIIED, Korea', year: '2026' },
    { name: 'AI Essentials', by: 'Google', year: '2025' },
  ],

  next: {
    title: { en: 'The next card could be yours', ua: 'Наступна карта може бути вашою' },
    text: {
      en: 'Have a project or a role in mind? Let’s see what the cards say.',
      ua: 'Маєте проєкт або вакансію? Подивімося, що скажуть карти.',
    },
    linkedin: 'https://www.linkedin.com/in/anastasiia-andriievska-136244223/',
  },

  headings: {
    experience: { en: 'Experience', ua: 'Досвід' },
    leadership: { en: 'Volunteering and leadership', ua: 'Волонтерство й лідерство' },
    education: { en: 'Education', ua: 'Освіта' },
    skills: { en: 'Skills', ua: 'Навички' },
    languages: { en: 'Languages', ua: 'Мови' },
    certificates: { en: 'Certificates', ua: 'Сертифікати' },
    now: { en: 'Now', ua: 'Зараз' },
    projects: { en: 'See my projects', ua: 'Мої проєкти' },
    linkedin: { en: 'Message me on LinkedIn', ua: 'Написати в LinkedIn' },
  },
}
