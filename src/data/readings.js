// 22 карти для Playground. Тексти написані заздалегідь, жодного вводу від користувача.
const symbols = ['star', 'sun', 'moon', 'eye', 'wheel', 'key', 'heart']

const raw = [
  ['0', 'The Fool', 'Блазень', 'A new beginning. Take the first step without waiting for a perfect plan.', 'Новий початок. Зроби перший крок, не чекаючи ідеального плану.'],
  ['I', 'The Magician', 'Маг', 'You already have every tool you need. Time to put them together.', 'У тебе вже є всі інструменти. Час зібрати їх разом.'],
  ['II', 'The High Priestess', 'Верховна жриця', 'Listen to your intuition: the answer is already there, just not said out loud yet.', 'Слухай інтуїцію: відповідь уже є, просто ще не проговорена.'],
  ['III', 'The Empress', 'Імператриця', 'A generous time for creativity. Give your ideas room to grow.', 'Щедрий період для творчості. Дай ідеям час рости.'],
  ['IV', 'The Emperor', 'Імператор', 'Structure and boundaries will help you finish what you started.', 'Структура й межі допоможуть завершити задумане.'],
  ['V', 'The Hierophant', 'Ієрофант', 'Learn from those who walked this path, then find your own way.', 'Вчись у тих, хто пройшов цей шлях, а потім знайди власний.'],
  ['VI', 'The Lovers', 'Закохані', 'Choose by your values, not by habit.', 'Обирай за цінностями, а не за звичкою.'],
  ['VII', 'The Chariot', 'Колісниця', 'Keep your course. Moving forward counts even when the road is not straight.', 'Тримай курс. Рух уперед важливий, навіть якщо шлях не прямий.'],
  ['VIII', 'Strength', 'Сила', 'Gentle persistence beats pressure.', 'М’яка наполегливість сильніша за тиск.'],
  ['IX', 'The Hermit', 'Відлюдник', 'Quiet and focus. One deep project is worth ten rushed ones.', 'Тиша й фокус. Один глибокий проєкт вартий десяти поспіхом.'],
  ['X', 'Wheel of Fortune', 'Колесо фортуни', 'Cycles turn. Be ready when the opportunity arrives.', 'Цикли змінюються. Будь готова, коли прийде нагода.'],
  ['XI', 'Justice', 'Справедливість', 'An honest look at what works and what does not.', 'Чесний погляд на те, що працює, а що ні.'],
  ['XII', 'The Hanged Man', 'Повішений', 'Look at the problem from the other side.', 'Подивись на задачу з іншого боку.'],
  ['XIII', 'Death', 'Смерть', 'An ending clears space. Let go of what is outdated.', 'Завершення розчищає місце. Відпусти застаріле.'],
  ['XIV', 'Temperance', 'Помірність', 'Balance between work and rest gives the best result.', 'Баланс між роботою й відпочинком дає найкращий результат.'],
  ['XV', 'The Devil', 'Диявол', 'Notice the habits that keep you in place.', 'Помічай звички, що тримають тебе на місці.'],
  ['XVI', 'The Tower', 'Вежа', 'A sudden change of plan. It will turn out more useful than it looks.', 'Раптова зміна плану. Вона виявиться кориснішою, ніж здається.'],
  ['XVII', 'The Star', 'Зірка', 'Hope and clarity. Move toward what inspires you.', 'Надія й ясність. Рухайся до того, що надихає.'],
  ['XVIII', 'The Moon', 'Місяць', 'Not everything is visible yet. Check your assumptions before acting.', 'Не все ще видно. Перевір припущення, перш ніж діяти.'],
  ['XIX', 'The Sun', 'Сонце', 'Success and joy. Show your work to the world.', 'Успіх і радість. Покажи свою роботу світові.'],
  ['XX', 'Judgement', 'Суд', 'Time to take stock and level up: send that application.', 'Час підбити підсумки й піднятися на рівень вище: відправ ту заявку.'],
  ['XXI', 'The World', 'Світ', 'A cycle completes. You are ready for the next scale.', 'Цикл завершується. Ти готова до наступного масштабу.'],
]

export const readings = raw.map(([numeral, en, uk, textEn, textUk], i) => ({
  id: i,
  card: { numeral, name: { uk, en }, symbol: symbols[i % symbols.length] },
  text: { uk: textUk, en: textEn },
}))
