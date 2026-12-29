// Секції кейсу Unexa. Кожна секція складається з блоків, які малює components/case/CaseBlocks.jsx.
// Типи блоків: text, stats, bars, compare, database, agent, video, orbit, insights, suits.
const img = '/images/cases/unexa'

export const unexaSections = [
  {
    id: 'problem',
    title: { en: 'Problem', ua: 'Проблема', ko: '문제' },
    blocks: [
      {
        type: 'text',
        text: {
          en: 'We built this out of a frustration we experienced firsthand: university websites are simply too hard to navigate. Crucial details are broken up across dozens of different pages, often left unupdated, and the answers students look for first, including tuition, scholarships, important timelines, and what studying there is truly like, end up being the most difficult to uncover.',
          ua: 'Unexa виросла з проблеми, яку ми відчули на собі: на сайтах університетів надто складно орієнтуватися. Важливі деталі розкидані по десятках сторінок і часто застарілі, а відповіді, які студенти шукають насамперед (вартість, стипендії, дедлайни й те, як там насправді навчатися), знайти найважче.',
          ko: 'Unexa는 저희가 직접 겪은 답답함에서 시작되었습니다. 대학 웹사이트는 원하는 정보를 찾기가 너무 어렵습니다. 중요한 내용은 수십 개의 페이지에 흩어져 있고 오래된 정보도 많습니다. 학비, 장학금, 주요 일정, 실제 학교생활처럼 학생들이 가장 먼저 알고 싶어 하는 답이 오히려 가장 찾기 어렵습니다.',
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
          en: "Prior to sketching out any interface, we wanted to listen directly to Unexa's target audience. We put together a Google Form exploring how prospective students research and pick universities, posted it on LinkedIn, and reviewed all the responses.",
          ua: 'Перш ніж малювати інтерфейс, ми хотіли почути саму аудиторію Unexa. Ми склали Google-форму про те, як майбутні студенти шукають і обирають університети, опублікували її в LinkedIn і опрацювали всі відповіді.',
          ko: '화면을 그리기 전에 Unexa 타깃 사용자의 목소리를 직접 듣고 싶었습니다. 예비 대학생이 대학을 어떻게 알아보고 선택하는지 묻는 Google 설문을 만들어 LinkedIn에 공유하고, 모든 응답을 분석했습니다.',
        },
      },
      {
        type: 'stats',
        items: [
          { value: 25, label: { en: 'responses in total', ua: 'відповідей загалом', ko: '전체 응답 수' } },
          { value: 17, label: { en: 'from potential users', ua: 'від потенційних користувачів', ko: '잠재 사용자 응답' } },
          { value: 60, suffix: '%', label: { en: 'interest in studying abroad', ua: 'хочуть навчатися за кордоном', ko: '해외 유학에 관심 있음' } },
          { value: 94, suffix: '%', label: { en: 'interest in an all-in-one platform', ua: 'хочуть мати все на одній платформі', ko: '올인원 플랫폼에 관심 있음' } },
        ],
      },
      {
        type: 'text',
        text: {
          en: 'When we asked what kind of university information people struggle to find the most, three key themes immediately emerged.',
          ua: 'Коли ми запитали, яку інформацію про університети знайти найважче, одразу проявилися три головні теми.',
          ko: '대학 정보 중 무엇이 가장 찾기 어려운지 물었더니 세 가지 주제가 뚜렷하게 드러났습니다.',
        },
      },
      {
        type: 'bars',
        items: [
          { value: 82, label: { en: 'Clear cost and scholarship info', ua: 'Зрозуміла вартість і стипендії', ko: '명확한 학비와 장학금 정보' } },
          { value: 71, label: { en: 'Real admission chances', ua: 'Реальні шанси на вступ', ko: '현실적인 합격 가능성' } },
          { value: 47, label: { en: 'Side-by-side comparison', ua: 'Порівняння поруч', ko: '한눈에 보는 비교' } },
        ],
      },
      {
        type: 'text',
        text: {
          en: 'That is exactly where Unexa steps in: straightforward pricing and financial aid information, a candid look at acceptance probabilities, and an effortless way to evaluate programs side by side, everything in one spot.',
          ua: 'Саме тут і допомагає Unexa: зрозуміла інформація про вартість і фінансову підтримку, чесний погляд на шанси вступу та просте порівняння програм поруч. Усе в одному місці.',
          ko: 'Unexa는 바로 이 문제를 해결합니다. 이해하기 쉬운 학비와 재정 지원 정보, 솔직한 합격 가능성, 간편한 프로그램 비교를 한곳에서 제공합니다.',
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
          en: 'We began by designing the initial screens in Figma alongside an AI-powered approach. Because of this, one of our main strengths is the university comparison feature.',
          ua: 'Ми почали з перших екранів у Figma, поєднавши їх із підходом на основі ШІ. Завдяки цьому порівняння університетів стало однією з наших головних переваг.',
          ko: '먼저 AI를 활용하며 Figma로 첫 화면을 디자인했습니다. 그 덕분에 대학 비교 기능은 Unexa의 가장 큰 강점 중 하나가 되었습니다.',
        },
      },
      {
        type: 'compare',
        width: 1908,
        height: 872,
        before: {
          src: `${img}/before.webp`,
          alt: {
            en: 'First version of the Unexa dashboard: a plain table with three universities',
            ua: 'Перша версія дашборда Unexa: проста таблиця з трьома університетами',
            ko: 'Unexa 대시보드의 첫 버전: 세 개 대학을 비교하는 단순한 표',
          },
        },
        after: {
          src: `${img}/after.webp`,
          alt: {
            en: 'Current Unexa dashboard: four programs with photos, a best match badge and highlighted advantages',
            ua: 'Поточний дашборд Unexa: чотири програми з фото, позначкою найкращого збігу й підсвіченими перевагами',
            ko: '현재 Unexa 대시보드: 사진이 있는 네 개 프로그램, 최적 매칭 배지, 강조된 장점',
          },
        },
      },
      {
        type: 'text',
        text: {
          en: 'Once the initial screens were ready, we faced an obvious question: where would the university data come from without a database? To solve this, we integrated Supabase and seeded it with a baseline number of universities to support further development.',
          ua: 'Коли перші екрани були готові, постало очевидне запитання: звідки братимуться дані про університети без бази даних? Ми підключили Supabase і наповнили її першими університетами, щоб рухатися далі.',
          ko: '첫 화면이 완성되자 당연한 질문이 생겼습니다. 데이터베이스 없이 대학 데이터를 어디서 가져올까? 저희는 Supabase를 연결하고 첫 대학 데이터를 넣어 개발을 이어 갔습니다.',
        },
      },
      { type: 'database' },
      {
        type: 'text',
        text: {
          en: 'However, we were adding universities manually and only had around 20 of them. That led to the next question: how could we quickly add universities along with all the information we needed? We found a solution by building our own custom agent to handle this problem. Thanks to that, our database now includes over 250 universities worldwide.',
          ua: 'Але ми додавали університети вручну, і їх було лише близько 20. Звідси наступне запитання: як швидко додавати університети з усією потрібною інформацією? Ми розробили для цього власного агента. Завдяки йому в нашій базі вже понад 250 університетів з усього світу.',
          ko: '하지만 대학을 하나씩 직접 추가하다 보니 20곳 정도에 그쳤습니다. 그래서 다음 질문이 이어졌습니다. 필요한 정보를 모두 담아 대학을 빠르게 추가하려면 어떻게 해야 할까? 저희는 이를 위한 자체 에이전트를 만들었고, 이제 데이터베이스에는 전 세계 250개가 넘는 대학이 있습니다.',
        },
      },
      { type: 'agent' },
      {
        type: 'text',
        text: {
          en: 'Every user also has a profile of their own. It keeps all saved universities in one place, so a promising option never gets lost between browser tabs.',
          ua: 'Кожен користувач також має власний профіль. У ньому зібрані всі збережені університети, тож цікавий варіант не загубиться серед вкладок браузера.',
          ko: '모든 사용자에게는 자신만의 프로필도 있습니다. 저장한 대학이 한곳에 모여 있어, 마음에 드는 학교를 수많은 브라우저 탭 사이에서 잃어버릴 일이 없습니다.',
        },
      },
      {
        type: 'text',
        text: {
          en: 'Plans change, and recommendations change with them. Users can update their answers at any time: what they want to study, where, at which level, in which language, and on what budget. Programs that fit are then marked “For you” on the Home page.',
          ua: 'Плани змінюються, а разом із ними й рекомендації. Свої відповіді можна оновити будь-коли: що вивчати, де, на якому рівні, якою мовою та з яким бюджетом. Програми, які підходять, отримують на головній позначку «For you».',
          ko: '계획이 바뀌면 추천도 함께 바뀝니다. 전공, 지역, 학위 과정, 수업 언어, 예산에 대한 답변을 언제든 수정할 수 있습니다. 조건에 맞는 프로그램은 홈 화면에 “For you”로 표시됩니다.',
        },
      },
      {
        type: 'video',
        src: `${img}/profile.mp4`,
        poster: `${img}/profile-poster.webp`,
        width: 1600,
        height: 730,
        label: {
          en: 'Screen recording: a user opens their profile with a saved university and updates their study preferences',
          ua: 'Запис екрана: користувачка відкриває профіль зі збереженим університетом і змінює свої вподобання',
          ko: '화면 녹화: 사용자가 저장한 대학이 있는 프로필을 열고 학업 선호 조건을 수정하는 모습',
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
          en: 'Unexa is made by Kateryna and me. Our tools circle around us: an idea leaves the centre, becomes code, goes live, and comes back to us as the next question.',
          ua: 'Unexa створюємо ми з Катериною. Наші інструменти кружляють навколо нас: ідея вилітає з центру, стає кодом, виходить у світ і повертається до нас наступним запитанням.',
          ko: 'Unexa는 카테리나와 제가 함께 만듭니다. 저희가 쓰는 도구는 저희 주위를 돕니다. 아이디어는 중심에서 출발해 코드가 되고, 세상에 나갔다가 다음 질문이 되어 돌아옵니다.',
        },
      },
      {
        type: 'orbit',
        people: [
          {
            name: { en: 'Me', ua: 'Я', ko: '나' },
            text: {
              en: 'I design the screens in Figma and decide how each of them should work and feel.',
              ua: 'Проєктую екрани у Figma й вирішую, як кожен із них має працювати та відчуватися.',
              ko: 'Figma로 화면을 디자인하고, 각 화면이 어떻게 작동하고 어떤 느낌을 줄지 결정합니다.',
            },
          },
          {
            name: { en: 'Kateryna', ua: 'Катерина', ko: '카테리나' },
            text: {
              en: 'Together we shape ideas, question each other’s decisions and test every new version.',
              ua: 'Разом ми формуємо ідеї, ставимо під сумнів рішення одна одної й тестуємо кожну нову версію.',
              ko: '함께 아이디어를 다듬고, 서로의 결정에 질문을 던지고, 새 버전을 매번 테스트합니다.',
            },
          },
        ],
        // Планети за порядком на орбіті
        tools: [
          {
            icon: 'sun',
            name: 'Claude',
            text: {
              en: 'Brings our sketches and descriptions to life as working code.',
              ua: 'Оживляє наші ескізи й описи, перетворюючи їх на робочий код.',
              ko: '저희의 스케치와 설명을 실제로 작동하는 코드로 만들어 줍니다.',
            },
          },
          {
            icon: 'branch',
            name: 'GitHub',
            text: {
              en: 'Remembers every version, so we are free to experiment.',
              ua: 'Пам’ятає кожну версію, тож ми можемо сміливо експериментувати.',
              ko: '모든 버전을 기억해 주기 때문에 마음껏 실험할 수 있습니다.',
            },
          },
          {
            icon: 'planet',
            name: 'Vercel',
            text: {
              en: 'Launches each update, and we explore it the way our users do.',
              ua: 'Запускає кожне оновлення, і ми досліджуємо його очима користувачів.',
              ko: '업데이트를 배포해 주면, 저희는 사용자의 눈으로 살펴봅니다.',
            },
          },
          {
            icon: 'database',
            name: 'Supabase',
            text: {
              en: 'Holds our universe of universities and feeds it to every screen.',
              ua: 'Зберігає наш всесвіт університетів і наповнює ним кожен екран.',
              ko: '대학 데이터의 우주를 담아 모든 화면에 전달합니다.',
            },
          },
        ],
      },
    ],
  },
]
