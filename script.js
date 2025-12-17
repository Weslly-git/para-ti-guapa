const player = document.getElementById("player");
const scoreText = document.getElementById("score");
const winScreen = document.getElementById("winScreen");
const leftBtn = document.getElementById("leftBtn");
const rightBtn = document.getElementById("rightBtn");

let score = 0;
let moveDirection = 0; // -1 izquierda, 1 derecha, 0 parado
const speed = 6;

// ---------- Movimiento con botones ----------
function startMove(dir){ moveDirection = dir; }
function stopMove(){ moveDirection = 0; }

leftBtn.addEventListener("touchstart", ()=> startMove(-1));
leftBtn.addEventListener("touchend", stopMove);
rightBtn.addEventListener("touchstart", ()=> startMove(1));
rightBtn.addEventListener("touchend", stopMove);

leftBtn.addEventListener("mousedown", ()=> startMove(-1));
leftBtn.addEventListener("mouseup", stopMove);
rightBtn.addEventListener("mousedown", ()=> startMove(1));
rightBtn.addEventListener("mouseup", stopMove);

// Movimiento contínuo
setInterval(()=>{
  if(moveDirection !== 0){
    const currentX = player.offsetLeft;
    let newX = currentX + moveDirection * speed;
    newX = Math.max(0, Math.min(window.innerWidth - player.offsetWidth, newX));
    player.style.left = newX + "px";
  }
},16);

// ---------- Manzanas ----------
const appleTemplate = document.querySelector(".fruit");
const appleCount = 4;
const apples = [];

for(let i=0;i<appleCount;i++){
  const apple = appleTemplate.cloneNode(true);
  apple.style.display = "block";
  document.getElementById("game").appendChild(apple);
  apples.push({element: apple, y: Math.random()*-300, speed:4 + Math.random()*2});
}

function resetApple(a){
  a.y = -60;
  a.element.style.top = a.y + "px";
  a.element.style.left = Math.random()*(window.innerWidth - 40) + "px";
}

apples.forEach(a => resetApple(a));

const gameLoop = setInterval(()=>{
  apples.forEach(a=>{
    a.y += a.speed;
    a.element.style.top = a.y + "px";

    const appleRect = a.element.getBoundingClientRect();
    const playerRect = player.getBoundingClientRect();

    if(
      appleRect.bottom >= playerRect.top &&
      appleRect.left < playerRect.right &&
      appleRect.right > playerRect.left
    ){
      score++;
      scoreText.textContent = "Puntos: " + score;
      resetApple(a);

      if(score>=30){
        winScreen.style.display = "block";
        clearInterval(gameLoop);
      }
    }

    if(a.y > window.innerHeight){
      resetApple(a);
    }
  });
},20);
