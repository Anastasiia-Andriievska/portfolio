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
    about: { en: 'You are a creator: an idea in your hands quickly turns into something real.', ua: 'Ви творець: ідея у ваших руках швидко стає чимось справжнім.' },
    plus: { en: 'initiative, a way with words, quick learning', ua: 'ініціатива, дар слова, швидке навчання' },
    minus: { en: 'taking on too much and doubting yourself', ua: 'братися за все одразу й сумніватися в собі' },
  },
  2: {
    about: { en: 'You notice what others miss and sense people without words.', ua: 'Ви помічаєте те, що інші пропускають, і відчуваєте людей без слів.' },
    plus: { en: 'intuition, tact, the ability to keep secrets', ua: 'інтуїція, тактовність, уміння берегти таємниці' },
    minus: { en: 'keeping your feelings hidden and staying silent for too long', ua: 'ховати почуття й надто довго мовчати' },
  },
  3: {
    about: { en: 'You bring care and beauty. People and ideas grow next to you.', ua: 'Ви несете турботу й красу. Поруч із вами ростуть і люди, і ідеї.' },
    plus: { en: 'creativity, warmth, a sense of beauty', ua: 'творчість, тепло, відчуття прекрасного' },
    minus: { en: 'controlling loved ones and forgetting about yourself', ua: 'контролювати близьких і забувати про себе' },
  },
  4: {
    about: { en: 'You are a support for others: where there was chaos, you build order.', ua: 'Ви опора для інших: там, де був хаос, ви будуєте порядок.' },
    plus: { en: 'responsibility, strategy, leadership', ua: 'відповідальність, стратегія, лідерство' },
    minus: { en: 'being too strict and finding it hard to ask for help', ua: 'зайва суворість і небажання просити про допомогу' },
  },
  5: {
    about: { en: 'You are a teacher at heart: you gather knowledge and explain it simply.', ua: 'Ви вчитель за покликанням: збираєте знання й пояснюєте їх просто.' },
    plus: { en: 'wisdom, fairness, loyalty to values', ua: 'мудрість, порядність, вірність цінностям' },
    minus: { en: 'lecturing others and clinging to the rules', ua: 'повчати інших і триматися правил понад усе' },
  },
  6: {
    about: { en: 'You live by the heart. Relationships and harmony matter most to you.', ua: 'Ви живете серцем. Найважливіше для вас це стосунки й гармонія.' },
    plus: { en: 'charm, sincerity, a talent for bringing people together', ua: 'чарівність, щирість, талант об’єднувати людей' },
    minus: { en: 'trying to please everyone and putting off choices', ua: 'прагнути подобатися всім і відкладати вибір' },
  },
  7: {
    about: { en: 'You are made for movement: you see a goal and go for it.', ua: 'Ви створені для руху: бачите ціль і йдете до неї.' },
    plus: { en: 'determination, energy, courage', ua: 'цілеспрямованість, енергія, сміливість' },
    minus: { en: 'rushing and forgetting to rest', ua: 'поспішати й забувати про відпочинок' },
  },
  8: {
    about: { en: 'You feel where the truth is and look for balance in everything.', ua: 'Ви відчуваєте, де правда, і в усьому шукаєте рівновагу.' },
    plus: { en: 'honesty, clear thinking, objectivity', ua: 'чесність, ясний розум, об’єктивність' },
    minus: { en: 'judging too harshly, yourself included', ua: 'судити надто суворо, зокрема й себе' },
  },
  9: {
    about: { en: 'You go deep. Silence gives you the answers others look for in noise.', ua: 'Ви йдете вглиб. Тиша дає вам відповіді, які інші шукають у шумі.' },
    plus: { en: 'wisdom, focus, independence', ua: 'мудрість, зосередженість, самостійність' },
    minus: { en: 'closing off from people and carrying everything alone', ua: 'закриватися від людей і нести все наодинці' },
  },
  10: {
    about: { en: 'You are lucky when you trust the flow. Change works in your favour.', ua: 'Вам щастить, коли ви довіряєте потоку. Зміни працюють на вас.' },
    plus: { en: 'optimism, flexibility, a feel for the right moment', ua: 'оптимізм, гнучкість, чуття слушної миті' },
    minus: { en: 'waiting for luck instead of taking a step', ua: 'чекати на удачу замість того, щоб зробити крок' },
  },
  11: {
    about: { en: 'You have a huge supply of energy and a gentle inner power.', ua: 'У вас величезний запас енергії та м’яка внутрішня сила.' },
    plus: { en: 'endurance, passion for work, courage', ua: 'витривалість, захопленість справою, відвага' },
    minus: { en: 'working until you burn out and pushing too hard', ua: 'працювати до виснаження й надто тиснути' },
  },
  12: {
    about: { en: 'You see the world from an unusual angle and find unexpected solutions.', ua: 'Ви бачите світ під незвичним кутом і знаходите неочікувані рішення.' },
    plus: { en: 'empathy, creative thinking, kindness', ua: 'емпатія, творче мислення, доброта' },
    minus: { en: 'sacrificing yourself for others and getting stuck', ua: 'жертвувати собою заради інших і зависати на місці' },
  },
  13: {
    about: { en: 'You are not afraid to start over. Every change makes you stronger.', ua: 'Ви не боїтеся починати спочатку. Кожна зміна робить вас сильнішими.' },
    plus: { en: 'the ability to let go, courage, fast renewal', ua: 'уміння відпускати, сміливість, швидке оновлення' },
    minus: { en: 'cutting ties too sharply and living in constant rush', ua: 'рвати зв’язки надто різко й жити в постійній гонитві' },
  },
  14: {
    about: { en: 'You bring calm. You know how to combine what seems incompatible.', ua: 'Ви приносите спокій. Умієте поєднати те, що здається несумісним.' },
    plus: { en: 'patience, a sense of measure, sensitivity', ua: 'терпіння, відчуття міри, чуйність' },
    minus: { en: 'swinging between extremes and keeping emotions in', ua: 'кидатися в крайнощі й тримати емоції в собі' },
  },
  15: {
    about: { en: 'You have magnetism. You see people’s weak spots and hidden motives.', ua: 'Ви маєте магнетизм. Бачите слабкі місця й приховані мотиви людей.' },
    plus: { en: 'charisma, insight, ambition', ua: 'харизма, проникливість, амбітність' },
    minus: { en: 'temptations and the wish to control others', ua: 'спокуси й бажання керувати іншими' },
  },
  16: {
    about: { en: 'You break what no longer works and build something stronger instead.', ua: 'Ви ламаєте те, що вже не працює, і будуєте міцніше.' },
    plus: { en: 'resilience, honesty, the strength to rebuild', ua: 'стійкість, прямота, сила відбудовувати' },
    minus: { en: 'bottled-up anger and fear of losing control', ua: 'накопичений гнів і страх утратити контроль' },
  },
  17: {
    about: { en: 'You are here to shine: your talent inspires others.', ua: 'Ви тут, щоб сяяти: ваш талант надихає інших.' },
    plus: { en: 'talent, imagination, faith in the best', ua: 'талант, уява, віра в краще' },
    minus: { en: 'hiding your gift or waiting for applause', ua: 'ховати свій дар або чекати на оплески' },
  },
  18: {
    about: { en: 'You have a rich inner world. Your thoughts and images easily come to life.', ua: 'У вас багатий внутрішній світ. Ваші думки й образи легко оживають.' },
    plus: { en: 'imagination, intuition, depth', ua: 'фантазія, інтуїція, глибина' },
    minus: { en: 'anxiety and fears you have made up', ua: 'тривога й вигадані страхи' },
  },
  19: {
    about: { en: 'You warm everyone around you. People come to you for light and energy.', ua: 'Ви зігріваєте всіх довкола. До вас ідуть по світло й енергію.' },
    plus: { en: 'generosity, joy, natural leadership', ua: 'щедрість, радість, природне лідерство' },
    minus: { en: 'wanting to be the centre of everything', ua: 'бажання бути в центрі всього' },
  },
  20: {
    about: { en: 'You connect generations: family and roots give you strength.', ua: 'Ви поєднуєте покоління: рід і коріння дають вам силу.' },
    plus: { en: 'intuition, a sense of calling, the gift of uniting', ua: 'інтуїція, відчуття покликання, дар об’єднувати' },
    minus: { en: 'old grudges and judging loved ones', ua: 'давні образи й осуд близьких' },
  },
  21: {
    about: { en: 'You think big. Borders, languages and distances don’t stop you.', ua: 'Ви мислите широко. Кордони, мови й відстані вас не спиняють.' },
    plus: { en: 'openness, tolerance, a global view', ua: 'відкритість, толерантність, широкий погляд' },
    minus: { en: 'closing yourself off in a small familiar world', ua: 'замикатися в маленькому звичному світі' },
  },
  22: {
    about: { en: 'You are a free soul. You find your own road and walk it lightly.', ua: 'Ви вільна душа. Знаходите власну дорогу і йдете нею легко.' },
    plus: { en: 'freedom, spontaneity, openness to new things', ua: 'свобода, спонтанність, відкритість новому' },
    minus: { en: 'running from responsibility and leaving things unfinished', ua: 'тікати від відповідальності й кидати справи на півдорозі' },
  },
}
