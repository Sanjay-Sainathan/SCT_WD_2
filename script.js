const display = document.getElementById("display");
const buttons = document.querySelectorAll(".buttons button");
const themeToggle = document.getElementById("themeToggle");

let expression = "";

buttons.forEach(btn => {
  btn.addEventListener("click", () => handleInput(btn.innerText));
});

document.addEventListener("keydown", e => {
  const key = e.key;

  if (!isNaN(key) || "+-*/.%".includes(key)) {
    handleInput(key);
  }

  if (key === "Enter") calculate();
  if (key === "Backspace") deleteLast();
  if (key === "Escape") clearAll();
});


function handleInput(value) {
  switch (value) {
    case "AC":
      clearAll();
      break;
    case "DEL":
      deleteLast();
      break;
    case "=":
      calculate();
      break;
    default:
      expression += value;
      display.value = expression;
  }
}

function calculate() {
  try {
    if (expression === "") return;
    const result = Function(`"use strict"; return (${expression})`)();
    display.value = result;
    expression = result.toString();
  } catch {
    display.value = "Error";
    expression = "";
  }
}


function clearAll() {
  expression = "";
  display.value = "";
}

function deleteLast() {
  expression = expression.slice(0, -1);
  display.value = expression;
}


themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light");
  themeToggle.textContent =
    document.body.classList.contains("light") ? "☀️" : "🌙";
});
