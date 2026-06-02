# Лабораторная работа №1. Разработка интерактивного интерфейса калькулятора (HTML/CSS)


## 1. Цель и задачи

**Цель работы:** Получение практических навыков проектирования статических пользовательских веб-интерфейсов, изучение семантической структуры документов HTML5, принципов каскадных таблиц стилей CSS3, а также адаптация элементов интерфейса под уникальную военно-историческую стилистику веб-ресурса.

**Задачи проекта (в соответствии с заданием и вариантом №20):**

1. Спроектировать структуру HTML-документа калькулятора на базе семантических тегов (`main_calculator.html`).

2. Реализовать блочную разметку элементов управления: экрана вывода результатов и сетки интерактивных кнопок.

3. Скопировать для калькулятора уникальную стилистику веб-ресурса «Сражения в Тихом океане», не повторяющуюся с остальными студентами.

4. Интегрировать декоративное оформление интерфейса, включая проработку кастомных классов, позиционирование элементов (липкий калькулятор в левой колонке `aside`) и стилизацию состояний активности кнопок (`:hover`, `:active`).


## 2. Структура файлов проекта

Итоговая древовидная структура папок и файлов в ветке lab1:

```text
PNA/
├── assets/
│   └── prototype.png
├── calculator.html               # Исходный базовый шаблон калькулятора
├── main_calculator.html          # Модифицированная страница калькулятора по теме ЛР
├── main_styles.css               # Каскадная таблица стилей интерфейса
├── autor.html                    # Информационная страница об авторе
├── yamato.jpg                    # Фоновые исторические изображения
├── Первая фотка.jpg              # Скриншот демонстрации работы интерфейса
├── титульник.jpg                 # Скриншот главного экрана проекта
└── README.md                     # Документация и отчетность
```

3. Архитектура и ключевой код интерфейса
3.1 Семантическая HTML-разметка (main_calculator.html)
Интерфейс разделен на шапку сайта (header), заголовок проекта и двухколончатый макет calc-page-layout, где калькулятор зафиксирован в левой боковой панели:

```html
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Линкор «Ямато» — Калькулятор</title>
    <link rel="stylesheet" href="main_styles.css">
</head>
<body>

    <header class="site-header">
        <div class="header-container">
            <a href="main_calculator.html" target="_blank">
                <img src="emblem.png" alt="Эмблема сайта" class="logo-image">
            </a>
        </div>
    </header>

    <h1 class="header">Сражения в Тихом океане</h1>

    <div class="calc-page-layout">
        
        <aside class="calc-sidebar">
            <div class="calculator-block">
                
                <div class="gun gun-top-left"></div>
                <div class="gun gun-top-right"></div>
                <div class="gun gun-side-left"></div>
                <div class="gun gun-side-right"></div>

                <div id="result" class="result">0</div>

                <div class="buttons-grid">
                    <button id="btn_op_clear" class="my-btn secondary">C</button>
                    <button id="btn_op_sign" class="my-btn secondary">+/-</button>
                    <button id="btn_op_percent" class="my-btn secondary">%</button>
                    <button id="btn_op_div" class="my-btn primary">/</button>

                    <button id="btn_digit_7" class="my-btn">7</button>
                    <button id="btn_digit_8" class="my-btn">8</button>
                    <button id="btn_digit_9" class="my-btn">9</button>
                    <button id="btn_op_mult" class="my-btn primary">x</button>

                    <button id="btn_digit_4" class="my-btn">4</button>
                    <button id="btn_digit_5" class="my-btn">5</button>
                    <button id="btn_digit_6" class="my-btn">6</button>
                    <button id="btn_op_minus" class="my-btn primary">-</button>

                    <button id="btn_digit_1" class="my-btn">1</button>
                    <button id="btn_digit_2" class="my-btn">2</button>
                    <button id="btn_digit_3" class="my-btn">3</button>
                    <button id="btn_op_plus" class="my-btn primary">+</button>

                    <button id="btn_digit_0" class="my-btn">0</button>
                    <button id="btn_digit_dot" class="my-btn">.</button>
                    <button id="btn_op_equal" class="my-btn primary execute">=</button>
                </div>
            </div>
        </aside>

    </div>
</body>
</html>
```

3.2 Стилизация интерфейса в стиле военно-исторического ресурса (main_styles.css)
Для реализации уникального дизайна использована темная милитари-палитра (цвета орудийной стали, заклепок и сигнального оранжевого цвета для операций):

```css
/* Базовые стили интерактивных кнопок калькулятора */
.my-btn {
    margin-right: 5px;
    margin-top: 5px;
    width: 50px;
    height: 50px;
    border-radius: 4px;             /* Квадратные милитари-кнопки со скруглением */
    border: 1px solid #222;
    background: #3a3f44;            /* Цвет орудийной стали */
    color: #ffffff;
    font-size: 1.3rem;
    font-family: 'Georgia', serif;
    cursor: pointer;
    user-select: none;
    transition: background 0.2s;
}

/* Эффект наведения на элементы */
.my-btn:hover {
    background: #4f565d;
}

/* Состояние нажатия */
.my-btn:active {
    filter: brightness(140%);
}

/* Кнопки основных математических операций */
.my-btn.primary {
    background: #d9534f;            /* Сигнальный красный/оранжевый цвет */
}

/* Второстепенные сервисные кнопки */
.my-btn.secondary {
    background: #4e5d6c;            /* Стальной сине-серый оттенок */
}

/* Кнопка выполнения вычислений */
.my-btn.execute {
    width: 110px;
}

/* Экран вывода результатов калькулятора */
.result {
    width: 220px;
    height: 55px;
    line-height: 55px;
    margin-bottom: 15px;
    padding-right: 12px;
    background: #1c1e22;            /* Глубокий черный фон приборной панели */
    border: 1px solid #444;
    border-radius: 4px;
    text-align: right;
    color: #00ffcc;                 /* Люминесцентный бирюзовый цвет цифр */
    font-size: 1.8rem;
    font-family: monospace;
}
```

4. Скриншоты работы программы
Экран демонстрации сверстанного калькулятора, встроенного в левую панель интерфейса веб-страницы:
![Работа программы](Первая фотка.jpg)

Главный экран проекта с шапкой, логотипом и кастомными стилями калькулятора:

5. Заключение
В ходе выполнения лабораторной работы №1 были успешно освоены базовые стандарты разметки HTML5 и каскадных таблиц стилей CSS3.

На практике отработаны механизмы создания блочной структуры документов с использованием тегов контейнеров, списков, элементов форм и кнопок. Использование селекторов идентификаторов, тегов и классов позволило гибко связать HTML-верстку с CSS-правилами. Были освоены технологии кастомизации псевдоклассов (:hover, :active), настройки шрифтовых семейств, внутренних отступов (padding) и внешних полей (margin). Разработанный интерфейс калькулятора полностью адаптирован под ограничения уникального графического стиля исторического ресурса и успешно протестирован в современных браузерах.
