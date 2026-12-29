// DOM selections
const previousDisplay = document.getElementById("previousDisplay");
const currentDisplay = document.getElementById("currentDisplay");
const numberButtons = document.querySelectorAll("[data-number]");
const clearBtn = document.querySelector('[data-action= "clear"]');
const deleteBtn = document.querySelector('[data-action = "delete"]');
const operatorButtons = document.querySelectorAll("[data-operator]");
const equalToBtn = document.querySelector('[data-action = "calculate"]');
const decimalButton = document.querySelector('[data-action="decimal"]');

// variables for numbers calculation
let firstOperand = null;
let operator = null;
let secondOperand = null;
let calculationFinished = false;

// event listener for numbers btn click
numberButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (currentDisplay.textContent === "0" || calculationFinished) {
      currentDisplay.textContent = btn.dataset.number;

      calculationFinished = false;
    } else {
      currentDisplay.textContent += btn.dataset.number;
    }
  });
});

// event listener to clear currentDisplayed number
clearBtn.addEventListener("click", () => {
  currentDisplay.textContent = "0";
  previousDisplay.textContent = "0";

  firstOperand = null;
  operator = null;
  secondOperand = null;
  calculationFinished = false;
});

// delete btn event listener to delete last
// number and set to zero if the last number
// produces an empty string
deleteBtn.addEventListener("click", () => {
  currentDisplay.textContent =
    currentDisplay.textContent.slice(0, length - 1) || "0"; // slice extracts part of a string
});

// event listener for calculating for firstOperan
operatorButtons.forEach((button) => {
  button.addEventListener("click", () => {
    if (operator === null) {
      firstOperand = Number(currentDisplay.textContent);
    }
    operator = button.dataset.operator;
    calculationFinished = false;
    currentDisplay.textContent = "0";
    previousDisplay.textContent = `${firstOperand} ${operator}`;
  });
});

// equalTo event listener to calculate for the two operands
equalToBtn.addEventListener("click", () => {
  if (operator === null || firstOperand === null) {
    return;
  }
  secondOperand = Number(currentDisplay.textContent);

  let result;

  switch (operator) {
    case "+":
      result = firstOperand + secondOperand;
      break;

    case "-":
      result = firstOperand - secondOperand;
      break;

    case "*":
      result = firstOperand * secondOperand;
      break;

    case "/":
      if (secondOperand === 0) {
        result = "Error";
      } else {
        result = firstOperand / secondOperand;
      }
      break;
  }

  calculationFinished = true;
  currentDisplay.textContent = result;
  previousDisplay.textContent = `${firstOperand} ${operator} ${secondOperand}`;

  operator = null;
});

decimalButton.addEventListener("click", () => {
  if (calculationFinished) {
    currentDisplay.textContent = "0.";
    calculationFinished = false;
    return;
  }

  if (!currentDisplay.textContent.includes(".")) {
    currentDisplay.textContent += ".";
  }
});


// keyboard eventListener
document.addEventListener("keydown", (event) => {
  const key = event.key;

  if (key >= "0" && key <= "9") {
    const numberButton = document.querySelector(`[data-number = "${key}"]`);

    numberButton.click();
  } else if (["+", "-", "*", "/"].includes(key)) {
    const operatorButton = document.querySelector(`[data-operator = "${key}"]`);
    operatorButton.click();
  } else if (key === "Enter" || key === "=") {
    // console.log(event.key);
    equalToBtn.click();
  } else if (key === ".") {
    decimalButton.click();
  } else if (key === "Backspace") {
    deleteBtn.click();
  } else if (key === "Escape") {
    clearBtn.click();
  }
});
