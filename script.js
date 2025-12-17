const player = document.getElementById("player");
const scoreText = document.getElementById("score");
const winScreen = document.getElementById("winScreen");

let score = 0;
let playerX = window.innerWidth / 2;
let moveDirection = 0; // -1 izquierda, 1 derecha

// ---------- CONTROLES ----------

// Mouse (PC)
document.addEventListener("mousemove", e => {
  playerX = e.clientX;
  player.style.left = playerX + "px";
});

// Touch (Celular)
document.addEventListener("touchstart", e => {
  const touchX = e.touches[0].clientX;
  moveDirection = touchX < window.innerWidth / 2 ? -1 : 1;
});

document.addEventListener("touchend", () => {
  moveDirection = 0;
});

// Movimiento continuo
setInterval(() => {
  if (moveDirection !== 0) {
    playerX += moveDirection * 6;
    playerX = Math.max(0, Math.min(window.innerWidth - 80, playerX));
    player.style.left = playerX + "px";
  }
}, 16);

// ---------- MANZANAS ----------

const appleTemplate = document.querySelector(".fruit");
const appleCount = 4;
const apples = [];

for (let i = 0; i < appleCount; i++) {
  const apple = appleTemplate.cloneNode(true);
  apple.style.display = "block";
  document.getElementById("game").appendChild(apple);
  apples.push({ element: apple, y: Math.random() * -300, speed: 4 + Math.random() * 2 });
}

function resetApple(appleObj) {
  appleObj.y = -60;
  appleObj.element.style.top = appleObj.y + "px";
  appleObj.element.style.left = Math.random() * (window.innerWidth - 40) + "px";
}

// Inicializamos todas
apples.forEach(appleObj => resetApple(appleObj));

// Animación de caída
const gameLoop = setInterval(() => {
  apples.forEach(appleObj => {
    appleObj.y += appleObj.speed;
    appleObj.element.style.top = appleObj.y + "px";

    const appleRect = appleObj.element.getBoundingClientRect();
    const playerRect = player.getBoundingClientRect();

    // Colisión
    if (
      appleRect.bottom >= playerRect.top &&
      appleRect.left < playerRect.right &&
      appleRect.right > playerRect.left
    ) {
      score++;
      scoreText.textContent = "Puntos: " + score;
      resetApple(appleObj);

      // Victoria
      if (score >= 30) {
        winScreen.style.display = "block";
        clearInterval(gameLoop); // Para que no sigan cayendo más manzanas
      }
    }

    // Si se cae
    if (appleObj.y > window.innerHeight) {
      resetApple(appleObj);
    }
  });
}, 20);

