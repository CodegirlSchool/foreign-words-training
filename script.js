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

const shuffleBtn = document.querySelector('#shuffle-words');
const backBtn = document.querySelector('#back');
const nextBtn = document.querySelector('#next');
const examBtn = document.querySelector('#exam');
const flipCard = document.querySelector('.flip-card');
const cardFront = document.querySelector('#card-front h1');
const cardBack = document.querySelector('#card-back h1');
const cardExample = document.querySelector('#card-back p span');
const currentWordSpan = document.querySelector('#current-word');
const totalWordSpan = document.querySelector('#total-word');
const progressBar = document.querySelector('#words-progress');
const studyMode = document.querySelector('#study-mode');
const examMode = document.querySelector('#exam-mode');
const studyCards = document.querySelector('.study-cards');
const examCardsContainer = document.querySelector('#exam-cards');
const resultsModal = document.querySelector('.results-modal');

let currentIndex = 0;
totalWordSpan.textContent = words.length;

function updateCard() {
  const word = words[currentIndex];
  cardFront.textContent = word.foreign;
  cardBack.textContent = word.translation;
  cardExample.textContent = word.example;
  currentWordSpan.textContent = currentIndex + 1;
  progressBar.value = (currentIndex / (words.length - 1)) * 100;

  backBtn.disabled = currentIndex === 0;
  nextBtn.disabled = currentIndex === words.length - 1;
}

flipCard.addEventListener('click', function () {
  flipCard.classList.toggle('active');
});

shuffleBtn.addEventListener('click', () => {
  for (let i = words.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [words[i], words[j]] = [words[j], words[i]];
  }
  currentIndex = 0;
  updateCard();
});

backBtn.addEventListener('click', function () {
  if (currentIndex > 0) {
    currentIndex--;
    flipCard.classList.remove('active');
    updateCard();
  }
});

nextBtn.addEventListener('click', function () {
  if (currentIndex < words.length - 1) {
    currentIndex++;
    flipCard.classList.remove('active');
    updateCard();
  }
});

updateCard();

let isExamMode = false;
let selectedCards = [];

examBtn.addEventListener('click', () => {
  cardFront.style.display = 'none';
  cardBack.style.display = 'none';
  currentWordSpan.style.display = 'none';
  totalWordSpan.style.display = 'none';

  nextBtn.style.display = 'none';
  backBtn.style.display = 'none';
  shuffleBtn.style.display = 'none';
  flipCard.style.display = 'none';

  examBtn.style.display = 'none';

  currentIndex = 0;
  isExamMode = true;
  examMode.classList.remove('hidden');
  startExam();
});

function startExam() {
  const cardPairs = [];
  words.forEach(word => {
    cardPairs.push({ text: word.foreign, type: 'foreign' });
    cardPairs.push({ text: word.translation, type: 'translation' });
  });

  const shuffledWords = shuffleArray(cardPairs);
  clearExamCards();

  shuffledWords.forEach((word) => {
    createCard(word.text, word.type);
  });

  addCardClickHandlers();
}

function createCard(text, type) {
  const card = document.createElement('div');
  card.classList.add('card');
  card.textContent = text;
  card.dataset.type = type;
  examCardsContainer.appendChild(card);
}

function clearExamCards() {
  while (examCardsContainer.firstChild) {
    examCardsContainer.removeChild(examCardsContainer.firstChild);
  }
}

function addCardClickHandlers() {
  const cards = document.querySelectorAll('#exam-cards .card');
  cards.forEach(card => {
    card.addEventListener('click', () => {
      handleCardClick(card);
    });
  });
}

function handleCardClick(card) {
  if (selectedCards.length >= 2 || card.classList.contains('fade-out')) return;
  selectedCards.push(card);

  if (selectedCards.length === 1) {
    card.classList.add('correct');
    return;
  }

  if (selectedCards.length === 0) {
    card.classList.add('correct');
  }

  if (selectedCards.length === 2) {
    const [firstCard, secondCard] = selectedCards;

    const firstType = firstCard.dataset.type;
    const secondType = secondCard.dataset.type;

    const foreignWord = firstType === 'foreign' ? firstCard.textContent : secondCard.textContent;
    const translationWord = firstType === 'translation' ? firstCard.textContent : secondCard.textContent;

    const matched = words.find(word => word.foreign === foreignWord && word.translation === translationWord);

    if (matched) {
      firstCard.classList.add('fade-out');
      secondCard.classList.add('fade-out');

      firstCard.classList.add('correct');
      secondCard.classList.add('correct');

      setTimeout(() => {
        firstCard.style.visibility = 'hidden';
        secondCard.style.visibility = 'hidden';
        selectedCards = [];

        const remainingCards = document.querySelectorAll('#exam-cards .card:not(.fade-out)');
        if (remainingCards.length === 0) {
          alert('Игра успешно завершена!');
          examBtn.style.display = '';
          resetExam();
        }
      }, 500);
    } else {
      secondCard.classList.add('wrong');
      setTimeout(() => {
        secondCard.classList.remove('wrong');
        selectedCards = [firstCard];
      }, 1000);
    }
  }
}

function resetExam() {
  isExamMode = false;
  selectedCards = [];
  examMode.classList.add('hidden');

  cardFront.style.display = '';
  cardBack.style.display = '';
  currentWordSpan.style.display = '';
  totalWordSpan.style.display = '';

  nextBtn.style.display = '';
  backBtn.style.display = '';
  shuffleBtn.style.display = '';
  flipCard.style.display = '';

  examBtn.style.display = '';
}

function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}