let musicPlaying = false;
let animationStarted = false;

// Particles Animation
const canvas = document.getElementById("particles-canvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const particles = [];
const particleCount = 80;

class Particle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 2.5 + 0.5;
    this.speedX = Math.random() * 0.5 - 0.25;
    this.speedY = Math.random() * 0.5 - 0.25;
    this.opacity = Math.random() * 0.4 + 0.1;
  }

  update() {
    this.x += this.speedX;
    this.y += this.speedY;

    if (this.x > canvas.width) this.x = 0;
    if (this.x < 0) this.x = canvas.width;
    if (this.y > canvas.height) this.y = 0;
    if (this.y < 0) this.y = canvas.height;
  }

  draw() {
    ctx.fillStyle = `rgba(77, 166, 255, ${this.opacity})`;
    ctx.shadowBlur = 8;
    ctx.shadowColor = "rgba(77, 166, 255, 0.5)";
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

function initParticles() {
  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach((particle) => {
    particle.update();
    particle.draw();
  });

  requestAnimationFrame(animateParticles);
}

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

initParticles();
animateParticles();

// Enter Site Function
function enterSite() {
  const introScreen = document.getElementById("introScreen");
  const mainContent = document.getElementById("mainContent");

  introScreen.classList.add("hidden");

  setTimeout(() => {
    mainContent.classList.add("visible");
    setTimeout(() => {
      if (!animationStarted) {
        startAnimation();
        animationStarted = true;
      }
    }, 500);
  }, 1000);
}

// GSAP Animations - Smooth continuous flow
function startAnimation() {
  const tl = gsap.timeline();

  // Title appears first
  tl.to(".title", {
    opacity: 1,
    duration: 1.2,
    ease: "power2.out",
  });

  // All poem lines appear one by one continuously
  const lines = document.querySelectorAll(".poem-line");
  lines.forEach((line, index) => {
    tl.to(
      line,
      {
        opacity: 1,
        x: 0,
        duration: 0.8,
        ease: "power2.out",
      },
      `-=0.6`
    ); // Overlap timing for smooth continuous flow
  });

  // Restart button appears last
  tl.to(
    ".restart-btn",
    {
      opacity: 1,
      duration: 0.8,
      ease: "power2.out",
    },
    `-=0.4`
  );
}

function restartAnimation() {
  gsap.set(".title", { opacity: 0 });
  gsap.set(".poem-line", { opacity: 0, x: -30 });
  gsap.set(".restart-btn", { opacity: 0 });

  setTimeout(() => {
    startAnimation();
  }, 100);
}

// Music Control
const musicControl = document.getElementById("musicControl");
const musicIcon = musicControl.querySelector(".music-icon");
const bgMusic = document.getElementById("bgMusic");

function toggleMusic() {
  musicPlaying = !musicPlaying;

  if (musicPlaying) {
    bgMusic.play().catch((e) => {
      console.log("Music playback requires user interaction first");
      musicPlaying = false;
      musicIcon.textContent = "🔇";
      alert("Please click the music icon again to start playback.");
    });
    musicIcon.textContent = "🎵";
  } else {
    bgMusic.pause();
    musicIcon.textContent = "🔇";
  }
}

// Optional: Show/hide info box after some time
setTimeout(() => {
  const infoBox = document.querySelector(".info-box");
  if (infoBox) {
    infoBox.style.transition = "opacity 1s ease";
    infoBox.style.opacity = "0.7";
  }
}, 5000);
