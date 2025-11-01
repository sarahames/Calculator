let display = document.getElementById('display');
let currentNumber = '';
let previousNumber = '';
let currentOperator = '';

function appendNumber(number) {
  currentNumber += number.toString();
  display.value = currentNumber;
}

function appendDecimal() {
  if (!currentNumber.includes('.')) {
    currentNumber += '.';
    display.value = currentNumber;
  }
}

function appendOperator(operator) {
  if (currentNumber !== '') {
    previousNumber = currentNumber;
    currentNumber = '';
    currentOperator = operator;
    display.value = previousNumber + ' ' + operator + ' ';
  }
}

function clearDisplay() {
  currentNumber = '';
  previousNumber = '';
  currentOperator = '';
  display.value = '';
}

function backspace() {
  currentNumber = currentNumber.slice(0, -1);
  display.value = currentNumber;
}

function calculate() {
  if (currentNumber === '' || previousNumber === '') return;

  let result;
  switch (currentOperator) {
    case '+':
      result = parseFloat(previousNumber) + parseFloat(currentNumber);
      break;
    case '-':
      result = parseFloat(previousNumber) - parseFloat(currentNumber);
      break;
    case '*':
      result = parseFloat(previousNumber) * parseFloat(currentNumber);
      break;
    case '/':
      if (parseFloat(currentNumber) !== 0) {
        result = parseFloat(previousNumber) / parseFloat(currentNumber);
      } else {
        result = 'Division by 0 not allowed!';
      }
      break;
    case '%':
      result = parseFloat(previousNumber) % parseFloat(currentNumber);
      break;
    default:
      result = 'Invalid operation';
  }

  display.value = result;
  currentNumber = result.toString();
  previousNumber = '';
  currentOperator = '';
}


document.addEventListener('keydown', (event) => {
    switch (event.key) {
        case '0':
        case '1':
        case '2':
        case '3':
        case '4':
        case '5':
        case '6':
        case '7':
        case '8':
        case '9':
            appendNumber(event.key);
            break;
        case '.':
            appendDecimal();
            break;
        case '+':
        case '-':
        case '*':
        case '/':
        case '%':
            appendOperator(event.key);
            break;
        case '=':
        case 'Enter':
            calculate();
            break;
        case 'Backspace':
            backspace();
            break;
        case 'c':
        case 'C':
            clearDisplay();
            break;
    }
});
