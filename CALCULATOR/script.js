// Basic math functions
function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  if (b === 0) return "Nice try 😏"; // divide-by-zero snark
  return a / b;
}

// Operate function
function operate(operator, a, b) {
  switch (operator) {
    case '+':
      return add(a, b);
    case '-':
      return subtract(a, b);
    case '×':
      return multiply(a, b);
    case '÷':
      return divide(a, b);
    default:
      return null;
  }
}

// DOM elements
const display = document.getElementById('display');
const numberButtons = document.querySelectorAll('.btn-number');
const operatorButtons = document.querySelectorAll('.btn-operator');
const clearButton = document.querySelector('.btn-clear');
const equalsButton = document.getElementById('equals');
const decimalButton = document.getElementById('decimal');
const backspaceButton = document.querySelector('.btn-backspace');

// State
let firstOperand = null;
let secondOperand = null;
let currentOperator = null;
let shouldResetScreen = false; // when true, next digit clears display

// Helpers
function resetScreen() {
  display.textContent = '';
  shouldResetScreen = false;
}

function clearCalculator() {
  display.textContent = '0';
  firstOperand = null;
  secondOperand = null;
  currentOperator = null;
  shouldResetScreen = false;
}

function appendNumber(number) {
  // If a result is currently shown or display is "0", replace it
  if (display.textContent === '0' || shouldResetScreen) {
    resetScreen();
  }
  display.textContent += number;
}

function setOperation(operator) {
  // If there is already an operator and we just typed a second number, evaluate first
  if (currentOperator !== null && !shouldResetScreen) {
    evaluate(); // handles 12 + 7, then pressing - → shows 19
  }

  // If operators are pressed consecutively, this just updates the operator, doesn't evaluate
  currentOperator = operator;
  firstOperand = display.textContent;
  shouldResetScreen = true;
}

function evaluate() {
  if (currentOperator === null || shouldResetScreen) return; // nothing to do yet

  secondOperand = display.textContent;

  const a = Number(firstOperand);
  const b = Number(secondOperand);

  const result = operate(currentOperator, a, b);

  if (result === "Nice try 😏") {
    // divide by zero case
    display.textContent = result;
    firstOperand = null;
    secondOperand = null;
    currentOperator = null;
    shouldResetScreen = true;
    return;
  }

  const rounded = Math.round(result * 1000) / 1000; // round to 3 decimal places
  display.textContent = rounded;
  firstOperand = rounded;   // to allow chaining: 12 + 7 - 1 =
  secondOperand = null;
  currentOperator = null;
  shouldResetScreen = true; // next digit starts a new calculation
}

function appendDecimal() {
  if (shouldResetScreen) resetScreen();
  if (display.textContent === '') display.textContent = '0';
  if (display.textContent.includes('.')) return; // prevent 12.3.4
  display.textContent += '.';
}

function backspace() {
  if (shouldResetScreen) return;
  display.textContent = display.textContent.slice(0, -1) || '0';
}

// Event listeners for buttons
numberButtons.forEach(button => {
  button.addEventListener('click', () => {
    appendNumber(button.textContent);
  });
});

operatorButtons.forEach(button => {
  button.addEventListener('click', () => {
    setOperation(button.textContent);
  });
});

equalsButton.addEventListener('click', () => {
  evaluate();
});

clearButton.addEventListener('click', () => {
  clearCalculator();
});

decimalButton.addEventListener('click', () => {
  appendDecimal();
});

backspaceButton.addEventListener('click', () => {
  backspace();
});

// Keyboard support
window.addEventListener('keydown', handleKeyboardInput);

function handleKeyboardInput(e) {
  if (e.key >= '0' && e.key <= '9') appendNumber(e.key);
  if (e.key === '.') appendDecimal();
  if (e.key === '=' || e.key === 'Enter') evaluate();
  if (e.key === 'Backspace') backspace();
  if (e.key === 'Escape') clearCalculator();
  if (['+', '-', '*', '/'].includes(e.key)) handleKeyboardOperator(e.key);
}

function handleKeyboardOperator(key) {
  let op;
  if (key === '+') op = '+';
  if (key === '-') op = '-';
  if (key === '*') op = '×';
  if (key === '/') op = '÷';
  setOperation(op);
}
