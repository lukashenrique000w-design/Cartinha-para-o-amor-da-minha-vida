// Função tocar áudio
function playAudio() {
  const audio = document.getElementById("audio");
  audio.play();
}

// Botão voltar ao topo
const topBtn = document.getElementById("topBtn");

window.onscroll = function () {
  if (document.documentElement.scrollTop > 200) {
    topBtn.style.display = "block";
  } else {
    topBtn.style.display = "none";
  }
};

function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

// Partículas românticas (corações + brilhos)
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particlesArray = [];

function Particle() {
  this.x = Math.random() * canvas.width;
  this.y = Math.random() * canvas.height;
  this.size = Math.random() * 4 + 1;
  this.speedY = Math.random() * 1 + 0.3;
  this.opacity = Math.random() * 0.6 + 0.2;

  this.type = Math.random() > 0.7 ? "heart" : "sparkle";
}

Particle.prototype.update = function () {
  this.y += this.speedY;

  if (this.y > canvas.height) {
    this.y = -10;
    this.x = Math.random() * canvas.width;
  }
};

Particle.prototype.draw = function () {
  ctx.globalAlpha = this.opacity;

  if (this.type === "sparkle") {
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.fillStyle = "#ff4d6d";
    ctx.font = `${this.size * 5}px Arial`;
    ctx.fillText("❤", this.x, this.y);
  }

  ctx.globalAlpha = 1;
};

function initParticles() {
  particlesArray = [];
  let numberOfParticles = 60;

  for (let i = 0; i < numberOfParticles; i++) {
    particlesArray.push(new Particle());
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (let i = 0; i < particlesArray.length; i++) {
    particlesArray[i].update();
    particlesArray[i].draw();
  }

  requestAnimationFrame(animateParticles);
}

window.addEventListener("resize", function () {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  initParticles();
});

initParticles();
animateParticles();
