let count = 0;
const countDisplay = document.getElementById("count");

document.getElementById("increase").onclick = function () {
  count += 1;
  countDisplay.textContent = count;
};

document.getElementById("decrease").onclick = function () {
  if (count > 0) {
    count -= 1;
    countDisplay.textContent = count;
  }
};

document.getElementById("reset").onclick = function () {
  count = 0;
  countDisplay.textContent = count;
};

