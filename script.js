const statusText = document.getElementById('status');
const board = document.getElementById('gameBoard');
const gameScreen = document.getElementById('gameScreen');
const resultScreen = document.getElementById('resultScreen');
const resultMessage = document.getElementById('resultMessage');

let cells = [];
let currentPlayer = "X";
let gameActive = true;

function startGame() {
  board.innerHTML = '';
  cells = Array(9).fill('');
  gameActive = true;
  currentPlayer = "X";
  statusText.textContent = "Player X's turn";
  resultScreen.style.display = 'none';
  gameScreen.style.display = 'flex';

  for (let i = 0; i < 9; i++) {
    const cell = document.createElement('div');
    cell.classList.add('cell');
    cell.setAttribute('data-index', i);
    cell.addEventListener('click', handleCellClick);
    board.appendChild(cell);
  }
}

function handleCellClick(e) {
  const index = e.target.getAttribute('data-index');
  if (!gameActive || cells[index]) return;

  cells[index] = currentPlayer;
  e.target.textContent = currentPlayer;

  if (checkWinner()) {
    endGame(`Player ${currentPlayer} wins!`);
  } else if (!cells.includes('')) {
    endGame("It's a draw!");
  } else {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusText.textContent = `Player ${currentPlayer}'s turn`;
  }
}

function checkWinner() {
  const winPatterns = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
    [0, 4, 8], [2, 4, 6]             // diagonals
  ];

  return winPatterns.some(pattern => {
    const [a, b, c] = pattern;
    return cells[a] && cells[a] === cells[b] && cells[a] === cells[c];
  });
}

function endGame(message) {
  gameActive = false;
  resultMessage.textContent = message;
  gameScreen.style.display = 'none';
  resultScreen.style.display = 'flex';
}

function goToGame() {
  startGame();
}

// Start game on load
startGame();
