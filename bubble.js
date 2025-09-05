let second = 30;
let score = 0;
let hitnum = 0;
let yourScore = 0;

function makeBubble() {
  let clutter = "";

  for (let i = 1; i <= 168; i++) {
    let rn = Math.floor(Math.random() * 10);
    clutter += `<div class="bubble">${rn}</div>`;
  }
  document.querySelector(".pbtm").innerHTML = clutter;
}

function runTime() {
  let timer = setInterval(function () {
    if (second > 0) {
      second--;
      document.querySelector("#timerval").textContent = second;
    } else {
      clearInterval(timer);
      document.querySelector(
        "#bubble"
      ).textContent = `💥game over💥 your score is 🎉${yourScore}🎉 `;
    }
  }, 1000);
}

function hit() {
  hitnum = Math.floor(Math.random() * 10);
  document.querySelector("#hitval").textContent = hitnum;
}

function newScore() {
  score += 10;
  yourScore = document.querySelector("#scoreval").textContent = score;
}

document.querySelector("#bubble").addEventListener("click", function (balls) {
  let numm = Number(balls.target.textContent);
  if (hitnum === numm) {
    newScore();
    makeBubble();
    hit();
  }
});

makeBubble();
hit();
newScore();
runTime();
