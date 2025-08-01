const words = [
  "She’s cute", "she’s kind", "she’s beautiful", "she’s amazing", "she’s sweet",
  "she’s lovely", "she’s graceful", "she’s radiant", "she’s thoughtful", "she’s stunning",
  "she’s confident", "she’s rare", "she’s unforgettable", "she’s a masterpiece", "she’s pure joy",
  "she’s pure love", "she’s the light in the darkness", "she’s the melody in silence",
  "she’s the heartbeat of hope", "she’s the calmest peace", "she’s the reason you smile",
  "she’s the dream you never want to end", "she’s the story you’ll always love",
  "she’s the most beautiful soul", "she’s everything", "she’s Lei"
];

const heartBtn = document.getElementById('heart');
const mainInterface = document.getElementById('main-interface');
const wordContainer = document.getElementById('floating-words');
const floatWrapper = document.getElementById('float-wrapper');
const bgMusic = document.getElementById('bg-music'); // wave.mp3 audio element

heartBtn.addEventListener('click', () => {
  document.getElementById('heart-container').style.display = 'none';
  mainInterface.classList.remove('hidden');
  startFloatingWords();
  initSmoothTilt();
  playMusicFadeIn(); // Start the music
});

// Floating words logic
function startFloatingWords() {
  setInterval(() => {
    const word = document.createElement('div');
    word.className = 'word';
    word.innerText = words[Math.floor(Math.random() * words.length)];
    word.style.left = `${Math.random() * 90 + 5}%`;
    word.style.fontSize = `${Math.random() * 10 + 16}px`;
    word.style.animationDuration = `${8 + Math.random() * 4}s`;
    word.style.color = `hsl(${Math.random() * 360}, 80%, 70%)`;
    wordContainer.appendChild(word);
    setTimeout(() => word.remove(), 13000);
  }, 500);
}

// Music logic with fade-in and looping from 3:34
function playMusicFadeIn() {
  if (!bgMusic) return;
  bgMusic.currentTime = 214; // Start at 3:34 (3 min * 60 + 34 sec = 214 sec)
  bgMusic.volume = 0;
  bgMusic.play().catch(() => {
    console.warn("Music autoplay failed. Try interacting first.");
  });

  let volume = 0;
  const fadeInInterval = setInterval(() => {
    volume += 0.02;
    if (volume >= 1) {
      volume = 1;
      clearInterval(fadeInInterval);
    }
    bgMusic.volume = volume;
  }, 100);
}

// Smooth Tilt Logic with Reset
function initSmoothTilt() {
  let targetX = 0, targetY = 0;
  let currentX = 0, currentY = 0;
  let isTouch = false;
  let isReleased = false;

  function updateTilt() {
    if (isReleased) {
      targetX = 0;
      targetY = 0;
    }

    currentX += (targetX - currentX) * 0.1;
    currentY += (targetY - currentY) * 0.1;
    floatWrapper.style.transform = `rotateX(${currentY}deg) rotateY(${currentX}deg)`;
    requestAnimationFrame(updateTilt);
  }

  document.addEventListener('mousemove', (e) => {
    isReleased = false;
    const percentX = (e.clientX / window.innerWidth - 0.5) * 2;
    const percentY = (e.clientY / window.innerHeight - 0.5) * 2;
    targetX = percentX * 15;
    targetY = -percentY * 15;
  });

  document.addEventListener('mouseleave', () => {
    isReleased = true;
  });

  document.addEventListener('touchstart', () => {
    isTouch = true;
    isReleased = false;
  });

  document.addEventListener('touchmove', (e) => {
    if (!isTouch) return;
    const percentX = (e.touches[0].clientX / window.innerWidth - 0.5) * 2;
    const percentY = (e.touches[0].clientY / window.innerHeight - 0.5) * 2;
    targetX = percentX * 15;
    targetY = -percentY * 15;
  });

  document.addEventListener('touchend', () => {
    isReleased = true;
  });

  updateTilt();
}
