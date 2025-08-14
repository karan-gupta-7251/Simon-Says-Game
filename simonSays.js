let gameSeq = [];
let userSeq = [];
let btns = ["pink", "blue", "brown", "purple"];

let started = false;
let level = 0;

document.addEventListener("keypress", function () {
  if (!started) {
    started = true;
    levelUp();
  }
});

let h2 = document.querySelector("h2");

function levelUp() {
  userSeq = [];
  level++;
  h2.innerHTML = `Level ${level}`;
  let randIdx = Math.floor(Math.random() * btns.length);
  let randColor = btns[randIdx];
  gameSeq.push(randColor);
  let randBtn = document.querySelector(`.${randColor}`);
  btnFlash(randBtn);
}

function btnFlash(btn) {
  btn.classList.add("flash");
  setTimeout(() => {
    btn.classList.remove("flash");
  }, 250);
}

function btnPress() {
  let btn = this;
  userColor = btn.getAttribute("id");
  userSeq.push(userColor);

  checkAns(userSeq.length - 1);
}

let allBtn = document.querySelectorAll(".boxs");

for (let btn of allBtn) {
  btn.addEventListener("click", btnPress);
}

function checkAns(idx) {
  if (userSeq[idx] === gameSeq[idx]) {
    if (userSeq.length === gameSeq.length) {
      setTimeout(() => {
        levelUp();
      }, 500);
    }
  } else {
    h2.innerHTML = `Game Over! Your score is  ${level} Press any key to start again`;
    updateScore(level);
    reset();
  }
}

function reset() {
  started = false;
  gameSeq = [];
  userSeq = [];
  level = 0;
}

function updateScore(score) {
  let highScore = localStorage.getItem("highScore") || 0;
  if (score > highScore) {
    localStorage.setItem("highScore", score);
    highScore = score;
  }
  let h3 = document.querySelector("h3");
  h3.innerHTML = `Highest score: ${highScore}`;
}
