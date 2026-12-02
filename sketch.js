
let currentPage = "intro";

let stars = [];
let gameStars = [];

let playerX = 260;
let score = 0;
let gameStarted = false;
let gameWon = false;

let leftHeld = false;
let rightHeld = false;

let secretRevealed = false;


// IMÁGENES DE MOMONGA POR ENLACE

const momongaImages = {
  happy: "https://r2.chiikawawallpaper.com/wallpaper/20260925/70a45533e64a6324a9348d557e3f7f2e.png",

  flying: "https://r2.chiikawawallpaper.com/wallpaper/20260925/385be6e1ad7cc4b79eeae3a050caaacf.png",

  umbrella: "https://r2.chiikawa-wallpaper.com/wallpaper/20260929/07ead5eac59f3e23d7ffdb497e2b2a7e.png",

  waving: "https://ws-blau.com/ex/cikw_bp2/assets/images/card-list/modal-open-07.png"
};


// CREAR CIELO

function createSky() {

  const container = document.getElementById("starsBackground");

  for (let i = 0; i < 75; i++) {

    const star = document.createElement("span");

    star.className = "background-star";

    star.textContent = Math.random() > .5 ? "✦" : "✧";

    star.style.left = Math.random() * 100 + "%";

    star.style.top = Math.random() * 100 + "%";

    star.style.fontSize = (7 + Math.random() * 13) + "px";

    star.style.animationDelay = Math.random() * 4 + "s";

    container.appendChild(star);

  }

}


// CONFIGURACIÓN

function setup() {

  const canvas = createCanvas(520, 300);

  canvas.parent("game-holder");

  pixelDensity(1);

  textFont("Nunito");

  noLoop();

  createSky();

  document.getElementById("giftButton")
    .addEventListener("click", openGift);

  document.getElementById("musicBtn")
    .addEventListener("click", toggleMusic);

  document.getElementById("leftBtn")
    .addEventListener("pointerdown", () => leftHeld = true);

  document.getElementById("rightBtn")
    .addEventListener("pointerdown", () => rightHeld = true);

  ["leftBtn", "rightBtn"].forEach(id => {

    const btn = document.getElementById(id);

    btn.addEventListener("pointerup", releaseButtons);

    btn.addEventListener("pointerleave", releaseButtons);

    btn.addEventListener("pointercancel", releaseButtons);

  });

  drawInitialGame();

}


function releaseButtons() {

  leftHeld = false;

  rightHeld = false;

}


// CAMBIAR PANTALLAS

function showPage(id) {

  const target = document.getElementById(id);

  if (!target) return;

  document.querySelectorAll(".page").forEach(page => {

    page.classList.remove("active");

  });

  target.classList.add("active");

  currentPage = id;

  if (id === "game") {

    if (!gameStarted) resetGame();

    if (!gameWon) loop();

  } else {

    noLoop();

  }

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

}


// ABRIR REGALO Y COMENZAR LA MÚSICA

function openGift() {

  const gift = document.getElementById("giftButton");

  const audio = document.getElementById("birthdayAudio");

  const musicBtn = document.getElementById("musicBtn");

  gift.classList.add("opening");

  audio.volume = 0.5;

  audio.play().then(() => {

    musicBtn.classList.add("active");

  }).catch(error => {

    console.log("No se pudo iniciar la música:", error);

  });

  setTimeout(() => {

    showPage("welcome");

  }, 850);

}


// BOTÓN DE MÚSICA

function toggleMusic() {

  const audio = document.getElementById("birthdayAudio");

  const btn = document.getElementById("musicBtn");

  if (audio.paused) {

    audio.play().then(() => {

      btn.classList.add("active");

    }).catch(error => {

      console.log("Error al reproducir la canción:", error);

      alert("No se pudo reproducir la canción. Comprueba tu conexión a internet.");

    });

  } else {

    audio.pause();

    btn.classList.remove("active");

  }

}


// MENSAJE SECRETO

function revealSecret() {

  const message = document.getElementById("secretText");

  if (!secretRevealed) {

    message.style.display = "block";

    message.textContent = "Escribe tu texto aquí";

    secretRevealed = true;

  } else {

    message.textContent = "Escribe tu texto aquí";

  }

}


// MINIJUEGO

function resetGame() {

  score = 0;

  gameWon = false;

  gameStarted = true;

  playerX = width / 2;

  gameStars = [];

  for (let i = 0; i < 8; i++) {

    gameStars.push({

      x: random(25, width - 25),

      y: random(-350, -10),

      speed: random(1.5, 3),

      size: random(12, 19),

      rotation: random(TWO_PI)

    });

  }

  document.getElementById("score").textContent = "0 / 15";

  document.getElementById("gameStatus").textContent =
    "¡Atrapa todas las estrellitas!";

  loop();

}


// DIBUJAR JUEGO

function draw() {

  if (currentPage !== "game" || gameWon) return;

  background(9, 21, 46);

  drawGameBackground();


  // MOVIMIENTO DEL JUGADOR

  if (keyIsDown(LEFT_ARROW) || leftHeld) {

    playerX -= 5;

  }

  if (keyIsDown(RIGHT_ARROW) || rightHeld) {

    playerX += 5;

  }

  playerX = constrain(playerX, 40, width - 40);


  // ESTRELLAS

  for (let s of gameStars) {

    s.rotation += 0.015;

    drawPrettyStar(s.x, s.y, s.size, s.rotation);

    drawStarTrail(s);

    s.y += s.speed;

    if (s.y > height + 25) {

      s.y = random(-160, -20);

      s.x = random(20, width - 20);

    }


    // RECOGER ESTRELLAS

    if (dist(playerX, 246, s.x, s.y) < 30) {

      score++;

      document.getElementById("score").textContent =
        score + " / 15";

      s.y = random(-180, -20);

      s.x = random(25, width - 25);

      s.speed = random(1.5, 3.2);

      if (score >= 15) {

        winGame();

        return;

      }

    }

  }


  // PERSONAJE JUGADOR

  drawMomongaPlayer(playerX, 246);

  fill(210, 233, 255);

  noStroke();

  textAlign(CENTER);

  textSize(12);

  text("✦ Atrapa las estrellas ✦", width / 2, 23);

}


