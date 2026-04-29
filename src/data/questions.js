export const questions = [
  {
    id: 1,
    question: 'Який ріст у Ксенії?',
    theme: 'measure',
    icon: '📏',
    options: [
      { text: '1 метр 40 см', emoji: '📐', imageUrl: '/images/answers/q01_o1.png' },
      { text: '1 метр 34 см', emoji: '✨', imageUrl: '/images/answers/q01_o2.png' },
      { text: '1 метр 22 см', emoji: '🧮', imageUrl: '/images/answers/q01_o3.png' },
      { text: '1 метр 99 см', emoji: '📌', imageUrl: '/images/answers/q01_o4.png' }
    ],
    correctAnswer: '1 метр 34 см'
  },
  {
    id: 2,
    question: 'Який улюблений колір Ксенії?',
    theme: 'color',
    icon: '🎨',
    options: [
      { text: 'Синій', emoji: '💙', imageUrl: '/images/answers/q02_o1.png' },
      { text: 'Червоний', emoji: '❤️', imageUrl: '/images/answers/q02_o2.png' },
      { text: 'Рожевий', emoji: '🩷', imageUrl: '/images/answers/q02_o3.png' },
      { text: 'Чорний', emoji: '🖤', imageUrl: '/images/answers/q02_o4.png' }
    ],
    correctAnswer: 'Чорний'
  },
  {
    id: 3,
    question: 'Яке улюблене блюдо у Ксенії?',
    theme: 'food',
    icon: '🍽️',
    options: [
      { text: 'Макарони', emoji: '🍝', imageUrl: '/images/answers/q03_o1.png' },
      { text: 'Борщ', emoji: '🥣', imageUrl: '/images/answers/q03_o2.png' },
      { text: 'Піца', emoji: '🍕', imageUrl: '/images/answers/q03_o3.png' },
      { text: 'Суші', emoji: '🍣', imageUrl: '/images/answers/q03_o4.png' }
    ],
    correctAnswer: 'Суші'
  },
  {
    id: 4,
    question: 'Яка улюблена пісня Ксенії?',
    theme: 'music',
    icon: '🎵',
    options: [
      { text: 'Опа гангам стайл', emoji: '🎤', imageUrl: '/images/answers/q04_o1.png' },
      { text: 'Jah Khalib — На своєму вайбі', emoji: '🎧', imageUrl: '/images/answers/q04_o2.png' },
      { text: 'Jerry Heil — Кохайтеся Чорнобриві', emoji: '🎶', imageUrl: '/images/answers/q04_o3.png' },
      { text: 'Eminem — Mockingbird', emoji: '📻', imageUrl: '/images/answers/q04_o4.png' }
    ],
    correctAnswer: 'Eminem — Mockingbird'
  },
  {
    id: 5,
    question: 'Скільки важить Ксенія?',
    theme: 'weight',
    icon: '⚖️',
    options: [
      { text: '100 кг', emoji: '🧱', imageUrl: '/images/answers/q05_o1.png' },
      { text: '20 кг', emoji: '☁️', imageUrl: '/images/answers/q05_o2.png' },
      { text: '30 кг', emoji: '🌤️', imageUrl: '/images/answers/q05_o3.png' },
      { text: '25 кг', emoji: '✨', imageUrl: '/images/answers/q05_o4.png' }
    ],
    correctAnswer: '25 кг'
  },
  {
    id: 6,
    question: 'Яке аніме дивиться Ксенія?',
    theme: 'anime',
    icon: '🌸',
    options: [
      { text: 'Ван-Піс', emoji: '🏴‍☠️', imageUrl: '/images/answers/q06_o1.png' },
      { text: 'Наруто', emoji: '🍥', imageUrl: '/images/answers/q06_o2.png' },
      { text: 'Клуб Вінкс', emoji: '🧚', imageUrl: '/images/answers/q06_o3.png' },
      { text: 'Магічна Битва', emoji: '⚡', imageUrl: '/images/answers/q06_o4.png' }
    ],
    correctAnswer: 'Наруто'
  },
  {
    id: 7,
    question: 'Який улюблений персонаж з Наруто?',
    theme: 'ninja',
    icon: '🥷',
    options: [
      { text: 'Гаара', emoji: '🏜️', imageUrl: '/images/answers/q07_o1.png' },
      { text: 'Наруто', emoji: '🦊', imageUrl: '/images/answers/q07_o2.png' },
      { text: 'Саске', emoji: '🗡️', imageUrl: '/images/answers/q07_o3.png' },
      { text: 'Сакура', emoji: '🌺', imageUrl: '/images/answers/q07_o4.png' }
    ],
    correctAnswer: 'Гаара'
  },
  {
    id: 8,
    question: 'Яка улюблена країна Ксенії?',
    theme: 'travel',
    icon: '🗺️',
    options: [
      { text: 'Україна', emoji: '🇺🇦', imageUrl: '/images/answers/q08_o1.png' },
      { text: 'США', emoji: '🇺🇸', imageUrl: '/images/answers/q08_o2.png' },
      { text: 'Китай', emoji: '🇨🇳', imageUrl: '/images/answers/q08_o3.png' },
      { text: 'Ірландія', emoji: '🇮🇪', imageUrl: '/images/answers/q08_o4.png' }
    ],
    correctAnswer: 'Китай'
  },
  {
    id: 9,
    question: 'Кого найбільше любить Ксенія?',
    theme: 'hearts',
    icon: '💖',
    options: [
      { text: 'Тата', emoji: '👨', imageUrl: '/images/answers/q09_o1.png' },
      { text: 'Маму', emoji: '👩', imageUrl: '/images/answers/q09_o2.png' },
      { text: 'Якогось хлопця', emoji: '🙈', imageUrl: '/images/answers/q09_o3.png' },
      { text: 'Хомяка', emoji: '🐹', imageUrl: '/images/answers/q09_o4.png' }
    ],
    correctAnswer: 'Хомяка'
  },
  {
    id: 10,
    question: 'Куди ми плануємо веселу поїздку?',
    theme: 'zoo',
    icon: '🦁',
    options: [
      { text: 'У кіно', emoji: '🎬', imageUrl: '/images/answers/q10_o1.png' },
      { text: 'У Зоопарк', emoji: '🦒', imageUrl: '/images/answers/q10_o2.png' },
      { text: 'У магазин', emoji: '🛍️', imageUrl: '/images/answers/q10_o3.png' },
      { text: 'У школу', emoji: '🏫', imageUrl: '/images/answers/q10_o4.png' }
    ],
    correctAnswer: 'У Зоопарк'
  }
];
