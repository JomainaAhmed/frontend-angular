//on clicking the button value, it should get incremented and on clicking another button, the value should get decremented.

let count=0;

const display = document.getElementById("count");
const increasebtn = document.getElementById("increase");
const decreasebtn = document.getElementById("decrease");

increasebtn.addEventListener("click", () => {
    count++;
    display.textContent=count;
});

decreasebtn.addEventListener("click", () => {
    count--;
    display.textContent=count;
});