function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
function generateMathQuestions(level, count) {
  const questions = [];
  for (let i = 0; i < count; i++) {
    const a = randomInt(1, 20);
    const b = randomInt(1, 20);
    const op = Math.random() > 0.5 ? '+' : '-';
    questions.push(`${a} ${op} ${b} = ?`);
  }
  return questions;
}
function generateSpellingQuestions(count) {
  const words = ['book', 'fish', 'sun', 'apple', 'jump', 'blue', 'cake', 'tree'];
  return Array.from({ length: count }, () => `Spell this word: ${words[randomInt(0, words.length - 1)]}`);
}
function generateWritingPrompts(count) {
  const prompts = [
    'Write a sentence about a happy dog.',
    'What makes you smile?',
    'Describe your favorite toy.',
    'What would you do with a magic wand?',
    'Tell a story about a rainbow.'
  ];
  return Array.from({ length: count }, (_, i) => prompts[i % prompts.length]);
}
function generateWorksheet() {
  const subject = document.getElementById('subject').value;
  const level = document.getElementById('difficulty').value;
  const count = parseInt(document.getElementById('numQuestions').value);
  let questions = [];
  if (subject === 'Math') questions = generateMathQuestions(level, count);
  else if (subject === 'Spelling') questions = generateSpellingQuestions(count);
  else if (subject === 'Creative Writing') questions = generateWritingPrompts(count);

  const container = document.getElementById('worksheet');
  container.innerHTML = '';
  questions.forEach((q, i) => {
    const div = document.createElement('div');
    div.className = 'question';
    div.innerHTML = `<strong>${i + 1}. ${q}</strong><br><canvas width="800" height="120"></canvas><br><button onclick="clearCanvas(this)">Clear</button>`;
    container.appendChild(div);
    setupDrawing(div.querySelector('canvas'));
  });
}
function setupDrawing(canvas) {
  const ctx = canvas.getContext('2d');
  ctx.lineWidth = 2;
  let drawing = false, lastX = 0, lastY = 0;
  function draw(e) {
    if (!drawing) return;
    e.preventDefault();
    const rect = canvas.getBoundingClientRect();
    const x = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
    const y = (e.touches ? e.touches[0].clientY : e.clientY) - rect.top;
    ctx.beginPath();
    ctx.moveTo(lastX, lastY);
    ctx.lineTo(x, y);
    ctx.stroke();
    [lastX, lastY] = [x, y];
  }
  canvas.addEventListener('mousedown', e => {
    drawing = true;
    [lastX, lastY] = [e.offsetX, e.offsetY];
  });
  canvas.addEventListener('mousemove', draw);
  canvas.addEventListener('mouseup', () => drawing = false);
  canvas.addEventListener('touchstart', e => {
    drawing = true;
    const rect = canvas.getBoundingClientRect();
    lastX = e.touches[0].clientX - rect.left;
    lastY = e.touches[0].clientY - rect.top;
  }, { passive: false });
  canvas.addEventListener('touchmove', draw, { passive: false });
  canvas.addEventListener('touchend', () => drawing = false);
}
function clearCanvas(btn) {
  const canvas = btn.parentNode.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);
}