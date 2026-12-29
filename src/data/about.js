// Сторінка About. Усі тексти з CV. Поля { en, ua, ko } перекладаються автоматично.
export const about = {
  title: { en: 'Hi, I’m Anastasiia', ua: 'Привіт, я Анастасія', ko: '안녕하세요, 아나스타시아' },
  lead: {
    en: 'I’m a UI/UX, graphic and product designer with a degree in Computer Science. I turn research into clear interfaces and speak the same language as developers.',
    ua: 'Я UI/UX, графічна та продуктова дизайнерка з дипломом із комп’ютерних наук. Перетворюю дослідження на зрозумілі інтерфейси й говорю з розробниками однією мовою.',
    ko: '컴퓨터공학을 전공한 UI/UX, 그래픽 및 프로덕트 디자이너다. 리서치를 명확한 인터페이스로 바꾸고, 개발자와 같은 언어로 소통한다.',
  },
  card: { name: { en: 'The Empress', ua: 'Імператриця', ko: '여황제' }, text: { en: 'creativity and growth', ua: 'творчість і розвиток', ko: '창의성과 성장' } },

  experience: [
    {
      period: { en: 'July 2026 – Present', ua: 'Липень 2026 – зараз', ko: '2026년 7월 – 현재' },
      role: { en: 'Graphic Designer', ua: 'Графічна дизайнерка', ko: '그래픽 디자이너' },
      place: 'Group107',
      points: [
        { en: 'Design and build landing pages', ua: 'Проєктую й збираю лендинги', ko: '랜딩 페이지 디자인 및 제작' },
        { en: 'Create corporate presentations that follow brand guidelines', ua: 'Створюю корпоративні презентації за брендбуком', ko: '브랜드 가이드라인에 맞춘 기업 프레젠테이션 제작' },
        { en: 'Produce social media visuals, AI-assisted video ads and print materials', ua: 'Роблю візуали для соцмереж, відеорекламу з допомогою ШІ та друковані матеріали', ko: '소셜 미디어 비주얼, AI를 활용한 영상 광고, 인쇄물 제작' },
      ],
    },
    {
      period: { en: 'April 2026 – Present', ua: 'Квітень 2026 – зараз', ko: '2026년 4월 – 현재' },
      role: { en: 'Co-Founder and Product Designer', ua: 'Співзасновниця та продуктова дизайнерка', ko: '공동 창업자, 프로덕트 디자이너' },
      place: 'Unexa',
      link: '/projects/unexa',
      points: [
        { en: 'Run user and market research that shapes the product', ua: 'Проводжу дослідження користувачів і ринку, на яких будується продукт', ko: '제품의 방향을 정하는 사용자 및 시장 리서치 진행' },
        { en: 'Designed the dashboard that compares university programs side by side', ua: 'Спроєктувала дашборд, який порівнює університетські програми поруч', ko: '대학 프로그램을 나란히 비교하는 대시보드 디자인' },
        { en: 'Lead the database work in Supabase and draw the product illustrations', ua: 'Веду роботу з базою даних у Supabase і малюю ілюстрації продукту', ko: 'Supabase 데이터베이스 작업 주도 및 제품 일러스트 제작' },
      ],
    },
    {
      period: { en: 'Nov 2022 – Mar 2023', ua: 'Лист. 2022 – бер. 2023', ko: '2022년 11월 – 2023년 3월' },
      role: { en: 'UI/UX Designer, Intern', ua: 'UI/UX дизайнерка, стажування', ko: 'UI/UX 디자이너 인턴' },
      place: { en: 'Volkswagen AG, head office, Germany', ua: 'Volkswagen AG, головний офіс, Німеччина', ko: '폭스바겐 본사, 독일' },
      points: [
        { en: 'Developed scalable design systems and custom icon libraries', ua: 'Розробляла масштабовані дизайн-системи та власні бібліотеки іконок', ko: '확장 가능한 디자인 시스템과 맞춤 아이콘 라이브러리 개발' },
        { en: 'Built interactive prototypes in Figma and Deon', ua: 'Створювала інтерактивні прототипи у Figma та Deon', ko: 'Figma와 Deon으로 인터랙티브 프로토타입 제작' },
        { en: 'Led user research and usability testing', ua: 'Вела дослідження користувачів і юзабіліті-тестування', ko: '사용자 리서치와 사용성 테스트 주도' },
      ],
    },
  ],

  leadership: [
    {
      period: { en: 'Apr – June 2026', ua: 'Квіт. – черв. 2026', ko: '2026년 4월 – 6월' },
      place: 'Kharkiv IT Cluster',
      link: '/projects/pulse-team-x',
      role: { en: 'Team Lead, UI/UX Designer', ua: 'Тімлід, UI/UX дизайнерка', ko: '팀 리드, UI/UX 디자이너' },
      text: {
        en: 'Led a team of designers from concept to tested prototype and managed the timeline.',
        ua: 'Провела команду UI/UX дизайнерів від ідеї до протестованого прототипу й керувала термінами.',
        ko: '디자이너 팀을 이끌어 콘셉트부터 테스트를 마친 프로토타입까지 완성하고 일정을 관리했다.',
      },
    },
    {
      period: { en: 'Nov 2025 – Jan 2026', ua: 'Лист. 2025 – січ. 2026', ko: '2025년 11월 – 2026년 1월' },
      place: { en: 'United Nations', ua: 'ООН', ko: '유엔(UN)' },
      link: '/projects/un-habitat',
      role: { en: 'Visualization and Design Volunteer', ua: 'Волонтерка з візуалізації та дизайну', ko: '시각화 및 디자인 봉사자' },
      text: {
        en: 'Designed the interface, icons and map legends for a GIS-based recovery dashboard, in two languages and with accessibility in mind.',
        ua: 'Спроєктувала інтерфейс, іконки й легенди мап для GIS-дашборда відбудови: двома мовами та з увагою до доступності.',
        ko: 'GIS 기반 복구 대시보드의 인터페이스, 아이콘, 지도 범례를 접근성을 고려해 두 가지 언어로 디자인했다.',
      },
    },
    {
      period: { en: 'Dec 2022 – Jul 2025', ua: 'Груд. 2022 – лип. 2025', ko: '2022년 12월 – 2025년 7월' },
      place: { en: 'AIESEC, Ukraine and Korea', ua: 'AIESEC, Україна та Корея', ko: 'AIESEC 우크라이나·한국' },
      role: { en: 'From local Vice President to Country Head', ua: 'Від локальної віцепрезидентки до керівниці напряму в країні', ko: '지역 부회장에서 국가 총괄까지' },
      text: {
        en: 'Headed the outgoing exchange department, built international partnerships and represented Korea at regional conferences.',
        ua: 'Очолювала напрям міжнародних обмінів, будувала партнерства й представляла Корею на регіональних конференціях.',
        ko: '해외 파견 교류 부서를 총괄하고, 국제 파트너십을 구축했으며, 지역 콘퍼런스에서 한국을 대표했다.',
      },
    },
    {
      period: { en: 'Sep 2019 – Nov 2021', ua: 'Вер. 2019 – лист. 2021', ko: '2019년 9월 – 2021년 11월' },
      place: 'Board of European Students of Technology',
      role: { en: 'Graphic Designer, Design Lead', ua: 'Графічна дизайнерка, Design Lead', ko: '그래픽 디자이너, 디자인 리드' },
      text: {
        en: 'Led the design of 4 major events: brochures, banners, merch and social media.',
        ua: 'Керувала дизайном 4 великих подій: брошури, банери, мерч і соцмережі.',
        ko: '대형 행사 4건의 브로슈어, 배너, 굿즈, 소셜 미디어 디자인을 이끌었다.',
      },
    },
  ],

  // Зліва направо, від першого до останнього
  education: [
    {
      period: '2018 – 2022',
      country: { en: 'Ukraine', ua: 'Україна', ko: '우크라이나' },
      place: { en: 'Vinnytsia National Technical University', ua: 'Вінницький національний технічний університет', ko: '빈니차 국립공과대학교' },
      text: { en: 'Bachelor’s degree in Computer Science. Head of Students Trade Union.', ua: 'Бакалаврка комп’ютерних наук. Голова Профспілки студентів факультету.', ko: '컴퓨터공학 학사. 단과대학 학생 노동조합 위원장.' },
    },
    {
      period: '2022 – 2024',
      country: { en: 'Estonia', ua: 'Естонія', ko: '에스토니아' },
      place: 'kood/Jõhvi',
      text: { en: 'Software Engineering and UI/UX design. Student mentor.', ua: 'Програмна інженерія та UI/UX дизайн. Менторка студентів.', ko: '소프트웨어 엔지니어링 및 UI/UX 디자인. 학생 멘토.' },
    },
    {
      period: '2024 – 2025',
      country: { en: 'South Korea', ua: 'Південна Корея', ko: '대한민국' },
      place: { en: 'Chonnam National University', ua: 'Національний університет Чоннам', ko: '전남대학교' },
      text: { en: 'Korean language and Artificial Intelligence. Scholarship recipient.', ua: 'Корейська мова та штучний інтелект. Стипендіатка.', ko: '한국어 및 인공지능. 장학생.' },
    },
  ],

  // lit — яка частина місяця освітлена (0–1)
  languages: [
    { name: { en: 'Ukrainian', ua: 'Українська', ko: '우크라이나어' }, level: { en: 'Native', ua: 'Рідна', ko: '모국어' }, lit: 1 },
    { name: { en: 'English', ua: 'Англійська', ko: '영어' }, level: 'B2', lit: 0.76 },
    { name: { en: 'Korean', ua: 'Корейська', ko: '한국어' }, level: { en: 'B1, TOPIK 3', ua: 'B1, TOPIK 3', ko: 'TOPIK 3급' }, lit: 0.5 },
    { name: { en: 'Polish', ua: 'Польська', ko: '폴란드어' }, level: 'A2', lit: 0.3 },
    { name: { en: 'German', ua: 'Німецька', ko: '독일어' }, level: 'A1', lit: 0.14 },
    { name: { en: 'Estonian', ua: 'Естонська', ko: '에스토니아어' }, level: 'A1', lit: 0.14 },
  ],

  certificates: [
    { name: 'Web Designer', by: 'Genius Space', year: '2026' },
    { name: 'Google AI', by: 'Google', year: '2026' },
    { name: 'TOPIK II, level 3', by: 'NIIED, Korea', year: '2026' },
    { name: 'AI Essentials', by: 'Google', year: '2025' },
  ],

  headings: {
    experience: { en: 'Experience', ua: 'Досвід', ko: '경력' },
    leadership: { en: 'Volunteering and leadership', ua: 'Волонтерство й лідерство', ko: '봉사 및 리더십' },
    education: { en: 'Education', ua: 'Освіта', ko: '학력' },
    languages: { en: 'Languages', ua: 'Мови', ko: '언어' },
    certificates: { en: 'Certificates', ua: 'Сертифікати', ko: '자격증' },
    project: { en: 'See the project', ua: 'Дивитися проєкт', ko: '프로젝트 보기' },
  },
}
