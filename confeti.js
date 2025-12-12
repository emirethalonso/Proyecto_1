const colors = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff', '#ff9900', '#ff66cc'];

const container = document.getElementById('confetti-container');
const confettiCount = 150;

for (let i = 0; i < confettiCount; i++) {
  const confetti = document.createElement('div');
  confetti.className = 'confetti';
  confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
  confetti.style.left = Math.random() * 100 + 'vw';
  confetti.style.animationDelay = Math.random() * 5 + 's';
  confetti.style.width = (Math.random() * 10 + 5) + 'px';
  confetti.style.height = confetti.style.width;
  container.appendChild(confetti);
}
