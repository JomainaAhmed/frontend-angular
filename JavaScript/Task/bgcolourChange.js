
const input = document.getElementById("colourInput");

input.addEventListener("input", () => {
    document.body.style.backgroundColor = input.value;
});