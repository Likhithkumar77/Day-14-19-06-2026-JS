// Countdown Timer

let timeLeft = 10
const timerDisplay = document.getElementById("timer")
const countdown = setInterval(() => {
timerDisplay.textContent = timeLeft
if (timeLeft === 0) {
    clearInterval(countdown)
    timerDisplay.textContent = "Time's Up!"
}
timeLeft--
}, 1000)
