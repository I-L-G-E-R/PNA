// =========================================
// ПЕРЕМЕННЫЕ СОСТОЯНИЯ КАЛЬКУЛЯТОРА
// =========================================
let firstValue = 0;
let secondValue = null;
let operator = null;
let displayValue = '0';

// DOM элементы
const resultDisplay = document.getElementById('result');
const historyContainer = document.getElementById('history');
const wrapper = document.getElementById('calcWrapper');
const calcBlock = document.getElementById('calcBlock');
const radio = document.getElementById('radioToggle');

// =========================================
// ЛОГИКА ОТОБРАЖЕНИЯ И ИСТОРИИ
// =========================================
function updateDisplay() {
    // Если число слишком длинное, используем экспоненциальную запись
    if (displayValue.length > 12) {
        resultDisplay.innerText = Number(displayValue).toPrecision(8);
    } else {
        resultDisplay.innerText = displayValue;
    }
}

function addToHistory(entry) {
    const newEntry = document.createElement('div');
    newEntry.className = 'history-item';
    newEntry.innerText = entry;
    historyContainer.prepend(newEntry);

    // Ограничение: храним только 15 последних записей
    if (historyContainer.children.length > 15) {
        historyContainer.removeChild(historyContainer.lastChild);
    }
}

function formatNum(num) {
    return num < 0 ? `(${num})` : num;
}

// =========================================
// МАТЕМАТИЧЕСКИЕ ОПЕРАЦИИ
// =========================================
function inputDigit(digit) {
    // Очистка после ошибок или бесконечности
    if (displayValue === 'Ошибка' || displayValue === 'Infinity' || displayValue === '-Infinity') {
        clearAll();
    }
    
    if (operator === null) {
        displayValue = (displayValue === '0') ? digit.toString() : displayValue + digit;
        firstValue = parseFloat(displayValue);
    } else {
        if (secondValue === null) {
            displayValue = digit.toString();
        } else {
            displayValue += digit;
        }
        secondValue = parseFloat(displayValue);
    }
    updateDisplay();
}

function inputDecimal() {
    if (displayValue === 'Ошибка' || displayValue === 'Infinity') clearAll();
    if (!displayValue.includes('.')) {
        displayValue += '.';
        updateDisplay();
    }
}

function handleOperator(nextOperator) {
    if (operator && secondValue !== null) {
        performCalculation();
    }
    operator = nextOperator;
}

function performCalculation() {
    if (operator === null || secondValue === null) return;

    let result = 0;
    let opSymbol = operator === 'x' ? '*' : operator;

    switch (operator) {
        case '+': result = firstValue + secondValue; break;
        case '-': result = firstValue - secondValue; break;
        case 'x': result = firstValue * secondValue; break;
        case '/': 
            if (secondValue === 0) {
                displayValue = "Ошибка";
                updateDisplay();
                firstValue = 0; secondValue = null; operator = null;
                return;
            }
            result = firstValue / secondValue; 
            break;
    }

    addToHistory(`${formatNum(firstValue)} ${opSymbol} ${formatNum(secondValue)} = ${result}`);
    
    displayValue = result.toString();
    firstValue = result;
    secondValue = null;
    operator = null;
    updateDisplay();
}

function handleFactorial() {
    if (displayValue === 'Infinity' || displayValue === 'Ошибка') return;

    let n = Math.floor(parseFloat(displayValue));
    let resultValue;

    if (n < 0) {
        resultValue = "Ошибка";
    } else if (n > 170) {
        resultValue = "Infinity"; 
    } else if (n === 0 || n === 1) {
        resultValue = "1";
    } else {
        let res = 1;
        for (let i = 2; i <= n; i++) res *= i;
        resultValue = res.toString();
    }

    addToHistory(`${n}! = ${resultValue}`);
    displayValue = resultValue;
    
    if (operator === null) firstValue = parseFloat(resultValue);
    else secondValue = parseFloat(resultValue);
    
    updateDisplay();
}

function clearAll() {
    firstValue = 0; secondValue = null; operator = null; displayValue = '0';
    updateDisplay();
}

function toggleSign() {
    displayValue = (parseFloat(displayValue) * -1).toString();
    if (operator === null) firstValue = parseFloat(displayValue);
    else secondValue = parseFloat(displayValue);
    updateDisplay();
}

function handlePercent() {
    let oldVal = parseFloat(displayValue);
    displayValue = (oldVal / 100).toString();
    addToHistory(`${formatNum(oldVal)}% = ${displayValue}`);
    if (operator === null) firstValue = parseFloat(displayValue);
    else secondValue = parseFloat(displayValue);
    updateDisplay();
}

