let randomNumOne = "";
let randomNumTwo = "";
let genBtn = document.getElementById("btn");
let fieldOne = document.getElementById("f-one");
let fieldTwo = document.getElementById("f-two");
let clipboardOne = document.getElementById("cpy-one");
let clipboardTwo = document.getElementById("cpy-two");

const characters = [
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
  "G",
  "H",
  "I",
  "J",
  "K",
  "L",
  "M",
  "N",
  "O",
  "P",
  "Q",
  "R",
  "S",
  "T",
  "U",
  "V",
  "W",
  "X",
  "Y",
  "Z",
  "a",
  "b",
  "c",
  "d",
  "e",
  "f",
  "g",
  "h",
  "i",
  "j",
  "k",
  "l",
  "m",
  "n",
  "o",
  "p",
  "q",
  "r",
  "s",
  "t",
  "u",
  "v",
  "w",
  "x",
  "y",
  "z",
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
  "~",
  "`",
  "!",
  "@",
  "#",
  "$",
  "%",
  "^",
  "&",
  "*",
  "(",
  ")",
  "_",
  "-",
  "+",
  "=",
  "{",
  "[",
  "}",
  "]",
  ",",
  "|",
  ":",
  ";",
  "<",
  ">",
  ".",
  "?",
  "/",
];

genBtn.addEventListener("click", function () {
  generate();
  render();
});

clipboardOne.addEventListener("click", function () {
  cpyClipboard(1);
});

clipboardTwo.addEventListener("click", function () {
  cpyClipboard(2);
});

function generate() {
  randomNumOne = "";
  randomNumTwo = "";
  for (let i = 1; i <= 14; i++) {
    randomNumOne += characters[Math.floor(Math.random() * characters.length)];
  }
  for (let i = 1; i <= 14; i++) {
    randomNumTwo += characters[Math.floor(Math.random() * characters.length)];
  }
}

function reset() {
  randomNumOne = "";
  randomNumTwo = "";
}

function render() {
  fieldOne.innerHTML = `${randomNumOne}`;
  fieldTwo.innerHTML = `${randomNumTwo}`;
}

function cpyClipboard(btnNum) {
  if (btnNum === 1) {
    navigator.clipboard.writeText(`${randomNumOne}`);
    console.log("Password 1 copied to clipboard!");
  } else if (btnNum === 2) {
    navigator.clipboard.writeText(`${randomNumTwo}`);
    console.log("Password 2 copied to clipboard!");
  }
}

console.log("hello!");
