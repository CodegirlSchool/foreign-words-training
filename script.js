'use strict';

const flipcards = [
    { word: "Family", translation: "Семья", example: "I love spending time with my family." },
    { word: "Beautiful", translation: "Красивый", example: "This park is so beautiful in spring." },
    { word: "Travel", translation: "Путешествовать", example: "I want to travel around the world." },
    { word: "Book", translation: "Книга", example: "This book is very interesting." },
    { word: "Weather", translation: "Погода", example: "The weather is sunny and warm today." },
    { word: "Learn", translation: "Учить", example: "I want to learn English quickly." },
];

const card = document.querySelector(".flip-card");
const frontCard = document.querySelector("#card-front");
const backCard = document.querySelector("#card-back");
const nextButton = document.querySelector("#next");
const backButton = document.querySelector("#back");
const testButton = document.querySelector("#exam");
const examCards = document.querySelector("#exam-cards");
const shuffleWords = document.querySelector("#shuffle-words");
const time = document.querySelector("#time");
const correctPercent = document.querySelector("#correct-percent");
const examProgress = document.querySelector("#exam-progress");
const resultsModal = document.querySelector(".results-modal");
const resultTemplate = document.querySelector("#word-stats");

let current = 0;
let timerId;
let correctAnswers = 0;
const wordStats = {};
let shuffledCards = [...flipcards];

function showCard(index) {
    const data = shuffledCards[index];
    frontCard.querySelector("h1").textContent = data.word;
    backCard.querySelector("h1").textContent = data.translation;
    backCard.querySelector("span").textContent = data.example;

    document.querySelector("#current-word").textContent = index + 1;
    document.querySelector("#total-word").textContent = shuffledCards.length;
    document.querySelector("#words-progress").value = ((index + 1) / shuffledCards.length) * 100;
}

function updateButtons() {
    backButton.disabled = current === 0;
    nextButton.disabled = current === flipcards.length - 1;
};

function shuffleArray(array) {
    return array.sort(() => Math.random() - 0.5);
}

nextButton.addEventListener("click", () => {
    if (current < shuffledCards.length - 1) {
        current++;
        showCard(current);
        updateButtons();
    }
});

backButton.addEventListener("click", () => {
    if (current > 0) {
        current--;
        showCard(current);
        updateButtons();
    }
});

card.addEventListener("click", () => {
    card.classList.toggle("active");
});

shuffleWords.addEventListener("click", () => {
    shuffledCards = shuffleArray([...flipcards]);
    current = 0;      
    showCard(current);    
    updateButtons();        
});

testButton.addEventListener("click", () => {
    document.querySelector("#study-mode").classList.add("hidden");
    document.querySelector("#exam-mode").classList.remove("hidden");
    document.querySelector(".study-cards").classList.add("hidden");

    createCards();
    startTimer();
});

function mixCards(flipcards) {
    const allCards = [];

    flipcards.forEach((item, index) => {
        allCards.push({ text: item.word, id: index });
        allCards.push({ text: item.translation, id: index });
    });
    return shuffleArray(allCards);
}

function createCards() {
    examCards.innerHTML = "";
    const shuffled = mixCards(flipcards);

    shuffled.forEach((item) => {
        const wordCard = document.createElement("div");
        wordCard.classList.add("card");
        wordCard.textContent = item.text;
        wordCard.dataset.id = item.id;
        examCards.appendChild(wordCard);
    });
}

let firstWord = null;
let secondWord = null;
let lockBoard = false;

examCards.addEventListener("click", (event) => {
    const clicked = event.target.closest(".card");
    if (!clicked || clicked.classList.contains("fade-out") || lockBoard) return;

    if (!firstWord) {
        firstWord = clicked;
        firstWord.classList.add("correct");
        return;
    }

    if (firstWord === clicked) return;

    secondWord = clicked;
    lockBoard = true;

    const id = firstWord.dataset.id;

    if (!wordStats[id]) {
        wordStats[id] = {
            word: flipcards[id].word,
            attempts: 0
        };
    }

    wordStats[id].attempts++;

    if (firstWord.dataset.id === secondWord.dataset.id) {
        secondWord.classList.add("correct");
        correctAnswers++;
        updateProgress();

        setTimeout(() => {
            secondWord.classList.add("fade-out");
            firstWord.classList.add("fade-out");
            resetSelected();
            checkIfFinished(); 
        }, 500); 
    } else {
        secondWord.classList.add("wrong");
        setTimeout (() => {
            secondWord.classList.remove("wrong")
            firstWord.classList.remove("correct")
            resetSelected();
        }, 500);
    }
});

function resetSelected() {
    secondWord = null;
    firstWord =null;
    lockBoard = false;
}

function checkIfFinished() {
    if (!examCards.querySelector(".card:not(.fade-out)")) {
        stopTimer();
        showResults();
        resultsModal.classList.remove("hidden");
        resultsModal.querySelector("#timer").textContent = time.textContent;
    }    
}

function startTimer() {
    let totalSeconds = 0;
    timerId = setInterval(() => {
        totalSeconds++;
        const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
        const seconds = String(totalSeconds % 60).padStart(2, "0");
        time.textContent = `${minutes}:${seconds}`;
    }, 1000);
}

function stopTimer() {
    clearInterval(timerId);
}

function updateProgress () {
    const percent = (correctAnswers / flipcards.length) * 100;
    correctPercent.textContent = `${Math.round(percent)}%`;
    examProgress.value = percent;
}

function showResults() {
    const container = document.querySelector(".results-content");
    container.innerHTML = "";
    Object.values(wordStats).forEach(stat => {
        const result = resultTemplate.content.cloneNode(true);
        result.querySelector(".word span").textContent = stat.word;
        result.querySelector(".attempts span").textContent = stat.attempts;
        container.append(result);
    });
}

showCard(current);
updateButtons();