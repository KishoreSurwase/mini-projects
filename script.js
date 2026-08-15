const cells = [...document.querySelectorAll('.cell')];
const message = document.querySelector('#turn-message');
const xScore = document.querySelector('#x-score');
const oScore = document.querySelector('#o-score');
const drawScore = document.querySelector('#draw-score');
const xCard = document.querySelector('#x-score-card');
const oCard = document.querySelector('#o-score-card');

const winningLines = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
];

let board, player, playing, scores;

function startRound() {
  board = Array(9).fill('');
  player = 'X';
  playing = true;
  cells.forEach(cell => { cell.textContent = ''; cell.className = 'cell'; cell.disabled = false; });
  showTurn();
}

function showTurn() {
  const isX = player === 'X';
  xCard.classList.toggle('active', isX);
  oCard.classList.toggle('active', !isX);
  message.innerHTML = `<span class="turn-mark ${isX ? 'x' : 'o'}">${player}</span> Player ${isX ? '1' : '2'}'s turn`;
}

function finish(winner, line) {
  playing = false;
  cells.forEach(cell => cell.disabled = true);
  if (winner) {
    scores[winner]++;
    (winner === 'X' ? xScore : oScore).textContent = scores[winner];
    line.forEach(index => cells[index].classList.add('winner'));
    const number = winner === 'X' ? '1' : '2';
    message.innerHTML = `<span class="turn-mark ${winner.toLowerCase()}">${winner}</span> Player ${number} wins!`;
  } else {
    scores.draws++;
    drawScore.textContent = scores.draws;
    message.textContent = "It's a draw!";
  }
  xCard.classList.remove('active');
  oCard.classList.remove('active');
}

function handleMove(event) {
  const index = cells.indexOf(event.currentTarget);
  if (!playing || board[index]) return;
  board[index] = player;
  event.currentTarget.textContent = player;
  event.currentTarget.classList.add(player.toLowerCase());
  const winningLine = winningLines.find(line => line.every(index => board[index] === player));
  if (winningLine) return finish(player, winningLine);
  if (board.every(Boolean)) return finish();
  player = player === 'X' ? 'O' : 'X';
  showTurn();
}

cells.forEach(cell => cell.addEventListener('click', handleMove));
document.querySelector('#new-round').addEventListener('click', startRound);
document.querySelector('#reset-scores').addEventListener('click', () => {
  scores = { X: 0, O: 0, draws: 0 };
  xScore.textContent = oScore.textContent = drawScore.textContent = '0';
  startRound();
});

scores = { X: 0, O: 0, draws: 0 };
startRound();