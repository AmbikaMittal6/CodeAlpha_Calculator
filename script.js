const previousOperandText = document.getElementById('previous-operand');
const currentOperandText = document.getElementById('current-operand');
const numberButtons = document.querySelectorAll('[data-number]');
const operatorButtons = document.querySelectorAll('[data-operator]');
const clearButton = document.querySelector('[data-action="clear"]');
const deleteButton = document.querySelector('[data-action="delete"]');
const equalsButton = document.querySelector('[data-action="equals"]');

let currentOperand = '0';
let previousOperand = '';
let operation = undefined;

function clear() {
  currentOperand = '0';
  previousOperand = '';
  operation = undefined;
}

function deleteNumber() {
  if (currentOperand === 'Error') {
    clear();
    return;
  }
  if (currentOperand.length === 1) {
    currentOperand = '0';
  } else {
    currentOperand = currentOperand.slice(0, -1);
  }
}

function appendNumber(number) {
  if (currentOperand === 'Error') currentOperand = '0';
  if (number === '.' && currentOperand.includes('.')) return;
  if (currentOperand === '0' && number !== '.') {
    currentOperand = number;
  } else {
    currentOperand += number;
  }
}

function chooseOperator(op) {
  if (currentOperand === 'Error') return;
  if (currentOperand === '' && previousOperand !== '') {
    operation = op;
    return;
  }
  if (previousOperand !== '') {
    compute();
  }
  operation = op;
  previousOperand = currentOperand;
  currentOperand = '';
}

function compute() {
  const prev = parseFloat(previousOperand);
  const current = parseFloat(currentOperand);
  if (isNaN(prev) || isNaN(current)) return;

  let computation;
  switch (operation) {
    case '+':
      computation = prev + current;
      break;
    case '−':
      computation = prev - current;
      break;
    case '×':
      computation = prev * current;
      break;
    case '÷':
      if (current === 0) {
        currentOperand = 'Error';
        previousOperand = '';
        operation = undefined;
        return;
      }
      computation = prev / current;
      break;
    default:
      return;
  }

  currentOperand = Math.round(computation * 100000000) / 100000000 + '';
  operation = undefined;
  previousOperand = '';
}

function updateDisplay() {
  currentOperandText.textContent = currentOperand || '0';
  if (operation != null) {
    previousOperandText.textContent = `${previousOperand} ${operation}`;
  } else {
    previousOperandText.textContent = '';
  }
}

// Button Click Events
numberButtons.forEach((button) => {
  button.addEventListener('click', () => {
    appendNumber(button.dataset.number);
    updateDisplay();
  });
});

operatorButtons.forEach((button) => {
  button.addEventListener('click', () => {
    chooseOperator(button.dataset.operator);
    updateDisplay();
  });
});

equalsButton.addEventListener('click', () => {
  compute();
  updateDisplay();
});

clearButton.addEventListener('click', () => {
  clear();
  updateDisplay();
});

deleteButton.addEventListener('click', () => {
  deleteNumber();
  updateDisplay();
});


document.addEventListener('keydown', (e) => {
  if ((e.key >= '0' && e.key <= '9') || e.key === '.') {
    appendNumber(e.key);
    updateDisplay();
  } else if (e.key === '+') {
    chooseOperator('+');
    updateDisplay();
  } else if (e.key === '-') {
    chooseOperator('−');
    updateDisplay();
  } else if (e.key === '*') {
    chooseOperator('×');
    updateDisplay();
  } else if (e.key === '/') {
    e.preventDefault();
    chooseOperator('÷');
    updateDisplay();
  } else if (e.key === 'Enter' || e.key === '=') {
    e.preventDefault();
    compute();
    updateDisplay();
  } else if (e.key === 'Backspace') {
    deleteNumber();
    updateDisplay();
  } else if (e.key === 'Escape') {
    clear();
    updateDisplay();
  }
});
