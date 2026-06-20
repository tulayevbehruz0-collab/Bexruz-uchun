// ============================================================
//  QUIZ BOT — app.js
// ============================================================

// ---------- STATE ----------
let state = {
  category: '',
  questions: [],
  currentIndex: 0,
  score: 0,
  correct: 0,
  wrong: 0,
  skipped: 0,
  answered: false,
  timerInterval: null,
  timeLeft: 15
};

const TIMER_SECONDS = 15;

const categoryNames = {
  umumiy: '🌍 Umumiy bilim',
  tarix:  '📜 Tarix',
  fan:    '🔬 Fan & Texnologiya',
  sport:  '⚽ Sport'
};

// ---------- HELPERS ----------
function $(id) { return document.getElementById(id); }

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
  $(id).classList.remove('hidden');
  $(id).classList.add('fade-in');
  setTimeout(() => $(id).classList.remove('fade-in'), 400);
}

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

// ---------- START ----------
function startQuiz(category) {
  state.category    = category;
  state.questions   = shuffle(allQuestions[category]).slice(0, 10);
  state.currentIndex = 0;
  state.score       = 0;
  state.correct     = 0;
  state.wrong       = 0;
  state.skipped     = 0;

  $('category-label').textContent = categoryNames[category];
  $('score-label').textContent    = '⭐ 0';

  showScreen('quiz-screen');
  loadQuestion();
}

// ---------- LOAD QUESTION ----------
function loadQuestion() {
  const q = state.questions[state.currentIndex];
  state.answered = false;

  // Counter & progress
  const total = state.questions.length;
  const idx   = state.currentIndex + 1;
  $('question-counter').textContent = `Savol ${idx} / ${total}`;
  $('progress-fill').style.width    = `${(state.currentIndex / total) * 100}%`;

  // Question text — with entrance animation
  const qEl = $('question-text');
  qEl.classList.remove('slide-in');
  void qEl.offsetWidth;            // reflow to restart animation
  qEl.textContent = q.question;
  qEl.classList.add('slide-in');

  // Options
  const optEl = $('options');
  optEl.innerHTML = '';
  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className   = 'option-btn';
    btn.textContent = `${['A','B','C','D'][i]}) ${opt}`;
    btn.onclick     = () => selectAnswer(i);
    optEl.appendChild(btn);
  });

  // Timer
  startTimer();
}

// ---------- TIMER ----------
function startTimer() {
  clearInterval(state.timerInterval);
  state.timeLeft = TIMER_SECONDS;
  updateTimerUI();

  state.timerInterval = setInterval(() => {
    state.timeLeft--;
    updateTimerUI();

    if (state.timeLeft <= 0) {
      clearInterval(state.timerInterval);
      if (!state.answered) timeUp();
    }
  }, 1000);
}

function updateTimerUI() {
  const pct = (state.timeLeft / TIMER_SECONDS) * 100;
  const fill = $('timer-fill');
  fill.style.width = `${pct}%`;
  fill.style.backgroundColor =
    state.timeLeft > 8 ? '#4ade80' :
    state.timeLeft > 4 ? '#facc15' : '#f87171';

  $('timer-text').textContent = `⏱ ${state.timeLeft} soniya`;
}

function timeUp() {
  state.skipped++;
  showFeedback(false, "⏰ Vaqt tugadi!");
  highlightCorrect();
  disableOptions();
  setTimeout(nextQuestion, 2000);
}

// ---------- ANSWER ----------
function selectAnswer(index) {
  if (state.answered) return;
  state.answered = true;
  clearInterval(state.timerInterval);

  const q       = state.questions[state.currentIndex];
  const correct = q.correct === index;
  const buttons = document.querySelectorAll('.option-btn');

  buttons[index].classList.add(correct ? 'correct' : 'wrong');

  if (correct) {
    // Bonus points for remaining time
    const bonus  = Math.floor(state.timeLeft / 3);
    const earned = 10 + bonus;
    state.score  += earned;
    state.correct++;
    $('score-label').textContent = `⭐ ${state.score}`;
    showFeedback(true, `✅ To'g'ri! +${earned} ball`);
  } else {
    state.wrong++;
    highlightCorrect();
    showFeedback(false, `❌ Noto'g'ri! ${q.explanation}`);
  }

  disableOptions();
  setTimeout(nextQuestion, correct ? 1500 : 2500);
}

