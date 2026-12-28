// Секції кейсу Unexa. Кожна секція складається з блоків, які малює components/case/CaseBlocks.jsx.
// Типи блоків: text, stats, bars, compare, database, agent, video, orbit, insights, suits.
const img = '/images/cases/unexa'

export const unexaSections = [
  {
    id: 'problem',
    title: { en: 'Problem', ua: 'Проблема' },
    blocks: [
      {
        type: 'text',
        text: {
          en: 'We built this out of a frustration we experienced firsthand: university websites are simply too hard to navigate. Crucial details are broken up across dozens of different pages, often left unupdated, and the answers students look for first, including tuition, scholarships, important timelines, and what studying there is truly like, end up being the most difficult to uncover.',
          ua: 'Unexa виросла з проблеми, яку ми відчули на собі: на сайтах університетів надто складно орієнтуватися. Важливі деталі розкидані по десятках сторінок і часто застарілі, а відповіді, які студенти шукають насамперед (вартість, стипендії, дедлайни й те, як там насправді навчатися), знайти найважче.',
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
          en: "Prior to sketching out any interface, we wanted to listen directly to Unexa's target audience. We put together a Google Form exploring how prospective students research and pick universities, posted it on LinkedIn, and reviewed all the responses.",
          ua: 'Перш ніж малювати інтерфейс, ми хотіли почути саму аудиторію Unexa. Ми склали Google-форму про те, як майбутні студенти шукають і обирають університети, опублікували її в LinkedIn і опрацювали всі відповіді.',
        },
      },
      {
        type: 'stats',
        items: [
          { value: 25, label: { en: 'responses in total', ua: 'відповідей загалом' } },
          { value: 17, label: { en: 'from potential users', ua: 'від потенційних користувачів' } },
          { value: 60, suffix: '%', label: { en: 'interest in studying abroad', ua: 'хочуть навчатися за кордоном' } },
          { value: 94, suffix: '%', label: { en: 'interest in an all-in-one platform', ua: 'хочуть мати все на одній платформі' } },
        ],
      },
      {
        type: 'text',
        text: {
          en: 'When we asked what kind of university information people struggle to find the most, three key themes immediately emerged.',
          ua: 'Коли ми запитали, яку інформацію про університети знайти найважче, одразу проявилися три головні теми.',
        },
      },
      {
        type: 'bars',
        items: [
          { value: 82, label: { en: 'Clear cost and scholarship info', ua: 'Зрозуміла вартість і стипендії' } },
          { value: 71, label: { en: 'Real admission chances', ua: 'Реальні шанси на вступ' } },
          { value: 47, label: { en: 'Side-by-side comparison', ua: 'Порівняння поруч' } },
        ],
      },
      {
        type: 'text',
        text: {
          en: 'That is exactly where Unexa steps in: straightforward pricing and financial aid information, a candid look at acceptance probabilities, and an effortless way to evaluate programs side by side, everything in one spot.',
          ua: 'Саме тут і допомагає Unexa: зрозуміла інформація про вартість і фінансову підтримку, чесний погляд на шанси вступу та просте порівняння програм поруч. Усе в одному місці.',
        },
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
          en: 'We began by designing the initial screens in Figma alongside an AI-powered approach. Because of this, one of our main strengths is the university comparison feature.',
          ua: 'Ми почали з перших екранів у Figma, поєднавши їх із підходом на основі ШІ. Завдяки цьому порівняння університетів стало однією з наших головних переваг.',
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
          },
        },
        after: {
          src: `${img}/after.webp`,
          alt: {
            en: 'Current Unexa dashboard: four programs with photos, a best match badge and highlighted advantages',
            ua: 'Поточний дашборд Unexa: чотири програми з фото, позначкою найкращого збігу й підсвіченими перевагами',
          },
        },
      },
      {
        type: 'text',
        text: {
          en: 'Once the initial screens were ready, we faced an obvious question: where would the university data come from without a database? To solve this, we integrated Supabase and seeded it with a baseline number of universities to support further development.',
          ua: 'Коли перші екрани були готові, постало очевидне запитання: звідки братимуться дані про університети без бази даних? Ми підключили Supabase і наповнили її першими університетами, щоб рухатися далі.',
        },
      },
      { type: 'database' },
      {
        type: 'text',
        text: {
          en: 'However, we were adding universities manually and only had around 20 of them. That led to the next question: how could we quickly add universities along with all the information we needed? We found a solution by building our own custom agent to handle this problem. Thanks to that, our database now includes over 250 universities worldwide.',
          ua: 'Але ми додавали університети вручну, і їх було лише близько 20. Звідси наступне запитання: як швидко додавати університети з усією потрібною інформацією? Ми розробили для цього власного агента. Завдяки йому в нашій базі вже понад 250 університетів з усього світу.',
        },
      },
      { type: 'agent' },
    ],
  },
  {
    id: 'profile',
    title: { en: 'Personal profile', ua: 'Особистий профіль' },
    blocks: [
      {
        type: 'text',
        text: {
          en: 'Every user also has a profile of their own. It keeps all saved universities in one place, so a promising option never gets lost between browser tabs.',
          ua: 'Кожен користувач також має власний профіль. У ньому зібрані всі збережені університети, тож цікавий варіант не загубиться серед вкладок браузера.',
        },
      },
      {
        type: 'text',
        text: {
          en: 'Plans change, and recommendations change with them. Users can update their answers at any time: what they want to study, where, at which level, in which language, and on what budget. Programs that fit are then marked “For you” on the Home page.',
          ua: 'Плани змінюються, а разом із ними й рекомендації. Свої відповіді можна оновити будь-коли: що вивчати, де, на якому рівні, якою мовою та з яким бюджетом. Програми, які підходять, отримують на головній позначку «For you».',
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
        },
      },
    ],
  },
  {
    id: 'team',
    title: { en: 'Two moons, one orbit', ua: 'Два місяці, одна орбіта' },
    blocks: [
      {
        type: 'text',
        text: {
          en: 'Unexa is made by Kateryna and me. Our tools circle around us: an idea leaves the centre, becomes code, goes live, and comes back to us as the next question.',
          ua: 'Unexa створюємо ми з Катериною. Наші інструменти кружляють навколо нас: ідея вилітає з центру, стає кодом, виходить у світ і повертається до нас наступним запитанням.',
        },
      },
      {
        type: 'orbit',
        people: [
          {
            name: { en: 'Me', ua: 'Я' },
            text: {
              en: 'I design the screens in Figma and decide how each of them should work and feel.',
              ua: 'Проєктую екрани у Figma й вирішую, як кожен із них має працювати та відчуватися.',
            },
          },
          {
            name: { en: 'Kateryna', ua: 'Катерина' },
            text: {
              en: 'Together we shape ideas, question each other’s decisions and test every new version.',
              ua: 'Разом ми формуємо ідеї, ставимо під сумнів рішення одна одної й тестуємо кожну нову версію.',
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
            },
          },
          {
            icon: 'branch',
            name: 'GitHub',
            text: {
              en: 'Remembers every version, so we are free to experiment.',
              ua: 'Пам’ятає кожну версію, тож ми можемо сміливо експериментувати.',
            },
          },
          {
            icon: 'planet',
            name: 'Vercel',
            text: {
              en: 'Launches each update, and we explore it the way our users do.',
              ua: 'Запускає кожне оновлення, і ми досліджуємо його очима користувачів.',
            },
          },
          {
            icon: 'database',
            name: 'Supabase',
            text: {
              en: 'Holds our universe of universities and feeds it to every screen.',
              ua: 'Зберігає наш всесвіт університетів і наповнює ним кожен екран.',
            },
          },
        ],
      },
    ],
  },
]
