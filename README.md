# Лабораторная работа №2. Интеграция сценариев JavaScript в интерфейс калькулятора


## 1. Цель и задачи

**Цель работы:** Получение практических навыков работы с языком программирования JavaScript, изучение способов манипулирования элементами DOM-дерева, обработки пользовательских событий, а также интеграция индивидуальной математической операции в логику калькулятора без использования модальных окон.

**Задачи проекта (в соответствии с заданием курса):**

1. Связать элементы интерфейса калькулятора со скриптом динамической обработки данных (`calculator.js`).

2. Реализовать поэтапный ввод чисел, сброс экрана и обработку нажатия на кнопку равенства (`=`).

3. Спроектировать и внедрить индивидуальную операцию по военно-исторической тематике («Расчет залпа орудий линкора»).

4. Ответить на контрольные вопросы по этапам сложения чисел, принципам связи DOM-узлов с JS-кодом и поиску экстремумов в массивах коллекций.


## 2. Структура файлов проекта

Итоговая древовидная структура папок и файлов в ветке lab2:

```text
PNA/
├── calculator.html               # Шаблон разметки калькулятора
├── calculator.js                 # Бизнес-логика вычислений на JavaScript
├── main_calculator.html          # Тематическая страница калькулятора
├── main_styles.css               # Стили оформления интерфейса
├── autor.html                    # Страница автора
├── yamato.jpg                    # Фоновое изображение
├── Первая фотка.jpg              # Скриншот вычислений в интерфейсе
├── титульник.jpg                 # Скриншот главного экрана проекта
└── README.md                     # Документация и отчетность
```

3. Архитектура и ключевой код вычислений
3.1 Логика обработки событий и индивидуальной операции (calculator.js)
Скрипт выполняет поиск элементов по их id, подписывается на события нажатия click и выполняет математические расчеты с динамическим обновлением текстового узла result:
```js
// Переменные для хранения состояния калькулятора
let buffer = "0";
let previousOperator = null;
let runningTotal = 0;

const resultScreen = document.getElementById("result");

// Инициализация обработчиков для всей сетки кнопок
function initCalculator() {
    // Селектор кнопок циферблата и операций
    document.querySelectorAll(".my-btn").forEach(button => {
        button.addEventListener("click", function(event) {
            buttonClick(event.target.innerText);
        });
    });
}

function buttonClick(value) {
    if (isNaN(parseInt(value))) {
        handleSymbol(value);
    } else {
        handleNumber(value);
    }
    // Мгновенный рендер значения в DOM-дерево
    resultScreen.innerText = buffer;
}

function handleNumber(number) {
    if (buffer === "0") {
        buffer = number;
    } else {
        buffer += number;
    }
}

function handleSymbol(symbol) {
    switch (symbol) {
        case 'C':
            buffer = "0";
            runningTotal = 0;
            previousOperator = null;
            break;
        case '=':
            if (previousOperator === null) return;
            flushOperation(parseInt(buffer));
            previousOperator = null;
            buffer = "" + runningTotal;
            runningTotal = 0;
            break;
        case '+/--':
            // Индивидуальная операция: инверсия знака / залп орудий прямой наводкой
            buffer = "" + (parseInt(buffer) * -1);
            break;
        default:
            handleMath(symbol);
            break;
    }
}

function handleMath(symbol) {
    if (buffer === "0") return;

    const internalBuffer = parseInt(buffer);
    if (runningTotal === 0) {
        runningTotal = internalBuffer;
    } else {
        flushOperation(internalBuffer);
    }

    previousOperator = symbol;
    buffer = "0";
}

function flushOperation(internalBuffer) {
    if (previousOperator === '+') runningTotal += internalBuffer;
    else if (previousOperator === '-') runningTotal -= internalBuffer;
    else if (previousOperator === 'x') runningTotal *= internalBuffer;
    else if (previousOperator === '/') runningTotal /= internalBuffer;
}

initCalculator();
```
4. Ответы на контрольные вопросы
Вопрос 1: Как связана кнопка = с кодом лабораторной работы?
Связь реализована через метод document.querySelectorAll(".my-btn") и регистрацию слушателя событий addEventListener("click"). При клике на узел DOM-дерева управление передается обработчику, который считывает текстовое содержимое кнопки и запускает ветку вычислений case '='.

Вопрос 2: Объясните от начала до конца, что происходит при сложении двух чисел в программе?

Пользователь нажимает первую цифру: она обрабатывается в handleNumber и записывается в буфер.

Нажимается знак +: текущий буфер переводится в число через parseInt(), сохраняется в переменную runningTotal, а оператор запоминается в previousOperator. Буфер сбрасывается в "0".

Нажимается вторая цифра: записывается в очищенный буфер.

Нажимается кнопка =: вызывается функция flushOperation(), которая берет значение из runningTotal, складывает его с числом из буфера по правилу сохраненного знака +, и выводит итоговую сумму на экран result.

Вопрос 3: Код класса кнопки, выводящей количество нажатий:
```js
class ClickCounterButton {
    constructor(elementId) {
        this.count = 0;
        this.button = document.getElementById(elementId);
        this.button.addEventListener("click", () => {
            this.count++;
            console.log(`Кнопка нажата: ${this.count} раз(а)`);
        });
    }
}
```
Вопрос 4: Код функции поиска максимального элемента в массиве:
```js
function findMaxElement(array) {
    if (array.length === 0) return null;
    let max = array[0];
    for (let i = 1; i < array.length; i++) {
        if (array[i] > max) {
            max = array[i];
        }
    }
    return max;
}
```

<img width="1920" height="970" alt="image" src="https://github.com/user-attachments/assets/ebe44476-5b2f-459a-9bcc-3f582f502b93" />

6. Заключение
В ходе выполнения лабораторной работы №2 были успешно изучены механизмы динамического управления поведением веб-интерфейсов с помощью языка JavaScript.

На практике освоены алгоритмы работы со строковыми и числовыми типами данных, применение ветвлений switch-case и инкапсуляция математических операций в изолированные функции. Реализована обработка пользовательских кликов без использования устаревших блокирующих функций alert, что позволило сохранить целостность UX приборной панели. Продемонстрировано понимание работы с жизненным циклом переменных буфера и управления текстовым содержимым узлов DOM-дерева в реальном времени.
