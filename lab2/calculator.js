// Состояние калькулятора
let firstValue = 0;       // Первое число
let secondValue = null;   // Второе число
let operator = null;      // Текущая операция
let displayValue = '0';   // То, что видит пользователь

const resultDisplay = document.getElementById('result');

// Функция обновления экрана
function updateDisplay() {
    // Ограничиваем длину числа, чтобы оно не вылезало за границы экрана
    if (displayValue.length > 12) {
        resultDisplay.innerText = Number(displayValue).toPrecision(8);
    } else {
        resultDisplay.innerText = displayValue;
    }
}

// 1. Обработка нажатий на цифры
function inputDigit(digit) {
    if (operator === null) {
        // Формируем первое число
        if (displayValue === '0') {
            displayValue = digit;
        } else {
            displayValue += digit;
        }
        firstValue = parseFloat(displayValue);
    } else {
        // Формируем второе число
        if (secondValue === null || displayValue === firstValue.toString()) {
            displayValue = digit;
        } else {
            displayValue += digit;
        }
        secondValue = parseFloat(displayValue);
    }
    updateDisplay();
}

// 2. Обработка десятичной точки
function inputDecimal() {
    if (!displayValue.includes('.')) {
        displayValue += '.';
        updateDisplay();
    }
}

// 3. Обработка выбора операции (+, -, x, /)
function handleOperator(nextOperator) {
    if (operator && secondValue !== null) {
        // Если уже есть операция и второе число, сначала считаем промежуточный итог
        performCalculation();
    }
    operator = nextOperator;
    // Подсветим кнопку (опционально, для "живости")
    console.log("Выбрана операция:", operator);
}

// 4. Основная математическая логика
function performCalculation() {
    if (operator === null || secondValue === null) return;

    let result = 0;
    switch (operator) {
        case '+': result = firstValue + secondValue; break;
        case '-': result = firstValue - secondValue; break;
        case 'x': result = firstValue * secondValue; break;
        case '/': 
            if (secondValue === 0) {
                displayValue = "Ошибка";
                updateDisplay();
                clearAll();
                return;
            }
            result = firstValue / secondValue; 
            break;
    }

    displayValue = result.toString();
    firstValue = result;
    secondValue = null;
    operator = null;
    updateDisplay();
}

// 5. Сброс (кнопка C)
function clearAll() {
    firstValue = 0;
    secondValue = null;
    operator = null;
    displayValue = '0';
    updateDisplay();
}

// 6. Дополнительные функции (+/-, %)
function toggleSign() {
    displayValue = (parseFloat(displayValue) * -1).toString();
    if (operator === null) firstValue = parseFloat(displayValue);
    else secondValue = parseFloat(displayValue);
    updateDisplay();
}

function handlePercent() {
    displayValue = (parseFloat(displayValue) / 100).toString();
    if (operator === null) firstValue = parseFloat(displayValue);
    else secondValue = parseFloat(displayValue);
    updateDisplay();
}

// --- НАВЕШИВАНИЕ СОБЫТИЙ НА КНОПКИ ---

// Цифры
for (let i = 0; i <= 9; i++) {
    document.getElementById(`btn_digit_${i}`).onclick = () => inputDigit(i.toString());
}

// Точка
document.getElementById('btn_digit_dot').onclick = inputDecimal;

// Операции
document.getElementById('btn_op_plus').onclick = () => handleOperator('+');
document.getElementById('btn_op_minus').onclick = () => handleOperator('-');
document.getElementById('btn_op_mult').onclick = () => handleOperator('x');
document.getElementById('btn_op_div').onclick = () => handleOperator('/');

// Равно
document.getElementById('btn_op_equal').onclick = performCalculation;

// Очистка, Знак, Процент
document.getElementById('btn_op_clear').onclick = clearAll;
document.getElementById('btn_op_sign').onclick = toggleSign;
document.getElementById('btn_op_percent').onclick = handlePercent;

// КЛАВИАТУРНЫЙ ВВОД (чтобы калькулятор был совсем крутым)
document.addEventListener('keydown', (event) => {
    const key = event.key;
    if (/[0-9]/.test(key)) inputDigit(key);
    if (key === '.') inputDecimal();
    if (key === '+') handleOperator('+');
    if (key === '-') handleOperator('-');
    if (key === '*') handleOperator('x');
    if (key === '/') handleOperator('/');
    if (key === 'Enter' || key === '=') performCalculation();
    if (key === 'Escape') clearAll();
});