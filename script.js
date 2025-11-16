let display = document.getElementById('display');
let currentInput = '';
let operator = null;
let previousValue = null;

// Handle number & decimal
function handleNumber(num) {
  if (num === '.' && currentInput.includes('.')) return;
  currentInput += num;
  updateDisplay();
}

// Handle operator
function handleOperator(op) {
  if (currentInput === '' && previousValue === null) return;
  if (previousValue !== null && currentInput !== '') {
    calculate();
  } else if (currentInput !== '') {
    previousValue = parseFloat(currentInput);
  }
  operator = op;
  currentInput = '';
}

// Calculate result
function calculate() {
  if (operator === null || currentInput === '') return;
  let result;
  let current = parseFloat(currentInput);

  switch(operator) {
    case '+': result = previousValue + current; break;
    case '-': result = previousValue - current; break;
    case '*': result = previousValue * current; break;
    case '/': result = previousValue / current; break;
  }

  currentInput = result.toString();
  operator = null;
  previousValue = null;
  updateDisplay();
}

// Clear everything
function clearAll() {
  currentInput = '';
  operator = null;
  previousValue = null;
  updateDisplay();
}

// Backspace
function backspace() {
  currentInput = currentInput.slice(0, -1);
  updateDisplay();
}

// Update display
function updateDisplay() {
  display.textContent = currentInput || '0';
}

// Keyboard support
document.addEventListener('keydown', (e) => {
  const key = e.key;

  if (!isNaN(key)) {
    handleNumber(key);
  } else if (key === '.') {
    handleNumber('.');
  } else if (key === '+' || key === '-' || key === '*' || key === '/') {
    handleOperator(key);
  } else if (key === 'Enter' || key === '=') {
    calculate();
  } else if (key === 'Backspace') {
    backspace();
  } else if (key === 'Escape') {
    clearAll();
  }
});
