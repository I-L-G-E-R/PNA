Лабораторная работа 2<br>
<br>
Задание: Создание калькулятора. Функции на JavaScript. Реализовать в калькуляторе индивидуальную операцию по вашей теме, функция должна быть встроена в логику калькулятора без дополнительных окон, alert<br>
Порядок показа: показать и объяснить индивидуальную операцию. Объяснить как связана кнопка = и код программы. Как по этапа происходит сложение в программме.<br>
Контрольные вопросы: объясните, как связана кнопка = с кодом лабораторной; объясните от начала до конца, что проиходит при сложении двух чисел (что нажимает пользователь, что происходит в коде);
напишите класс кнопки, которая выводит количество нажатий; напишите код поиска максимального элемента в массиве<br>
<br>
Методические указания<br>
<br>
Листинг кода:<br>
calculator.html:
```html
<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <title>Расчеты — Линкор Ямато</title>
    <link rel="stylesheet" href="main_styles.css">
</head>
<body>

    <header class="site-header">
        <div class="header-container">
            <a href="main_calculator.html">
                <img src="emblem.png" alt="Эмблема" class="logo-image">
            </a>
        </div>
    </header>

    <div class="calc-page-layout">
        <main class="calc-main-content">
            <h1 class="article-title">Сражения в Тихом океане</h1>
            
            <div class="article-body">
                <img src="yamato.jpg" alt="Ямато" class="floated-image">
                <div class="article-text">
                    <h3>Расход топлива линкора «Ямато»</h3>
                    <p>Легендарный японский линкор «Ямато» (68 000 тонн) потреблял около <b>16 тонн мазута в час</b> на крейсерской скорости 25 узлов. Расстояние от базы в Куре до залива Лейте (Филиппины) — примерно 2500 км.</p>
                    <p>Проверьте на калькуляторе: 16 * 54 * 2 = ?</p>
                </div>
            </div>
        </main>
    </div>

    <div id="calcWrapper" class="calculator-wrapper">
        
        <div id="radioToggle" class="radio-toggle">
            <div class="antenna"></div>
            <div class="speaker-grill"></div>
            <div class="radio-label">ЯМАТО-01</div>
            <div class="radio-btn"></div>
        </div>

        <div id="calcBlock" class="calculator-block hidden">
            <div class="calc-header">
    <button class="close-btn" onclick="toggleCalc()" title="Свернуть в рацию"></button>
    <div class="calc-tag">ВЫЧИСЛЕНИЯ</div>
</div>
            
            <div class="calc-container">
                <div class="calc-controls">
                    <div id="result" class="result">0</div>
                    <div class="calc-buttons">
                        <div class="row">
                            <button class="my-btn secondary" id="btn_op_clear">C</button>
                            <button class="my-btn secondary" id="btn_op_sign">+/-</button>
                            <button class="my-btn secondary" id="btn_op_percent">%</button>
                            <button class="my-btn primary" id="btn_op_div">/</button>
                        </div>
                        <div class="row">
                            <button class="my-btn" id="btn_digit_7">7</button>
                            <button class="my-btn" id="btn_digit_8">8</button>
                            <button class="my-btn" id="btn_digit_9">9</button>
                            <button class="my-btn primary" id="btn_op_mult">x</button>
                        </div>
                        <div class="row">
                            <button class="my-btn" id="btn_digit_4">4</button>
                            <button class="my-btn" id="btn_digit_5">5</button>
                            <button class="my-btn" id="btn_digit_6">6</button>
                            <button class="my-btn primary" id="btn_op_minus">-</button>
                        </div>
                        <div class="row">
                            <button class="my-btn" id="btn_digit_1">1</button>
                            <button class="my-btn" id="btn_digit_2">2</button>
                            <button class="my-btn" id="btn_digit_3">3</button>
                            <button class="my-btn primary" id="btn_op_plus">+</button>
                        </div>
                        <div class="row">
                            <button class="my-btn" id="btn_digit_0">0</button>
                            <button class="my-btn" id="btn_digit_dot">.</button>
                            <button class="my-btn primary" id="btn_op_equal">=</button>
                            <button class="my-btn primary" id="btn_op_fact">!</button>
                        </div>
                    </div>
                </div>

                <div class="history-column">
                    <div class="history-label">ЖУРНАЛ СОБЫТИЙ</div>
                    <div id="history" class="calc-history">
                        <div class="history-item">Система готова...</div>
                    </div>
                </div>
            </div>

            <div class="gun gun-top-left"></div>
            <div class="gun gun-top-right"></div>
            <div class="gun gun-side-left"></div>
            <div class="gun gun-side-right"></div>
        </div>
    </div>

    <script src="calculator.js"></script>
</body>
</html>
```
calculator.js:
```js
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
```