// FONDO DEL JUEGO

function drawGameBackground() {

  noStroke();

  fill(26, 54, 91, 100);

  ellipse(100, 80, 150, 100);

  ellipse(410, 150, 180, 120);

  fill(238, 222, 174);

  circle(450, 48, 33);

  fill(9, 21, 46);

  circle(440, 39, 31);

  for (let i = 0; i < 22; i++) {

    const x = (i * 73 + 29) % width;

    const y = (i * 47 + 16) % height;

    fill(205, 226, 255, 100 + 100 * sin(frameCount * .04 + i));

    circle(x, y, 2.5);

  }

}


// ESTRELLA BONITA

function drawPrettyStar(x, y, size, rotation) {

  push();

  translate(x, y);

  rotate(rotation);

  noStroke();

  fill(255, 218, 128, 35);

  circle(0, 0, size * 3.5);

  fill(255, 227, 154, 65);

  circle(0, 0, size * 2);

  fill(255, 244, 205);

  stroke(255, 213, 135);

  strokeWeight(1.3);

  beginShape();

  for (let i = 0; i < 10; i++) {

    const angle = -HALF_PI + i * TWO_PI / 10;

    const radius = i % 2 === 0 ? size : size * .43;

    vertex(
      cos(angle) * radius,
      sin(angle) * radius
    );

  }

  endShape(CLOSE);

  noStroke();

  fill(255);

  circle(-2, -3, 3);

  pop();

}


// COLITA DE LUZ DE LAS ESTRELLAS

function drawStarTrail(s) {

  push();

  stroke(255, 222, 150, 65);

  strokeWeight(2);

  line(
    s.x,
    s.y - s.size,
    s.x - 2,
    s.y - s.size * 2.3
  );

  noStroke();

  fill(255, 232, 183, 100);

  circle(s.x - 2, s.y - s.size * 2.5, 3);

  pop();

}


// MOMONGA EN EL JUEGO

function drawMomongaPlayer(x, y) {

  push();

  translate(x, y + sin(frameCount * .1) * 3);

  noStroke();

  fill(113, 193, 229, 40);

  ellipse(0, 0, 95, 55);

  // Cuerpo dibujado como personaje provisional

  fill(255);

  stroke(50, 56, 72);

  strokeWeight(2);

  ellipse(0, 0, 49, 55);

  ellipse(-13, -24, 17, 22);

  ellipse(13, -24, 17, 22);

  // Cola azul

  fill(135, 199, 231);

  arc(29, 3, 44, 43, -HALF_PI, HALF_PI);

  // Cara

  noStroke();

  fill(42, 50, 69);

  ellipse(-9, -3, 5, 7);

  ellipse(9, -3, 5, 7);

  fill(245, 163, 179);

  ellipse(-16, 7, 10, 6);

  ellipse(16, 7, 10, 6);

  stroke(42, 50, 69);

  noFill();

  arc(0, 5, 10, 8, 0, PI);

  pop();

}


// ESCENA INICIAL DEL JUEGO

function drawInitialGame() {

  background(9, 21, 46);

  drawGameBackground();

  for (let i = 0; i < 6; i++) {

    drawPrettyStar(
      70 + i * 75,
      90 + (i % 2) * 35,
      13,
      0
    );

  }

  drawMomongaPlayer(width / 2, 245);

}


// GANAR

function winGame() {

  gameWon = true;

  noLoop();

  document.getElementById("gameStatus").textContent =
    "¡Lo conseguiste! ✨";

  setTimeout(() => {

    showPage("final");

  }, 1000);

}


// CONTROLES CON TECLADO

function keyPressed() {

  if (currentPage === "game" && keyCode === 32) {

    if (gameWon) resetGame();

    return false;

  }

}


// MOVIMIENTO CON MOUSE

function mouseMoved() {

  if (currentPage === "game" && !gameWon) {

    const inside =
      mouseX >= 0 && mouseX <= width &&
      mouseY >= 0 && mouseY <= height;

    if (inside) {

      playerX = constrain(mouseX, 40, width - 40);

    }

  }

}


// CONTROLES TÁCTILES

function touchStarted() {

  if (currentPage === "game" && touches.length) {

    playerX = constrain(
      touches[0].x,
      40,
      width - 40
    );

    return false;

  }

}


function touchMoved() {

  if (currentPage === "game" && touches.length) {

    playerX = constrain(
      touches[0].x,
      40,
      width - 40
    );

    return false;

  }
function openGift() {
  const gift = document.getElementById("giftButton");
  const audio = document.getElementById("birthdayAudio");
  const musicBtn = document.getElementById("musicBtn");

  if (gift) {
    gift.classList.add("opening");
  }

  if (audio) {
    audio.volume = 0.5;
    audio.play().then(() => {
      if (musicBtn) musicBtn.classList.add("active");
    }).catch(error => {
      console.log("No se pudo iniciar la música:", error);
    });
  }

  setTimeout(() => {
    if (typeof showPage === "function") {
      showPage("welcome");
    }
  }, 850);
}
}
