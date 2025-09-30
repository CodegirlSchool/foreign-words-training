"use strict";

const cardContainer = document.querySelector('.flip-card');


const cardWords = [
  { eng: "apple", ru: "яблоко", example: "If you add an apple to a bunch of bananas, it falls off." },
  { eng: "cat", ru: "кот", example: "It was not the only cat." },
  { eng: "flower", ru: "цветок", example: "Your flower arrangements are nice." },
  { eng: "sun", ru: "солнце", example: "I want to go out in the sun and play." },
  { eng: "autumn", ru: "осень", example: "Autumn had come." },
];

let currentCardIndex = 0;

const cardFrontElement = document.querySelector('#card-front h1');
const cardBackElement = document.querySelector('#card-back h1');
const cardExample = document.querySelector('#card-back span');

function setCardContent() {
  cardFrontElement.textContent = cardWords[currentCardIndex].eng;
  cardBackElement.textContent = cardWords[currentCardIndex].ru;
  cardExample.textContent = cardWords[currentCardIndex].example;
}

cardContainer.addEventListener('click', () => {
  cardContainer.classList.toggle('active');
});

setCardContent();

let wordsNumber = 1;
const countWord = document.querySelector('#current-word');
countWord.textContent = wordsNumber;

const next = document.querySelector('#next');

next.addEventListener('click', () => {
  if (currentCardIndex < cardWords.length - 1) {
    wordsNumber++;
    countWord.textContent = wordsNumber;
    currentCardIndex++;
    back.disabled = false;
  } else {
    next.disabled = true;
  }
  setCardContent();
  cardContainer.classList.remove('active');
});

const back = document.querySelector('#back');
back.disabled = true;
back.addEventListener('click', () => {
  if (currentCardIndex > 0) {
    wordsNumber--;
    countWord.textContent = wordsNumber;
    currentCardIndex--;
  } else {
    back.disabled = true;
    next.disabled = false;
  }
  setCardContent();
  cardContainer.classList.remove('active');
});

const exam = document.querySelector('#exam');
exam.addEventListener('click', () => {
  const hideDiv = document.querySelector('.study-cards');
  hideDiv.style.display = 'none';
  createBoard();
});

let firstCard = null;
let secondCard = null;
let clickable = false; 
let lockBoard = false;

function createBoard() {
  const cardsBoard = document.querySelector('#exam-cards');
  const shuffledCards = [...cardWords];

  for (let i = 0; i < shuffledCards.length; i++) {
    let randomIndex = Math.floor(Math.random() * shuffledCards.length);
    let temp = shuffledCards[i];
    shuffledCards[i] = shuffledCards[randomIndex];
    shuffledCards[randomIndex] = temp;
  };

  shuffledCards.forEach(cardWord => {
    const cardRu = document.createElement('div');
    cardRu.textContent = cardWord.ru;
    cardRu.classList.add('card');
    cardRu.addEventListener('click', clickCard);
    cardsBoard.append(cardRu);

    const cardEng = document.createElement('div');
    cardEng.textContent = cardWord.eng;
    cardEng.classList.add('card', );
    cardEng.addEventListener('click', clickCard);
    cardsBoard.append(cardEng);
  })
}
function clickCard() {
  if (lockBoard) return;
  if (!clickable) {
    clickable = true;
    firstCard = this;
    this.classList.add('correct');
    return;
  }
  secondCard = this;
  checkForMatch();
};

function checkForMatch() {
    if (firstCard.cardWord === secondCard.cardWord) {
     deleteCards();
  } else {
    remaindCards();
  };
};

function deleteCards() {
  firstCard.classList.add('fade-out');
  secondCard.classList.add('fade-out');
  lockBoard = false;
  resetBoard();
};

function remaindCards() {
  lockBoard = true;
  setTimeout(() => {
    secondCard.classList.add('wrong');
  }, 1000);
  resetBoard();
};

function resetBoard() {
  [firstCard, secondCard, clickable] = [null, null, true];
}