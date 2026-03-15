const calculator = document.querySelector(".calculator");
const display = document.getElementById("display");

let firstNumber = "";
let Operator = "";
let secondNumber = "";
let resultShown = false;

calculator.addEventListener("click", (event) => {
  if (event.target.tagName != "BUTTON") {
    return;
  }
  const val = event.target.textContent; // targent on current element or hold curr element 

  // check val is number or not

  if (!isNaN(val) || val === ".") {
    // display logic fix 
    if (resultShown === true) {
      display.value = "";
      resultShown = false;
    }
    display.value += val;
  }

  // console.log(val);

  if (val === "+" || val === "-" || val === "*" || val === "/" || val === "%") {
    firstNumber = display.value;
    Operator = val;
    display.value = "";
  }

  // Equal to

  if (val === "=") {
    secondNumber = display.value;
    // console.log(firstNumber)
    // console.log(Operator)
    // console.log(secondNunber)
    let result;

    if (Operator === "+") {
      result = Number(firstNumber) + Number(secondNumber);
    } else if (Operator === "-") {
      result = Number(firstNumber) - Number(secondNumber);
    } else if (Operator === "*") {
      result = Number(firstNumber) * Number(secondNumber);
    } else if (Operator === "%") {
      result = Number(firstNumber) % Number(secondNumber);
    } else {
      result = Number(firstNumber) / Number(secondNumber);
    }

    // push result into display
    display.value = result;
    resultShown = true;
  }
  // AC button
  if (val === "AC") {
    display.value = "";
  }

  // DELETE button
  if (val === "DE") {
    display.value = display.value.slice(0, -1); // "125" --> slice(0,3)
    // display.value = display.value.slice(0, display.value.length - 1 );

    console.log(display.value.length);
  }
});
