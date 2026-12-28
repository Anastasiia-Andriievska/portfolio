// Секції кейсу PulseTeamX. Блоки малює components/case/CaseBlocks.jsx.
const img = '/images/cases/pulse'

export const pulseCover = {
  src: `${img}/overview.mp4`,
  poster: `${img}/overview-poster.webp`,
  width: 1920,
  height: 1080,
  label: {
    en: 'Tour of PulseTeamX: overview, signals, comments and team settings',
    ua: 'Огляд PulseTeamX: головний екран, сигнали, коментарі та налаштування команд',
  },
}

export const pulseSections = [
  {
    id: 'problem',
    title: { en: 'Problem', ua: 'Проблема' },
    blocks: [
      {
        type: 'text',
        text: {
          en: 'In hybrid and remote teams, signs of overload, burnout, and internal conflicts often remain unnoticed until the employee decides to resign. Traditional HR surveys are time-consuming, 1:1 meetings are deeply subjective, and the lack of strict anonymity blocks honest feedback.',
          ua: 'У гібридних і віддалених командах ознаки перевантаження, вигорання та внутрішніх конфліктів часто лишаються непоміченими, доки людина не вирішить звільнитися. Традиційні HR-опитування забирають багато часу, зустрічі 1:1 дуже суб’єктивні, а без справжньої анонімності чесного відгуку годі чекати.',
        },
      },
    ],
  },
  {
    id: 'research',
    title: { en: 'Research', ua: 'Дослідження' },
    blocks: [
      {
        type: 'text',
        text: {
          en: 'Before designing the screens, we conducted research to identify the main challenges faced by HR teams and company employees.',
          ua: 'Перш ніж проєктувати екрани, ми провели дослідження, щоб визначити головні труднощі HR-команд і працівників компаній.',
        },
      },
      {
        type: 'insights',
        items: [
          {
            art: 'silence',
            title: { en: 'Lack of Continuous Feedback', ua: 'Бракує постійного зворотного зв’язку' },
            text: {
              en: 'Employees don’t always have an easy way to regularly share how they feel, the challenges they face, or their overall work experience. As a result, important signals often go unnoticed.',
              ua: 'Працівники не завжди мають простий спосіб регулярно ділитися тим, як почуваються, з чим мають труднощі та як їм працюється. Тому важливі сигнали часто лишаються непоміченими.',
            },
          },
          {
            art: 'lens',
            title: { en: 'Limited Visibility into Team Wellbeing', ua: 'Стан команди видно лише частково' },
            text: {
              en: 'Managers struggle to gain a clear understanding of team engagement, motivation, and overall wellbeing without a centralized source of up-to-date insights.',
              ua: 'Без єдиного джерела актуальних даних керівникам важко зрозуміти, наскільки команда залучена, вмотивована та як вона загалом почувається.',
            },
          },
          {
            art: 'alarm',
            title: { en: 'Delayed Risk Detection', ua: 'Ризики помічають запізно' },
            text: {
              en: 'Workplace tension, burnout, and communication issues are often identified only after they begin affecting team performance and collaboration.',
              ua: 'Напруження, вигорання та проблеми в комунікації часто помічають лише тоді, коли вони вже впливають на результати й співпрацю команди.',
            },
          },
        ],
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
          en: 'Once we split the workload, we began building wireframes to align with the rest of the team, including developers and QA, on the product’s core logic. After getting sign-off, we transitioned into crafting the full UI design.',
          ua: 'Розподіливши роботу, ми взялися за вайрфрейми, щоб узгодити основну логіку продукту з рештою команди, зокрема з розробниками та тестувальниками. Після погодження ми перейшли до повного UI-дизайну.',
        },
      },
      {
        type: 'compare',
        width: 1440,
        height: 900,
        before: {
          src: `${img}/before.webp`,
          alt: {
            en: 'Grey wireframe of the dashboard with stress level cards and a weekly trend',
            ua: 'Сірий вайрфрейм дашборда з картками рівня стресу й тижневим трендом',
          },
        },
        after: {
          src: `${img}/after.webp`,
          alt: {
            en: 'Final design of the HR insights screen with signals, response charts and session time',
            ua: 'Фінальний дизайн екрана «Інсайти для HR» із сигналами, графіками реагування й тривалістю сесій',
          },
        },
      },
      {
        type: 'text',
        text: {
          en: 'We also designed two types of dashboards, one of which is built specifically for HR teams. It gives them full access to cross-functional metrics so they can easily track workflow optimization or spot emerging issues within a specific team.',
          ua: 'Ми також спроєктували два типи дашбордів. Один із них створений спеціально для HR-команд: він дає повний доступ до показників усіх команд, тож легко стежити за робочими процесами й помічати проблеми, які лише зароджуються в конкретній команді.',
        },
      },
      {
        type: 'video',
        src: `${img}/hr.mp4`,
        poster: `${img}/hr-poster.webp`,
        width: 1920,
        height: 1080,
        label: {
          en: 'HR dashboard: stress levels by team, workload, signals and anonymous comments',
          ua: 'Дашборд для HR: рівень стресу по командах, навантаженість, сигнали й анонімні коментарі',
        },
      },
      {
        type: 'text',
        text: {
          en: 'And a separate one for Team Leaders. Because we prioritize employee anonymity, team leads have limited access and can only track the overall state of their team.',
          ua: 'Інший — для тімлідів. Анонімність працівників для нас на першому місці, тому тімліди мають обмежений доступ і бачать лише загальний стан своєї команди.',
        },
      },
      {
        type: 'video',
        src: `${img}/team-lead.mp4`,
        poster: `${img}/team-lead-poster.webp`,
        width: 1920,
        height: 1080,
        label: {
          en: 'Team lead dashboard: overall team profile, workload and team radar',
          ua: 'Дашборд для тімліда: загальний профіль команди, навантаженість і радар команди',
        },
      },
    ],
  },
  {
    id: 'team',
    title: { en: 'Four suits, one pulse', ua: 'Чотири масті, один пульс' },
    blocks: [
      {
        type: 'text',
        text: {
          en: 'Our design team was four women. I was the Team Lead, working alongside a Co-Lead and two more UI/UX designers. Like the four suits of a tarot deck, we were strongest when all of us were on the table.',
          ua: 'Наша команда дизайну складалася з чотирьох дизайнерок. Я була тімлідкою, а поруч працювали Co-Lead і ще дві UI/UX дизайнерки. Як чотири масті в колоді таро, найсильнішими ми були тоді, коли на столі лежали всі.',
        },
      },
      {
        type: 'suits',
        items: [
          {
            suit: 'wands',
            role: { en: 'Team Lead', ua: 'Team Lead' },
            me: { en: 'That’s me', ua: 'Це я' },
            name: { en: 'Wands', ua: 'Жезли' },
            text: { en: 'spark and direction', ua: 'іскра й напрямок' },
          },
          {
            suit: 'swords',
            role: { en: 'Co-Lead', ua: 'Co-Lead' },
            name: { en: 'Swords', ua: 'Мечі' },
            text: { en: 'clarity and decisions', ua: 'ясність і рішення' },
          },
          {
            suit: 'cups',
            role: { en: 'UI/UX Designer', ua: 'UI/UX дизайнерка' },
            name: { en: 'Cups', ua: 'Кубки' },
            text: { en: 'empathy and intuition', ua: 'емпатія й інтуїція' },
          },
          {
            suit: 'pentacles',
            role: { en: 'UI/UX Designer', ua: 'UI/UX дизайнерка' },
            name: { en: 'Pentacles', ua: 'Пентаклі' },
            text: { en: 'craft and detail', ua: 'ремесло й деталі' },
          },
        ],
      },
    ],
  },
]
