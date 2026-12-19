const hourHand = document.querySelector(".hour-hand");
const minuteHand = document.querySelector(".minute-hand");
const secondHand = document.querySelector(".second-hand");

(() => {
  const updateClock = () => {
    const currentDate = new Date();

    hourHand.style.transform = `rotateZ(${currentDate.getHours() * 30}deg)`;
    minuteHand.style.transform = `rotateZ(${currentDate.getMinutes() * 6}deg)`;
    secondHand.style.transform = `rotateZ(${currentDate.getSeconds() * 6}deg)`;
  };

  updateClock();
  setInterval(updateClock, 1000);
})();
