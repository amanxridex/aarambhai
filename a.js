let spinning = false;

function startRoulette() {
  if (spinning) return;
  spinning = true;

  const timerEl = document.getElementById("timer");
  const wheel = document.getElementById("wheel");
  const ball = document.getElementById("ball");
  const resultEl = document.getElementById("result");

  let timeLeft = 5;
  timerEl.innerText = timeLeft;
  resultEl.innerText = "Spinning...";

  const countdown = setInterval(() => {
    timeLeft--;
    timerEl.innerText = timeLeft;

    if (timeLeft <= 0) {
      clearInterval(countdown);
      spinWheel();
    }
  }, 1000);

  function spinWheel() {
    const randomNumber = Math.floor(Math.random() * 37); // 0-36
    const degreePerNumber = 360 / 37;
    const targetDegree = 360 * 6 + randomNumber * degreePerNumber;

    wheel.style.transition = "transform 4s cubic-bezier(0.25, 0.1, 0.25, 1)";
    ball.style.transition = "transform 4s cubic-bezier(0.25, 0.1, 0.25, 1)";

    wheel.style.transform = `rotate(${targetDegree}deg)`;
    ball.style.transform = `rotate(${-targetDegree}deg)`;

    setTimeout(() => {
      resultEl.innerText = `🎯 RESULT: ${randomNumber}`;
      spinning = false;
    }, 4200);
  }
}
