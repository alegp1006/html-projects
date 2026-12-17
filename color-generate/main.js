const hex = [1, 2, 3, 4, 5, 6, 7, 8, 9, "A", "B", "C", "D", "E", "F"];

const color = document.querySelector(".color");
const button = document.getElementById("btn");

button.addEventListener("click", () => {
  let newColor = "#";

  for (let i = 0; i < 6; i++) {
    newColor += hex[getRandomNum()];
  }
  color.textContent = newColor;
  document.body.style.backgroundColor = newColor;
  ``;
});

function getRandomNum() {
  return Math.floor(Math.random() * hex.length);
}
