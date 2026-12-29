// Старші аркани для сторінки Prediction. Малюнок карти: /images/arcana/{slug}.webp,
// жива версія: /images/arcana/{slug}.mp4 (петля 7 с; .webp = її перший кадр).
// Порядок важливий: номер у списку = номер аркана (VIII Справедливість, XI Сила, як у матриці долі).
// Замість малюнка можна дати власний файл у полі art ({ video, poster }).
export const arcana = [
  { slug: 'fool', numeral: '0', name: { en: 'The Fool', ua: 'Блазень' }, text: { en: 'A new beginning is close. Take the first step without waiting for a perfect plan.', ua: 'Новий початок уже близько. Зробіть перший крок, не чекаючи ідеального плану.' } },
  { slug: 'magician', numeral: 'I', name: { en: 'The Magician', ua: 'Маг' }, text: { en: 'You already have every tool you need. It’s time to put them together.', ua: 'У вас уже є всі потрібні інструменти. Час зібрати їх разом.' } },
  { slug: 'high-priestess', numeral: 'II', name: { en: 'The High Priestess', ua: 'Верховна жриця' }, text: { en: 'Trust your intuition. You know the answer, you just haven’t said it out loud yet.', ua: 'Довіртеся інтуїції. Ви вже знаєте відповідь, просто ще не сказали її вголос.' } },
  { slug: 'empress', numeral: 'III', name: { en: 'The Empress', ua: 'Імператриця' }, text: { en: 'A generous time for creativity. Give your ideas room to grow.', ua: 'Щедрий час для творчості. Дайте своїм ідеям місце, щоб рости.' }, art: { video: '/images/about/empress.mp4', poster: '/images/about/empress.webp' } },
  { slug: 'emperor', numeral: 'IV', name: { en: 'The Emperor', ua: 'Імператор' }, text: { en: 'Structure and clear boundaries will help you finish what you started.', ua: 'Порядок і чіткі межі допоможуть завершити розпочате.' } },
  { slug: 'hierophant', numeral: 'V', name: { en: 'The Hierophant', ua: 'Ієрофант' }, text: { en: 'Learn from those who have walked this path, then find your own way.', ua: 'Повчіться в тих, хто вже пройшов цей шлях, а потім знайдіть власний.' } },
  { slug: 'lovers', numeral: 'VI', name: { en: 'The Lovers', ua: 'Закохані' }, text: { en: 'An important choice is ahead. Follow your values, not your habits.', ua: 'Попереду важливий вибір. Довіртеся цінностям, а не звичкам.' } },
  { slug: 'chariot', numeral: 'VII', name: { en: 'The Chariot', ua: 'Колісниця' }, text: { en: 'Stay on course. You are moving forward, even if the road isn’t straight.', ua: 'Тримайте курс. Ви рухаєтеся вперед, навіть якщо дорога не пряма.' } },
  { slug: 'justice', numeral: 'VIII', name: { en: 'Justice', ua: 'Справедливість' }, text: { en: 'Take an honest look at what works and what doesn’t. The decision will be easy.', ua: 'Чесно погляньте на те, що працює, а що ні. Рішення стане очевидним.' } },
  { slug: 'hermit', numeral: 'IX', name: { en: 'The Hermit', ua: 'Відлюдник' }, text: { en: 'Choose quiet and focus. One deep project is worth ten rushed ones.', ua: 'Оберіть тишу й фокус. Одна глибока справа варта десяти поспіхом.' } },
  { slug: 'wheel-of-fortune', numeral: 'X', name: { en: 'Wheel of Fortune', ua: 'Колесо фортуни' }, text: { en: 'Luck is turning your way. Keep your eyes open for the right moment.', ua: 'Удача повертається до вас. Не пропустіть слушну мить.' } },
  { slug: 'strength', numeral: 'XI', name: { en: 'Strength', ua: 'Сила' }, text: { en: 'Gentle persistence will get you further than pressure.', ua: 'М’яка наполегливість заведе вас далі, ніж тиск.' } },
  { slug: 'hanged-man', numeral: 'XII', name: { en: 'The Hanged Man', ua: 'Повішений' }, text: { en: 'Look at the problem from the other side. The answer is there.', ua: 'Подивіться на проблему з іншого боку. Відповідь саме там.' } },
  { slug: 'death', numeral: 'XIII', name: { en: 'Death', ua: 'Смерть' }, text: { en: 'Don’t be afraid, this card is about change. Let go of the old to make room for the new.', ua: 'Не лякайтеся, ця карта про зміни. Відпустіть старе, щоб з’явилося місце для нового.' } },
  { slug: 'temperance', numeral: 'XIV', name: { en: 'Temperance', ua: 'Помірність' }, text: { en: 'Balance work and rest. That is how the best results come.', ua: 'Тримайте баланс між роботою й відпочинком. Саме так приходить найкращий результат.' } },
  { slug: 'devil', numeral: 'XV', name: { en: 'The Devil', ua: 'Диявол' }, text: { en: 'One habit is holding you back. Notice it, and it will lose its power.', ua: 'Одна звичка тримає вас на місці. Помітьте її, і вона втратить силу.' } },
  { slug: 'tower', numeral: 'XVI', name: { en: 'The Tower', ua: 'Вежа' }, text: { en: 'Plans may change suddenly. It will turn out better than it looks.', ua: 'Плани можуть раптово змінитися. Усе вийде краще, ніж здається.' } },
  { slug: 'star', numeral: 'XVII', name: { en: 'The Star', ua: 'Зірка' }, text: { en: 'Hope and clarity are with you. Move toward what inspires you.', ua: 'Надія та ясність із вами. Рухайтеся до того, що надихає.' } },
  { slug: 'moon', numeral: 'XVIII', name: { en: 'The Moon', ua: 'Місяць' }, text: { en: 'Not everything is visible yet. Check your assumptions before you act.', ua: 'Ще не все видно. Перевірте припущення, перш ніж діяти.' } },
  { slug: 'sun', numeral: 'XIX', name: { en: 'The Sun', ua: 'Сонце' }, text: { en: 'Success and joy are ahead. Show the world what you do.', ua: 'Попереду успіх і радість. Покажіть світові те, що ви робите.' } },
  { slug: 'judgement', numeral: 'XX', name: { en: 'Judgement', ua: 'Суд' }, text: { en: 'It’s time to step up. Say yes to what you keep putting off.', ua: 'Час для наступного рівня. Скажіть «так» тому, що давно відкладаєте.' } },
  { slug: 'world', numeral: 'XXI', name: { en: 'The World', ua: 'Світ' }, text: { en: 'One chapter is ending well. You are ready for something bigger.', ua: 'Один етап добре завершується. На вас чекає щось більше.' } },
]

export const artOf = (card) => card.art?.poster ?? `/images/arcana/${card.slug}.webp`
export const videoOf = (card) => card.art?.video ?? `/images/arcana/${card.slug}.mp4`