function highlightCorrect() {
  const q       = state.questions[state.currentIndex];
  const buttons = document.querySelectorAll('.option-btn');
  buttons[q.correct].classList.add('correct');
}

function disableOptions() {
  document.querySelectorAll('.option-btn').forEach(b => b.disabled = true);
}

// ---------- FEEDBACK POPUP ----------
function showFeedback(isCorrect, message) {
  const popup = $('feedback-popup');
  $('feedback-text').textContent = message;
  $('feedback-icon').textContent = isCorrect ? '🎉' : '😔';
  popup.className = 'feedback-popup ' + (isCorrect ? 'feedback-correct' : 'feedback-wrong');
  popup.classList.remove('hidden');
  setTimeout(() => popup.classList.add('hidden'), isCorrect ? 1400 : 2400);
}

// ---------- NEXT QUESTION ----------
function nextQuestion() {
  state.currentIndex++;
  if (state.currentIndex >= state.questions.length) {
    showResult();
  } else {
    loadQuestion();
  }
}

// ---------- RESULT ----------
function showResult() {
  clearInterval(state.timerInterval);

  const total = state.questions.length;
  const pct   = Math.round((state.correct / total) * 100);

  // Emoji & message based on score
  let emoji, title, message;
  if (pct >= 90)      { emoji = '🏆'; title = 'Ajoyib!';       message = 'Siz haqiqiy bilimdonisiz!'; }
  else if (pct >= 70) { emoji = '🥇'; title = 'Zo\'r!';         message = 'Juda yaxshi natija!'; }
  else if (pct >= 50) { emoji = '🥈'; title = 'Yaxshi!';        message = 'Davom eting, yaxshilanmoqdasiz!'; }
  else if (pct >= 30) { emoji = '🥉'; title = 'Qoniqarli';      message = 'Ko\'proq o\'qing, uddalaysiz!'; }
  else                { emoji = '📚'; title = 'Harakat qiling!'; message = 'Bilimni oshirish vaqti keldi!'; }

  $('result-emoji').textContent    = emoji;
  $('result-title').textContent    = title;
  $('final-score').textContent     = state.score;
  $('total-q').textContent         = total;
  $('result-message').textContent  = message;
  $('correct-count').textContent   = state.correct;
  $('wrong-count').textContent     = state.wrong;
  $('skip-count').textContent      = state.skipped;

  // Progress bar to 100%
  $('progress-fill').style.width = '100%';

  showScreen('result-screen');

  // Confetti if score >= 70%
  if (pct >= 70) launchConfetti();
}

// ---------- CONFETTI ----------
function launchConfetti() {
  const colors = ['#f87171','#facc15','#4ade80','#60a5fa','#c084fc','#fb923c'];
  for (let i = 0; i < 60; i++) {
    setTimeout(() => {
      const dot = document.createElement('div');
      dot.className = 'confetti-dot';
      dot.style.cssText = `
        left: ${Math.random() * 100}vw;
        background: ${colors[Math.floor(Math.random() * colors.length)]};
        animation-duration: ${1 + Math.random() * 2}s;
        width:  ${6 + Math.random() * 8}px;
        height: ${6 + Math.random() * 8}px;
        border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
      `;
      document.body.appendChild(dot);
      setTimeout(() => dot.remove(), 3000);
    }, i * 40);
  }
}

// ---------- NAVIGATION ----------
function restartQuiz() {
  startQuiz(state.category);
}

function goHome() {
  clearInterval(state.timerInterval);
  showScreen('start-screen');
}
