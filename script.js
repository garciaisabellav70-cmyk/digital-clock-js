const timeElement = document.querySelector("#time");
const dateElement = document.querySelector("#date");

function updateClock() {
  const currentDate = new Date();

  const currentTime = currentDate.toLocaleTimeString("en-US");

  const today = currentDate.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  });

  timeElement.textContent = currentTime;
  dateElement.textContent = today;
}

updateClock();

setInterval(updateClock, 1000);