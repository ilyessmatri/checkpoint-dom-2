var button = document.getElementById("btn");
var box = document.getElementById("box");
console.log(box);

function getRandomColor() {
  var hexChars = [
    "0",
    "1",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    "a",
    "b",
    "c",
    "d",
    "e",
    "f",
  ];
  var hex = "#";
  for (var i = 0; i < 6; i++) {
    hex = hex + hexChars[Math.floor(Math.random() * hexChars.length)];
  }
  return hex;
}
box.style.backgroundColor = getRandomColor();

button.addEventListener("click", function () {
  box.style.backgroundColor = getRandomColor();
});
