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
    ko: 'PulseTeamX 둘러보기: 개요, 시그널, 댓글, 팀 설정',
  },
}

export const pulseSections = [
  {
    id: 'problem',
    title: { en: 'Problem', ua: 'Проблема', ko: '문제' },
    blocks: [
      {
        type: 'text',
        text: {
          en: 'In hybrid and remote teams, signs of overload, burnout, and internal conflicts often remain unnoticed until the employee decides to resign. Traditional HR surveys are time-consuming, 1:1 meetings are deeply subjective, and the lack of strict anonymity blocks honest feedback.',
          ua: 'У гібридних і віддалених командах ознаки перевантаження, вигорання та внутрішніх конфліктів часто лишаються непоміченими, доки людина не вирішить звільнитися. Традиційні HR-опитування забирають багато часу, зустрічі 1:1 дуже суб’єктивні, а без справжньої анонімності чесного відгуку годі чекати.',
          ko: '하이브리드·원격 팀에서는 과로, 번아웃, 내부 갈등의 신호가 직원이 퇴사를 결심할 때까지 드러나지 않는 경우가 많습니다. 기존 HR 설문은 시간이 많이 걸리고, 1:1 면담은 매우 주관적이며, 익명성이 보장되지 않으면 솔직한 피드백을 받기 어렵습니다.',
        },
      },
    ],
  },
  {
    id: 'research',
    title: { en: 'Research', ua: 'Дослідження', ko: '리서치' },
    blocks: [
      {
        type: 'text',
        text: {
          en: 'Before designing the screens, we conducted research to identify the main challenges faced by HR teams and company employees.',
          ua: 'Перш ніж проєктувати екрани, ми провели дослідження, щоб визначити головні труднощі HR-команд і працівників компаній.',
          ko: '화면을 디자인하기 전에 HR 팀과 직원들이 겪는 주요 어려움을 파악하기 위해 리서치를 진행했습니다.',
        },
      },
      {
        type: 'insights',
        items: [
          {
            art: 'silence',
            title: { en: 'Lack of Continuous Feedback', ua: 'Бракує постійного зворотного зв’язку', ko: '지속적인 피드백의 부재' },
            text: {
              en: 'Employees don’t always have an easy way to regularly share how they feel, the challenges they face, or their overall work experience. As a result, important signals often go unnoticed.',
              ua: 'Працівники не завжди мають простий спосіб регулярно ділитися тим, як почуваються, з чим мають труднощі та як їм працюється. Тому важливі сигнали часто лишаються непоміченими.',
              ko: '직원들이 자신의 감정, 어려움, 업무 경험을 정기적으로 나눌 쉬운 방법이 늘 있는 것은 아닙니다. 그래서 중요한 신호를 놓치는 일이 많습니다.',
            },
          },
          {
            art: 'lens',
            title: { en: 'Limited Visibility into Team Wellbeing', ua: 'Стан команди видно лише частково', ko: '파악하기 어려운 팀의 상태' },
            text: {
              en: 'Managers struggle to gain a clear understanding of team engagement, motivation, and overall wellbeing without a centralized source of up-to-date insights.',
              ua: 'Без єдиного джерела актуальних даних керівникам важко зрозуміти, наскільки команда залучена, вмотивована та як вона загалом почувається.',
              ko: '최신 정보를 한곳에서 볼 수 없어 관리자가 팀의 몰입도, 동기, 전반적인 상태를 정확히 이해하기 어렵습니다.',
            },
          },
          {
            art: 'alarm',
            title: { en: 'Delayed Risk Detection', ua: 'Ризики помічають запізно', ko: '늦은 위험 감지' },
            text: {
              en: 'Workplace tension, burnout, and communication issues are often identified only after they begin affecting team performance and collaboration.',
              ua: 'Напруження, вигорання та проблеми в комунікації часто помічають лише тоді, коли вони вже впливають на результати й співпрацю команди.',
              ko: '직장 내 긴장, 번아웃, 소통 문제는 팀의 성과와 협업에 영향을 주기 시작한 뒤에야 발견되는 경우가 많습니다.',
            },
          },
        ],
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
          en: 'Once we split the workload, we began building wireframes to align with the rest of the team, including developers and QA, on the product’s core logic. After getting sign-off, we transitioned into crafting the full UI design.',
          ua: 'Розподіливши роботу, ми взялися за вайрфрейми, щоб узгодити основну логіку продукту з рештою команди, зокрема з розробниками та тестувальниками. Після погодження ми перейшли до повного UI-дизайну.',
          ko: '업무를 나눈 뒤 와이어프레임을 만들며 개발자와 QA를 포함한 팀 전체와 제품의 핵심 로직을 맞추었습니다. 승인을 받은 다음 전체 UI 디자인을 진행했습니다.',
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
            ko: '스트레스 수준 카드와 주간 추이가 있는 대시보드의 회색 와이어프레임',
          },
        },
        after: {
          src: `${img}/after.webp`,
          alt: {
            en: 'Final design of the HR insights screen with signals, response charts and session time',
            ua: 'Фінальний дизайн екрана «Інсайти для HR» із сигналами, графіками реагування й тривалістю сесій',
            ko: '시그널, 응답 차트, 세션 시간이 있는 HR 인사이트 화면의 최종 디자인',
          },
        },
      },
      {
        type: 'text',
        text: {
          en: 'We also designed two types of dashboards, one of which is built specifically for HR teams. It gives them full access to cross-functional metrics so they can easily track workflow optimization or spot emerging issues within a specific team.',
          ua: 'Ми також спроєктували два типи дашбордів. Один із них створений спеціально для HR-команд: він дає повний доступ до показників усіх команд, тож легко стежити за робочими процесами й помічати проблеми, які лише зароджуються в конкретній команді.',
          ko: '대시보드도 두 가지로 디자인했습니다. 하나는 HR 팀을 위한 것으로, 모든 팀의 지표를 볼 수 있어 업무 흐름의 개선을 추적하고 특정 팀에서 생기는 문제를 쉽게 발견할 수 있습니다.',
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
          ko: 'HR 대시보드: 팀별 스트레스 수준, 업무량, 시그널, 익명 댓글',
        },
      },
      {
        type: 'text',
        text: {
          en: 'And a separate one for Team Leaders. Because we prioritize employee anonymity, team leads have limited access and can only track the overall state of their team.',
          ua: 'Інший — для тімлідів. Анонімність працівників для нас на першому місці, тому тімліди мають обмежений доступ і бачать лише загальний стан своєї команди.',
          ko: '다른 하나는 팀 리더를 위한 것입니다. 직원의 익명성을 가장 중요하게 생각하기 때문에, 팀 리더는 제한된 권한으로 팀의 전반적인 상태만 확인할 수 있습니다.',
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
          ko: '팀 리더 대시보드: 팀 전체 프로필, 업무량, 팀 레이더',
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
          en: 'Our design team was four women. I was the Team Lead, working alongside a Co-Lead and two more UI/UX designers. Like the four suits of a tarot deck, we were strongest when all of us were on the table.',
          ua: 'Наша команда дизайну складалася з чотирьох дизайнерок. Я була тімлідкою, а поруч працювали Co-Lead і ще дві UI/UX дизайнерки. Як чотири масті в колоді таро, найсильнішими ми були тоді, коли на столі лежали всі.',
          ko: '디자인팀은 네 명의 여성으로 이루어졌습니다. 저는 팀 리드로서 공동 리드 한 명, UI/UX 디자이너 두 명과 함께 일했습니다. 타로의 네 가지 슈트처럼, 저희는 모두 함께 펼쳐졌을 때 가장 강했습니다.',
        },
      },
      {
        type: 'suits',
        items: [
          {
            suit: 'wands',
            role: { en: 'Team Lead', ua: 'Team Lead', ko: '팀 리드' },
            me: { en: 'That’s me', ua: 'Це я', ko: '저예요' },
            name: { en: 'Wands', ua: 'Жезли', ko: '완드' },
            text: { en: 'spark and direction', ua: 'іскра й напрямок', ko: '불꽃과 방향' },
          },
          {
            suit: 'swords',
            role: { en: 'Co-Lead', ua: 'Co-Lead', ko: '공동 리드' },
            name: { en: 'Swords', ua: 'Мечі', ko: '소드' },
            text: { en: 'clarity and decisions', ua: 'ясність і рішення', ko: '명확함과 결단' },
          },
          {
            suit: 'cups',
            role: { en: 'UI/UX Designer', ua: 'UI/UX дизайнерка', ko: 'UI/UX 디자이너' },
            name: { en: 'Cups', ua: 'Кубки', ko: '컵' },
            text: { en: 'empathy and intuition', ua: 'емпатія й інтуїція', ko: '공감과 직관' },
          },
          {
            suit: 'pentacles',
            role: { en: 'UI/UX Designer', ua: 'UI/UX дизайнерка', ko: 'UI/UX 디자이너' },
            name: { en: 'Pentacles', ua: 'Пентаклі', ko: '펜타클' },
            text: { en: 'craft and detail', ua: 'ремесло й деталі', ko: '솜씨와 디테일' },
          },
        ],
      },
    ],
  },
]
