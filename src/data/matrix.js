// «Моя карта»: центральне число матриці долі та характеристика за ним.

const digits = (n) => [...String(n)].reduce((sum, d) => sum + Number(d), 0)
// Арканів 22, тому більше число згортаємо: додаємо його цифри
const fold = (n) => (n > 22 ? fold(digits(n)) : n)

// Чотири кути матриці (день, місяць, рік, їхня сума) і центр: сума всіх чотирьох
export function matrixOf(day, month, year) {
  const d = fold(day)
  const m = fold(month)
  const y = fold(digits(year))
  const sum = fold(d + m + y)
  return { day: d, month: m, year: y, sum, center: fold(d + m + y + sum) }
}

// Чи існує така дата і чи вона не в майбутньому
export function isBirthDate(day, month, year) {
  const date = new Date(year, month - 1, day)
  return year >= 1900 && date.getMonth() === month - 1 && date.getDate() === day && date <= new Date()
}

// Ключ: номер аркана в матриці (Блазень тут 22). about: головне, plus: сильні сторони, minus: на що зважати
export const portraits = {
  1: {
    about: { en: 'You are a creator: an idea in your hands quickly turns into something real.', ua: 'Ви творець: ідея у ваших руках швидко стає чимось справжнім.', ko: '당신은 창조자예요. 당신의 손에서 아이디어는 금세 현실이 돼요.' },
    plus: { en: 'initiative, a way with words, quick learning', ua: 'ініціатива, дар слова, швидке навчання', ko: '주도성, 말솜씨, 빠른 배움' },
    minus: { en: 'taking on too much and doubting yourself', ua: 'братися за все одразу й сумніватися в собі', ko: '한꺼번에 너무 많은 일을 맡고 자신을 의심하는 것' },
  },
  2: {
    about: { en: 'You notice what others miss and sense people without words.', ua: 'Ви помічаєте те, що інші пропускають, і відчуваєте людей без слів.', ko: '남들이 놓치는 것을 알아차리고, 말하지 않아도 사람의 마음을 느껴요.' },
    plus: { en: 'intuition, tact, the ability to keep secrets', ua: 'інтуїція, тактовність, уміння берегти таємниці', ko: '직관, 배려, 비밀을 지키는 능력' },
    minus: { en: 'keeping your feelings hidden and staying silent for too long', ua: 'ховати почуття й надто довго мовчати', ko: '감정을 숨기고 너무 오래 침묵하는 것' },
  },
  3: {
    about: { en: 'You bring care and beauty. People and ideas grow next to you.', ua: 'Ви несете турботу й красу. Поруч із вами ростуть і люди, і ідеї.', ko: '당신은 보살핌과 아름다움을 전해요. 곁에 있으면 사람도 아이디어도 자라요.' },
    plus: { en: 'creativity, warmth, a sense of beauty', ua: 'творчість, тепло, відчуття прекрасного', ko: '창의성, 따뜻함, 미적 감각' },
    minus: { en: 'controlling loved ones and forgetting about yourself', ua: 'контролювати близьких і забувати про себе', ko: '사랑하는 사람을 통제하고 자신을 잊는 것' },
  },
  4: {
    about: { en: 'You are a support for others: where there was chaos, you build order.', ua: 'Ви опора для інших: там, де був хаос, ви будуєте порядок.', ko: '당신은 다른 사람들의 버팀목이에요. 혼란이 있던 곳에 질서를 세워요.' },
    plus: { en: 'responsibility, strategy, leadership', ua: 'відповідальність, стратегія, лідерство', ko: '책임감, 전략, 리더십' },
    minus: { en: 'being too strict and finding it hard to ask for help', ua: 'зайва суворість і небажання просити про допомогу', ko: '지나치게 엄격하고 도움을 청하기 어려워하는 것' },
  },
  5: {
    about: { en: 'You are a teacher at heart: you gather knowledge and explain it simply.', ua: 'Ви вчитель за покликанням: збираєте знання й пояснюєте їх просто.', ko: '당신은 타고난 스승이에요. 지식을 모아 쉽게 설명해요.' },
    plus: { en: 'wisdom, fairness, loyalty to values', ua: 'мудрість, порядність, вірність цінностям', ko: '지혜, 공정함, 가치에 대한 신의' },
    minus: { en: 'lecturing others and clinging to the rules', ua: 'повчати інших і триматися правил понад усе', ko: '남을 가르치려 들고 규칙에 매달리는 것' },
  },
  6: {
    about: { en: 'You live by the heart. Relationships and harmony matter most to you.', ua: 'Ви живете серцем. Найважливіше для вас це стосунки й гармонія.', ko: '당신은 마음으로 살아가요. 관계와 조화를 가장 소중하게 여겨요.' },
    plus: { en: 'charm, sincerity, a talent for bringing people together', ua: 'чарівність, щирість, талант об’єднувати людей', ko: '매력, 진심, 사람을 이어 주는 재능' },
    minus: { en: 'trying to please everyone and putting off choices', ua: 'прагнути подобатися всім і відкладати вибір', ko: '모두에게 잘 보이려 하고 선택을 미루는 것' },
  },
  7: {
    about: { en: 'You are made for movement: you see a goal and go for it.', ua: 'Ви створені для руху: бачите ціль і йдете до неї.', ko: '당신은 움직이기 위해 태어났어요. 목표가 보이면 곧장 나아가요.' },
    plus: { en: 'determination, energy, courage', ua: 'цілеспрямованість, енергія, сміливість', ko: '결단력, 에너지, 용기' },
    minus: { en: 'rushing and forgetting to rest', ua: 'поспішати й забувати про відпочинок', ko: '서두르느라 쉬는 것을 잊는 것' },
  },
  8: {
    about: { en: 'You feel where the truth is and look for balance in everything.', ua: 'Ви відчуваєте, де правда, і в усьому шукаєте рівновагу.', ko: '당신은 진실이 어디에 있는지 느끼고, 모든 일에서 균형을 찾아요.' },
    plus: { en: 'honesty, clear thinking, objectivity', ua: 'чесність, ясний розум, об’єктивність', ko: '정직함, 명료한 사고, 객관성' },
    minus: { en: 'judging too harshly, yourself included', ua: 'судити надто суворо, зокрема й себе', ko: '자신을 포함해 너무 엄하게 판단하는 것' },
  },
  9: {
    about: { en: 'You go deep. Silence gives you the answers others look for in noise.', ua: 'Ви йдете вглиб. Тиша дає вам відповіді, які інші шукають у шумі.', ko: '당신은 깊이 들어가요. 남들이 소음 속에서 찾는 답을 고요함 속에서 얻어요.' },
    plus: { en: 'wisdom, focus, independence', ua: 'мудрість, зосередженість, самостійність', ko: '지혜, 집중력, 독립심' },
    minus: { en: 'closing off from people and carrying everything alone', ua: 'закриватися від людей і нести все наодинці', ko: '사람들에게 마음을 닫고 모든 것을 혼자 짊어지는 것' },
  },
  10: {
    about: { en: 'You are lucky when you trust the flow. Change works in your favour.', ua: 'Вам щастить, коли ви довіряєте потоку. Зміни працюють на вас.', ko: '흐름을 믿을 때 행운이 따라요. 변화는 당신의 편이에요.' },
    plus: { en: 'optimism, flexibility, a feel for the right moment', ua: 'оптимізм, гнучкість, чуття слушної миті', ko: '낙관, 유연함, 알맞은 때를 아는 감각' },
    minus: { en: 'waiting for luck instead of taking a step', ua: 'чекати на удачу замість того, щоб зробити крок', ko: '한 걸음 내딛는 대신 행운만 기다리는 것' },
  },
  11: {
    about: { en: 'You have a huge supply of energy and a gentle inner power.', ua: 'У вас величезний запас енергії та м’яка внутрішня сила.', ko: '당신에게는 엄청난 에너지와 부드러운 내면의 힘이 있어요.' },
    plus: { en: 'endurance, passion for work, courage', ua: 'витривалість, захопленість справою, відвага', ko: '인내력, 일에 대한 열정, 용기' },
    minus: { en: 'working until you burn out and pushing too hard', ua: 'працювати до виснаження й надто тиснути', ko: '지칠 때까지 일하고 지나치게 밀어붙이는 것' },
  },
  12: {
    about: { en: 'You see the world from an unusual angle and find unexpected solutions.', ua: 'Ви бачите світ під незвичним кутом і знаходите неочікувані рішення.', ko: '당신은 남다른 시선으로 세상을 보고 뜻밖의 해결책을 찾아내요.' },
    plus: { en: 'empathy, creative thinking, kindness', ua: 'емпатія, творче мислення, доброта', ko: '공감, 창의적 사고, 친절함' },
    minus: { en: 'sacrificing yourself for others and getting stuck', ua: 'жертвувати собою заради інших і зависати на місці', ko: '남을 위해 자신을 희생하고 제자리에 머무는 것' },
  },
  13: {
    about: { en: 'You are not afraid to start over. Every change makes you stronger.', ua: 'Ви не боїтеся починати спочатку. Кожна зміна робить вас сильнішими.', ko: '당신은 다시 시작하는 것을 두려워하지 않아요. 변화할 때마다 더 강해져요.' },
    plus: { en: 'the ability to let go, courage, fast renewal', ua: 'уміння відпускати, сміливість, швидке оновлення', ko: '놓아줄 줄 아는 능력, 용기, 빠른 회복' },
    minus: { en: 'cutting ties too sharply and living in constant rush', ua: 'рвати зв’язки надто різко й жити в постійній гонитві', ko: '관계를 너무 단칼에 끊고 늘 쫓기듯 사는 것' },
  },
  14: {
    about: { en: 'You bring calm. You know how to combine what seems incompatible.', ua: 'Ви приносите спокій. Умієте поєднати те, що здається несумісним.', ko: '당신은 평온함을 가져다줘요. 어울리지 않을 것 같은 것들도 조화롭게 이어요.' },
    plus: { en: 'patience, a sense of measure, sensitivity', ua: 'терпіння, відчуття міри, чуйність', ko: '인내심, 절제, 섬세함' },
    minus: { en: 'swinging between extremes and keeping emotions in', ua: 'кидатися в крайнощі й тримати емоції в собі', ko: '극단을 오가고 감정을 속에 담아 두는 것' },
  },
  15: {
    about: { en: 'You have magnetism. You see people’s weak spots and hidden motives.', ua: 'Ви маєте магнетизм. Бачите слабкі місця й приховані мотиви людей.', ko: '당신에게는 끌어당기는 힘이 있어요. 사람들의 약점과 숨은 의도를 꿰뚫어 봐요.' },
    plus: { en: 'charisma, insight, ambition', ua: 'харизма, проникливість, амбітність', ko: '카리스마, 통찰력, 야망' },
    minus: { en: 'temptations and the wish to control others', ua: 'спокуси й бажання керувати іншими', ko: '유혹, 그리고 남을 통제하려는 마음' },
  },
  16: {
    about: { en: 'You break what no longer works and build something stronger instead.', ua: 'Ви ламаєте те, що вже не працює, і будуєте міцніше.', ko: '더는 통하지 않는 것을 허물고 그 자리에 더 튼튼한 것을 세워요.' },
    plus: { en: 'resilience, honesty, the strength to rebuild', ua: 'стійкість, прямота, сила відбудовувати', ko: '회복력, 솔직함, 다시 세우는 힘' },
    minus: { en: 'bottled-up anger and fear of losing control', ua: 'накопичений гнів і страх утратити контроль', ko: '쌓아 둔 분노와 통제력을 잃을까 하는 두려움' },
  },
  17: {
    about: { en: 'You are here to shine: your talent inspires others.', ua: 'Ви тут, щоб сяяти: ваш талант надихає інших.', ko: '당신은 빛나기 위해 이곳에 있어요. 당신의 재능은 다른 사람에게 영감을 줘요.' },
    plus: { en: 'talent, imagination, faith in the best', ua: 'талант, уява, віра в краще', ko: '재능, 상상력, 최선에 대한 믿음' },
    minus: { en: 'hiding your gift or waiting for applause', ua: 'ховати свій дар або чекати на оплески', ko: '재능을 숨기거나 박수만 기다리는 것' },
  },
  18: {
    about: { en: 'You have a rich inner world. Your thoughts and images easily come to life.', ua: 'У вас багатий внутрішній світ. Ваші думки й образи легко оживають.', ko: '당신의 내면세계는 풍요로워요. 생각과 이미지가 쉽게 살아나요.' },
    plus: { en: 'imagination, intuition, depth', ua: 'фантазія, інтуїція, глибина', ko: '상상력, 직관, 깊이' },
    minus: { en: 'anxiety and fears you have made up', ua: 'тривога й вигадані страхи', ko: '불안, 그리고 스스로 만들어 낸 두려움' },
  },
  19: {
    about: { en: 'You warm everyone around you. People come to you for light and energy.', ua: 'Ви зігріваєте всіх довкола. До вас ідуть по світло й енергію.', ko: '당신은 주위 사람들을 따뜻하게 해요. 사람들은 빛과 에너지를 찾아 당신에게 와요.' },
    plus: { en: 'generosity, joy, natural leadership', ua: 'щедрість, радість, природне лідерство', ko: '너그러움, 기쁨, 타고난 리더십' },
    minus: { en: 'wanting to be the centre of everything', ua: 'бажання бути в центрі всього', ko: '모든 것의 중심이 되고 싶어 하는 것' },
  },
  20: {
    about: { en: 'You connect generations: family and roots give you strength.', ua: 'Ви поєднуєте покоління: рід і коріння дають вам силу.', ko: '당신은 세대를 이어요. 가족과 뿌리가 당신에게 힘을 줘요.' },
    plus: { en: 'intuition, a sense of calling, the gift of uniting', ua: 'інтуїція, відчуття покликання, дар об’єднувати', ko: '직관, 소명 의식, 하나로 묶는 재능' },
    minus: { en: 'old grudges and judging loved ones', ua: 'давні образи й осуд близьких', ko: '오래된 원망과 가까운 사람을 판단하는 것' },
  },
  21: {
    about: { en: 'You think big. Borders, languages and distances don’t stop you.', ua: 'Ви мислите широко. Кордони, мови й відстані вас не спиняють.', ko: '당신은 크게 생각해요. 국경도 언어도 거리도 당신을 막지 못해요.' },
    plus: { en: 'openness, tolerance, a global view', ua: 'відкритість, толерантність, широкий погляд', ko: '개방성, 포용력, 넓은 시야' },
    minus: { en: 'closing yourself off in a small familiar world', ua: 'замикатися в маленькому звичному світі', ko: '작고 익숙한 세계에 자신을 가두는 것' },
  },
  22: {
    about: { en: 'You are a free soul. You find your own road and walk it lightly.', ua: 'Ви вільна душа. Знаходите власну дорогу і йдете нею легко.', ko: '당신은 자유로운 영혼이에요. 나만의 길을 찾아 가볍게 걸어가요.' },
    plus: { en: 'freedom, spontaneity, openness to new things', ua: 'свобода, спонтанність, відкритість новому', ko: '자유로움, 즉흥성, 새로움을 향한 열린 마음' },
    minus: { en: 'running from responsibility and leaving things unfinished', ua: 'тікати від відповідальності й кидати справи на півдорозі', ko: '책임을 피하고 일을 끝맺지 않는 것' },
  },
}
