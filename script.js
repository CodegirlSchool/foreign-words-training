const words = [
  {
    foreign: "giraffe",
    translation: "жираф",
    example: "giraffe is the tallest animal in the worl."
  },
  {
    foreign: "panther",
    translation: "пантера",
    example: "panthers live in tropical countries."
  },
  {
    foreign: "lynx",
    translation: "рысь",
    example: "the lynx is hardy in walking and jumps beautifully."
  },
  {
    foreign: "elephant",
    translation: "слон",
    example: "elephants, the largest land mammals, are recognized as the longest-lived among animals."
  },
  {
    foreign: "zebra",
    translation: "зебра",
    example: "each zebra has an individual pattern and shape of stripes on its body."
  }
];

const shuffleBtn = document.getElementById('shuffle-words');
const backBtn = document.getElementById('back');
const nextBtn = document.getElementById('next');
const examBtn = document.getElementById('exam');
const flipCard = document.querySelector('.flip-card');
const cardFront = document.querySelector('#card-front h1');
const cardBack = document.querySelector('#card-back h1');
const cardExample = document.querySelector('#card-back p span');
const currentWordSpan = document.getElementById('current-word');
const totalWordSpan = document.getElementById('total-word');
const progressBar = document.getElementById('words-progress');
const studyMode = document.getElementById('study-mode');
const examMode = document.getElementById('exam-mode');
const studyCards = document.querySelector('.study-cards');
const examCardsContainer = document.getElementById('exam-cards');
const resultsModal = document.querySelector('.results-modal');

let currentIndex = 0;
let isExamMode = false;
let selectedCards = [];
let matchedPairs = 0;
totalWordSpan.textContent = words.length;

updateCard();

function updateCard() {
  const word = words[currentIndex];
  cardFront.textContent = word.foreign;
  cardBack.textContent = word.translation;
  cardExample.textContent = word.example;
  currentWordSpan.textContent = currentIndex + 1;
  progressBar.value = (currentIndex / (words.length - 1)) * 100;
}

// Перемешивание слов
shuffleBtn.addEventListener('click', () => {
  for (let i = words.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [words[i], words[j]] = [words[j], words[i]];
  }
  currentIndex = 0;
  updateCard();
});

// Переворачивание карточки
flipCard.addEventListener('click', function () {
  if (!isExamMode) {
    flipCard.classList.toggle('active');
  }
});

// Кнопка назад
backBtn.addEventListener('click', function () {
  if (currentIndex > 0) {
    currentIndex--;
    updateCard();
    flipCard.classList.remove('active');
  }
  updateButtons();
});

// Кнопка некст
nextBtn.addEventListener('click', function () {
  if (currentIndex < words.length - 1) {
    currentIndex++;
    updateCard();
    flipCard.classList.remove('active');
  }
  updateButtons();
});

// Обновление кнопок навигации
function updateButtons() {
  backBtn.disabled = currentIndex === 0;
  nextBtn.disabled = currentIndex === words.length - 1;
}

// Переключение режима тестирования
examBtn.addEventListener('click', toggleExamMode);

// Переключение между режимами тренировки и тестирования
function toggleExamMode() {
  isExamMode = !isExamMode;

  if (isExamMode) {
    // Режим тестирования
    studyMode.classList.add('hidden');
    examMode.classList.remove('hidden');
    studyCards.classList.add('hidden');
    examCardsContainer.classList.remove('hidden');
    examBtn.textContent = 'Тренировка';

    startExam();
  } else {
    // Возврат в режим тренировки
    studyMode.classList.remove('hidden');
    examMode.classList.add('hidden');
    studyCards.classList.remove('hidden');
    examCardsContainer.classList.add('hidden');
    examBtn.textContent = 'Тестирование';

    // Сброс игры
    examCardsContainer.innerHTML = '';
    selectedCards = [];
    matchedPairs = 0;
  }
}

// Начало игры тестирования
function startExam() {
  let shuffledWords = [...words];
  shuffledWords = shuffleArray(shuffledWords);
  examCardsContainer.innerHTML = '';

  shuffledWords.forEach((word) => {
    createCard(word.foreign, 'foreign');
    createCard(word.translation, 'translation');
  });

  addCardClickHandlers();
}

function createCard(text, type) {
  const card = document.createElement('div');
  card.classList.add('card');
  card.textContent = text;
  card.dataset.type = type; // Добавляем тип карточки (foreign или translation)
  examCardsContainer.appendChild(card);
}

function addCardClickHandlers() {
  const cards = document.querySelectorAll('#exam-cards .card');
  cards.forEach(card => {
    card.addEventListener('click', () => {
      handleCardClick(card);
    });
  });
}

// Клик по карточке в режиме тестирования
function handleCardClick(card) {
  selectedCards.push(card);
  card.classList.add('correct');

  if (selectedCards.length === 2) {
    return;
  }

  // Открытие карточки
  card.classList.add('revealed');
  selectedCards.push(card);

  // Добавление на первую кликнутую карточку класса коррект с бирюзовым цветом
  if (selectedCards.length === 0) {
    card.classList.add('correct');
  }

  // После клика на вторую карточку, проверка на совпадение
  if (selectedCards.length === 1) {
    const [firstCard, secondCard] = selectedCards;

    if (firstCard.dataset.pair === secondCard.dataset.value &&
      secondCard.dataset.pair === firstCard.dataset.value) {
      // Карточки совпали
      firstCard.classList.remove('correct');
      firstCard.classList.add('matched');
      secondCard.classList.add('matched');
      selectedCards = [];
      matchedPairs++;

      setTimeout(() => {
        firstCard.classList.add('fade-out');
        secondCard.classList.add('fade-out');
      }, 500);

      // Проверяем завершение игры
      if (matchedPairs === words.length) {
        setTimeout(() => {
          alert('Игра успешно завершена!');
        }, 1000);
      }
    } else {
      // Если пара не совпала
      secondCard.classList.add('wrong');
      setTimeout(() => {
        firstCard.classList.remove('revealed', 'correct');
        secondCard.classList.remove('revealed', 'wrong');
        selectedCards = [];
      }, 1000);
    }
  }
}

// Перемешивание массива
function shuffleArray(array) {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
}