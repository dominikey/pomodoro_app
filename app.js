const bells = new Audio("./sounds/bell.wav");
const startBtn = document.querySelector(".btn-start");
const minuteDiv = document.querySelector(".minutes");
const secondDiv = document.querySelector(".seconds");

let myInterval;
let totalSeconds = 0;
let isRunning = false; // Cambiado 'state' por un nombre más descriptivo

const updateSeconds = () => {
  if (totalSeconds <= 0) {
    bells.play();
    clearInterval(myInterval);
    isRunning = false;
    return;
  }

  totalSeconds--;

  const minutesLeft = Math.floor(totalSeconds / 60);
  const secondsLeft = totalSeconds % 60;

  // .padStart(2, '0') añade el cero a la izquierda automáticamente si es necesario
  minuteDiv.textContent = minutesLeft.toString().padStart(2, "0");
  secondDiv.textContent = secondsLeft.toString().padStart(2, "0");
};

const appTimer = () => {
  if (isRunning) {
    alert("La sesión ya ha comenzado.");
    return;
  }

  const sessionAmount = Number.parseInt(minuteDiv.textContent, 10);

  if (Number.isNaN(sessionAmount) || sessionAmount <= 0) {
    alert("Por favor, ingresa un tiempo válido.");
    return;
  }

  isRunning = true;
  totalSeconds = sessionAmount * 60;

  // Ejecutamos una vez inmediatamente para que el usuario vea el cambio sin esperar 1 segundo
  updateSeconds();
  myInterval = setInterval(updateSeconds, 1000);
};

startBtn.addEventListener("click", appTimer);
