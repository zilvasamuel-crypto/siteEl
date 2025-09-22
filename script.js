
// Jogo da Memória dinâmico
const images = [
    '1.jpg', '2.jpg', '3.jpg', '4.jpg', '5.jpg', '7.jpg', '8.jpg', '9.jpg'
];

const gameContainer = document.getElementById('memory-game');
const restartBtn = document.getElementById('restart');
let cards = [];
let hasFlippedCard = false;
let lockBoard = false;
let firstCard, secondCard;
let matchedPairs = 0;
const winMessage = document.getElementById('win-message');


    // Cria pares de cartas
    const cardImages = [...images, ...images];
    // Embaralha
    cardImages.sort(() => Math.random() - 0.5);
    gameContainer.innerHTML = '';
    cards = [];
    matchedPairs = 0;
    winMessage.style.display = 'none';
    gameContainer.style.display = 'grid';

    cardImages.forEach((img, i) => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.dataset.card = img;
        card.innerHTML = `
            <div class="front"></div>
            <div class="back"><img src="images/${img}" alt="${img}"></div>
        `;
        card.addEventListener('click', flipCard);
        gameContainer.appendChild(card);
        cards.push(card);
    });
}

function flipCard() {
    if (lockBoard) return;
    if (this === firstCard) return;
    this.classList.add('flip');
    if (!hasFlippedCard) {
        hasFlippedCard = true;
        firstCard = this;
        return;
    }
    secondCard = this;
    checkForMatch();
}

function checkForMatch() {
    let isMatch = firstCard.dataset.card === secondCard.dataset.card;
    if (isMatch) {
        disableCards();
    } else {
        unflipCards();
    }
}

function disableCards() {
    firstCard.removeEventListener('click', flipCard);
    secondCard.removeEventListener('click', flipCard);
    matchedPairs++;

    if (matchedPairs === cards.length / 2) {
        showWinMessage();
    }
    resetBoard();
}

function showWinMessage() {
    winMessage.style.display = 'block';
    gameContainer.style.display = 'none';
}

restartBtn.addEventListener('click', () => {
    gameContainer.style.display = 'grid';
    createCards();
});

function unflipCards() {
    lockBoard = true;
    setTimeout(() => {
        firstCard.classList.remove('flip');
        secondCard.classList.remove('flip');
        resetBoard();
    }, 1000);
}

function resetBoard() {
    [hasFlippedCard, lockBoard] = [false, false];
    [firstCard, secondCard] = [null, null];
}

window.onload = createCards;
