const counter = document.getElementById("counter");
const increaseBtn = document.getElementById("increase");
const decreaseBtn = document.getElementById("decrease");
const resetBtn = document.getElementById("reset");

let count = 0;
decreaseBtn.addEventListener("click", () => {
    count--;
    updateCounter();
});
resetBtn.addEventListener("click", () => {
    count = 0;
    updateCounter();
});
increaseBtn.addEventListener("click", () => {
    count++;
    updateCounter();
});

function updateCounter() {
    counter.textContent = count;
    if (count > 0) counter.style.color = "#2ecc71";
    else if (count < 0) counter.style.color = "#e74c3c";
    else counter.style.color = "#000000ff";
}
