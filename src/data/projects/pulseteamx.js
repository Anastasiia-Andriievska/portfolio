// Кейс 1. Один файл = один кейс. Поля { uk, en } перекладаються автоматично.
// status: 'published' | 'coming-soon'
export default {
  slug: 'pulseteamx',
  title: 'PulseTeamX',
  status: 'published',
  summary: {
    uk: 'TODO: одне речення про продукт і проблему, яку ти вирішувала.',
    en: 'TODO: one sentence about the product and the problem you solved.',
  },
  year: '2025',
  role: { uk: 'UI/UX', en: 'UI/UX' },
  isTeamProject: true,
  myContribution: {
    uk: 'TODO: що саме робила ти (дослідження, user flow, UI-кіт, прототип...).',
    en: 'TODO: what exactly you did (research, user flow, UI kit, prototype...).',
  },
  cover: null, // '/images/projects/pulseteamx/cover.webp'

  card: { numeral: 'I', name: { uk: 'Зірка', en: 'The Star' }, symbol: 'star' },

  sections: {
    context: { uk: 'TODO: що за проєкт, для кого, обмеження і терміни.', en: 'TODO: what the project is, for whom, constraints and timeline.' },
    role: { uk: 'TODO: твоя роль і склад команди.', en: 'TODO: your role and the team.' },
    problem: { uk: 'TODO: яка проблема користувача чи бізнесу.', en: 'TODO: the user or business problem.' },
    process: {
      uk: ['TODO: дослідження', 'TODO: user flow і структура', 'TODO: wireframes і прототип', 'TODO: тестування'],
      en: ['TODO: research', 'TODO: user flow and structure', 'TODO: wireframes and prototype', 'TODO: testing'],
    },
    solution: { uk: 'TODO: ключові рішення і чому саме так.', en: 'TODO: key decisions and why.' },
    result: { uk: 'TODO: цифри або що змінилося.', en: 'TODO: numbers or what changed.' },
  },
}
