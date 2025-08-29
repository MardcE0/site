const container = document.getElementById('balloons');

function createBalloon() {
  const balloon = document.createElement('div');
  balloon.classList.add('balloon');
  balloon.style.left = Math.random() * 90 + 'vw';
  balloon.style.animationDuration = 6 + Math.random() * 4 + 's';
  balloon.textContent = 'İlknur Seni Seviyorum';
  container.appendChild(balloon);
  setTimeout(() => balloon.remove(), 10000);
}

setInterval(createBalloon, 1500);