// =========================================
// ЛОГИКА ПЕРЕМЕЩЕНИЯ И СВЕРТЫВАНИЯ
// =========================================
let isDragging = false;
let wasMoved = false; 
let startX, startY, initialX, initialY;

function toggleCalc() {
    if (calcBlock.classList.contains('hidden')) {
        calcBlock.classList.remove('hidden');
        radio.style.display = 'none';
    } else {
        calcBlock.classList.add('hidden');
        radio.style.display = 'flex';
    }
}

// Открытие при клике на рацию (с проверкой на перенос)
radio.onclick = function() {
    if (!wasMoved) toggleCalc();
};

wrapper.addEventListener('mousedown', function(e) {
    // Не тащим, если нажали на кнопки калькулятора
    if (e.target.closest('.my-btn') || e.target.closest('.close-btn')) return;

    isDragging = true;
    wasMoved = false; 
    
    startX = e.clientX;
    startY = e.clientY;
    
    const rect = wrapper.getBoundingClientRect();
    initialX = rect.left;
    initialY = rect.top;

    wrapper.style.cursor = 'grabbing';
});

document.addEventListener('mousemove', function(e) {
    if (!isDragging) return;

    const dx = e.clientX - startX;
    const dy = e.clientY - startY;

    if (Math.abs(dx) > 5 || Math.abs(dy) > 5) {
        wasMoved = true;
    }

    wrapper.style.left = (initialX + dx) + 'px';
    wrapper.style.top = (initialY + dy) + 'px';
    wrapper.style.right = 'auto';
});

document.addEventListener('mouseup', function() {
    isDragging = false;
    wrapper.style.cursor = 'default';
});

// =========================================
// ПРИВЯЗКА СОБЫТИЙ К КНОПКАМ
// =========================================
document.addEventListener('DOMContentLoaded', () => {
    // Цифры
    for (let i = 0; i <= 9; i++) {
        document.getElementById(`btn_digit_${i}`).onclick = () => inputDigit(i);
    }
    // Операции
    document.getElementById('btn_digit_dot').onclick = inputDecimal;
    document.getElementById('btn_op_plus').onclick = () => handleOperator('+');
    document.getElementById('btn_op_minus').onclick = () => handleOperator('-');
    document.getElementById('btn_op_mult').onclick = () => handleOperator('x');
    document.getElementById('btn_op_div').onclick = () => handleOperator('/');
    document.getElementById('btn_op_equal').onclick = performCalculation;
    document.getElementById('btn_op_fact').onclick = handleFactorial;
    document.getElementById('btn_op_clear').onclick = clearAll;
    document.getElementById('btn_op_sign').onclick = toggleSign;
    document.getElementById('btn_op_percent').onclick = handlePercent;
    document.getElementById('btn_op_div').onclick = () => handleOperator('/');

// ПОДДЕРЖКА КЛАВИАТУРЫ
document.addEventListener('keydown', function(event) {
    
    const key = event.key;

    
    if (key >= '0' && key <= '9') {
        inputDigit(parseInt(key));
    }
    
    else if (key === '+') {
        handleOperator('+');
    }
    else if (key === '-') {
        handleOperator('-');
    }
    else if (key === '*' || key === 'x' || key === 'X') {
        handleOperator('x'); 
    }
    else if (key === '/') {
        event.preventDefault(); 
        handleOperator('/');
    }
    
    else if (key === 'Enter' || key === '=') {
        event.preventDefault(); 
        performCalculation();
    }
    
    else if (key === '.' || key === ',') {
        inputDecimal();
    }
    
    else if (key === 'Escape' || key === 'Delete') {
        clearAll();
    }
    
    else if (key === '!') {
        handleFactorial();
    }
    // Проценты
    else if (key === '%') {
        handlePercent();
    }
    
    else if (key === 'Backspace') {
        if (displayValue === 'Ошибка' || displayValue === 'Infinity') {
            clearAll();
        } else if (displayValue.length > 1) {
            displayValue = displayValue.slice(0, -1);
        } else {
            displayValue = '0';
        }
        
        // Синхронизируем память калькулятора с экраном после удаления
        if (operator === null) {
            firstValue = parseFloat(displayValue) || 0;
        } else {
            secondValue = parseFloat(displayValue) || 0;
        }
        updateDisplay();
    }
});
});