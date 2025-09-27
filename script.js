// Select elements
const display = document.getElementById("display");
const startBtn = document.getElementById("start");
const stopBtn = document.getElementById("stop");
const resetBtn = document.getElementById("reset");
const lapBtn = document.getElementById("lap");
const themeBtn = document.getElementById("theme");
const lapsList = document.getElementById("laps");

let hours = 0, minutes = 0, seconds = 0, milliseconds = 0;
let timer = null;
let running = false;

// Update display function
function updateDisplay() {
  let h = hours < 10 ? "0" + hours : hours;
  let m = minutes < 10 ? "0" + minutes : minutes;
  let s = seconds < 10 ? "0" + seconds : seconds;
  let ms = milliseconds < 100 ? (milliseconds < 10 ? "00" + milliseconds : "0" + milliseconds) : milliseconds;
  display.innerText = `${h}:${m}:${s}:${ms}`;
}

// Start stopwatch
function startTimer() {
  if (!running) {
    running = true;
    timer = setInterval(() => {
      milliseconds += 10;
      if (milliseconds >= 1000) {
        milliseconds = 0;
        seconds++;
      }
      if (seconds === 60) {
        seconds = 0;
        minutes++;
      }
      if (minutes === 60) {
        minutes = 0;
        hours++;
      }
      updateDisplay();
    }, 10);
  }
}

// Stop stopwatch
function stopTimer() {
  clearInterval(timer);
  running = false;
}

// Reset stopwatch
function resetTimer() {
  clearInterval(timer);
  running = false;
  hours = 0;
  minutes = 0;
  seconds = 0;
  milliseconds = 0;
  updateDisplay();
  lapsList.innerHTML = "";
}

// Record lap
function recordLap() {
  if (running) {
    const lapTime = display.innerText;
    const li = document.createElement("li");
    li.textContent = `Lap ${lapsList.childElementCount + 1}: ${lapTime}`;
    lapsList.appendChild(li);
  }
}

// Toggle theme
function toggleTheme() {
  document.body.classList.toggle("light-mode");
  themeBtn.textContent = document.body.classList.contains("light-mode") ? "🌞 Toggle Theme" : "🌙 Toggle Theme";
}

// Event listeners
startBtn.addEventListener("click", startTimer);
stopBtn.addEventListener("click", stopTimer);
resetBtn.addEventListener("click", resetTimer);
lapBtn.addEventListener("click", recordLap);
themeBtn.addEventListener("click", toggleTheme);

      // Initialize display      
      updateDisplay();
      resetTimer();
