let secret, attemptsLeft, wins = 0, over = false;

function newGame() {
  secret = Math.floor(Math.random() * 50) + 1;
  attemptsLeft = 7;
  over = false;

  document.getElementById('attempts').textContent = attemptsLeft;
  document.getElementById('guess-input').value = '';
  document.getElementById('guess-input').disabled = false;
  setFeedback('Make your first guess!', '');
}

function submitGuess() {
  if (over) return;

  const input = document.getElementById('guess-input');
  const val = parseInt(input.value);

  if (isNaN(val) || val < 1 || val > 50) {
    setFeedback('Please enter a number between 1 and 50!', 'warning');
    return;
  }

  attemptsLeft--;
  document.getElementById('attempts').textContent = attemptsLeft;
  input.value = '';

  if (val === secret) {
    wins++;
    over = true;
    document.getElementById('wins').textContent = wins;
    document.getElementById('guess-input').disabled = true;
    setFeedback(`🎉 Correct! The number was ${secret}!`, 'win');

  } else if (attemptsLeft === 0) {
    over = true;
    document.getElementById('guess-input').disabled = true;
    setFeedback(`😢 Out of attempts! The number was ${secret}.`, 'lose');

  } else if (val > secret) {
    setFeedback(`📉 Too high! ${attemptsLeft} attempts left.`, 'high');

  } else {
    setFeedback(`📈 Too low! ${attemptsLeft} attempts left.`, 'low');
  }
}

function setFeedback(message, type) {
  const el = document.getElementById('feedback');
  el.textContent = message;
  el.className = 'feedback ' + type;
}

document.getElementById('guess-input').addEventListener('keydown', function(e) {
  if (e.key === 'Enter') submitGuess();
});

newGame();