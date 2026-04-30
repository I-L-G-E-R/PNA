Лабораторная работа 1<br>
<br>
Задание: Создание калькулятора. Верстка на HTML, CSS. Копировать 3-5 основных цветов кодами с сайта по вашей теме (хедер, фон, карточки, кнопки, hover) и еще 2-3 свойства (padding и тд)<br>
Порядок показа: объяснить все стили и теги, которые потребовалось добавить для повторения стилистики выбранного сайта (коды цветов с сайта через Inspect и в вашем CSS, hover и тд)<br>
Контрольные вопросы: основные составляющие web, опишите URI, напишите HTML для страницы из заголовка и абзаца текста, отличительные черты протокола HTTP<br>
<br>
Листинг кода:  
calculator.html:
```html
<!DOCTYPE html>
<html>

<head>
  <title>Калькулятор</title>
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

  <!-- Главный контейнер для разделения на липкий калькулятор и текст -->
  <div class="calc-page-layout">
    
    <!-- ЛЕВАЯ КОЛОНКА: Липкий калькулятор -->
    <aside class="calc-sidebar">
      <div class="calculator-block">
        
        <!-- Декоративные пушки -->
        <div class="gun gun-top-left"></div>
        <div class="gun gun-top-right"></div>
        <div class="gun gun-side-left"></div>
        <div class="gun gun-side-right"></div>

        <!-- Красная бирка в стиле Истории.РФ -->
        <div class="calc-tag">ВЫЧИСЛЕНИЯ</div>

        <div id="result" class="result">0</div>

        <div class="calc-buttons">
          <div>
            <button id="btn_op_clear" class="my-btn secondary">C</button>
            <button id="btn_op_sign" class="my-btn secondary">+/-</button>
            <button id="btn_op_percent" class="my-btn secondary">%</button>
            <button id="btn_op_div" class="my-btn primary">/</button>
          </div>
          <div>
            <button id="btn_digit_7" class="my-btn">7</button>
            <button id="btn_digit_8" class="my-btn">8</button>
            <button id="btn_digit_9" class="my-btn">9</button>
            <button id="btn_op_mult" class="my-btn primary">x</button>
          </div>
          <div>
            <button id="btn_digit_4" class="my-btn">4</button>
            <button id="btn_digit_5" class="my-btn">5</button>
            <button id="btn_digit_6" class="my-btn">6</button>
            <button id="btn_op_minus" class="my-btn primary">-</button>
          </div>
          <div>
            <button id="btn_digit_1" class="my-btn">1</button>
            <button id="btn_digit_2" class="my-btn">2</button>
            <button id="btn_digit_3" class="my-btn">3</button>
            <button id="btn_op_plus" class="my-btn primary">+</button>
          </div>
          <div>
            <button id="btn_digit_0" class="my-btn zero-btn">0</button>
            <button id="btn_digit_dot" class="my-btn">.</button>
            <button id="btn_op_equal" class="my-btn primary execute">=</button>
          </div>
        </div>
      </div>
    </aside>

    <!-- ПРАВАЯ КОЛОНКА: Текст, огибающий картинку -->
    <main class="calc-main-content">
      
      <!-- Картинка с float: left заставит текст обтекать её справа и снизу -->
      <img src="yamato.jpg" alt="Линкор Ямато" class="floated-image">
      
      <h2>Расход топлива линкора «Ямато»</h2>
      <p>Легендарный японский линкор «Ямато» (68 000 тонн) потреблял около <strong>16 тонн мазута в час</strong> на
        крейсерской скорости 25 узлов. Расстояние от базы в Куре до залива Лейте (Филиппины) — примерно 2500 км.</p>
      
      <p><em>Рассчитайте, сколько топлива потребуется для похода туда и обратно:</em></p>
      <ul>
        <li>Время в один конец: 2500 км / 46 км/ч ≈ 54 часа</li>
        <li>Топливо в один конец: 16 т/ч × 54 ч = 864 т</li>
        <li>Туда и обратно: 864 т × 2 = 1728 т</li>
      </ul>
      <p>Проверьте на калькуляторе: 16 × 54 × 2 = ?</p>
      
      <!-- Добавил немного текста-рыбы, чтобы вы увидели, как он красиво уходит под картинку -->
      <p>В ходе боевых действий проблема снабжения топливом стала для Императорского флота Японии критической. 
      Даже имея в наличии самые мощные артиллерийские корабли в мире, командование зачастую не могло отправить их в бой 
      просто из-за пустых топливных танков. Именно поэтому операция «Тэн-Го» (последний поход «Ямато») стала билетом 
      в один конец — топлива выдали ровно на то, чтобы дойти до Окинавы.</p>

      <h2>Расход топлива линкора «Ямато»</h2>
      <p>Легендарный японский линкор «Ямато» (68 000 тонн) потреблял около <strong>16 тонн мазута в час</strong> на
        крейсерской скорости 25 узлов. Расстояние от базы в Куре до залива Лейте (Филиппины) — примерно 2500 км.</p>
      
      <p><em>Рассчитайте, сколько топлива потребуется для похода туда и обратно:</em></p>
      <ul>
        <li>Время в один конец: 2500 км / 46 км/ч ≈ 54 часа</li>
        <li>Топливо в один конец: 16 т/ч × 54 ч = 864 т</li>
        <li>Туда и обратно: 864 т × 2 = 1728 т</li>
      </ul>
      
      <p>В ходе боевых действий проблема снабжения топливом стала для Императорского флота Японии критической. 
      Даже имея в наличии самые мощные артиллерийские корабли в мире, командование зачастую не могло отправить их в бой 
      просто из-за пустых топливных танков. Именно поэтому операция «Тэн-Го» (последний поход «Ямато») стала билетом 
      в один конец — топлива выдали ровно на то, чтобы дойти до Окинавы.</p>

    </main>
  </div> 
</body>
</html>
```

main_calculator.html:
```html
<!DOCTYPE html>
<html lang="ru">

<head>
  <meta charset="UTF-8">
  <title>Начало Великой Отечественной войны - История</title>
  <link rel="stylesheet" href="main_styles.css">
</head>

<body>
  <header class="site-header">
    <div class="header-container">
      <a href="main_calculator.html">
        <img src="emblem.png" alt="Эмблема сайта" class="logo-image">
      </a>
    </div>
  </header>

  <div class="page-layout">
    <!-- ЛЕВАЯ КОЛОНКА (Меню навигации) -->
    <aside class="left-sidebar">
      <nav class="side-menu">
        <a href="#" class="menu-link"><span class="icon">📖</span> Читать</a>
        <a href="#" class="menu-link"><span class="icon">▶️</span> Смотреть</a>
        <a href="#" class="menu-link"><span class="icon">🎧</span> Слушать</a>
        <div class="menu-divider"></div>
        <!-- Ссылка на ваш калькулятор -->
        <a href="calculator.html" class="menu-link"><span class="icon">🧮</span> Калькулятор</a>
        <a href="#" class="menu-link"><span class="icon">🗺️</span> Исторические карты</a>
      </nav>
    </aside>

    <!-- ЦЕНТРАЛЬНАЯ КОЛОНКА (Основной контент) -->
    <main class="main-content">
      <div class="breadcrumbs">
        <span>Главная</span> / <span>Видеолекции</span> / <span>Начало Великой Отечественной войны и войны на Тихом океане</span>
      </div>

      <h1 class="article-title">
        Начало Великой Отечественной войны и войны на Тихом океане
      </h1>

      <div class="center-container">
        <!-- Картинка и видео теперь будут на всю ширину центральной колонки -->
        <img src="Первая фотка.jpg" alt="Начало войны" class="full-width-media"> 
        <!-- Если нужно видео раскомментируйте: -->
        <!--
        <video controls class="full-width-media">
          <source src="Первое видео.mp4" type="video/mp4">
          Ваш браузер не поддерживает видео.
        </video>
        -->
      </div>

      <div class="article-text">
        <p>
          План фашистов «Барбаросса» предусматривал разгром Советского Союза в молниеносной войне. После сокрушения СССР
          Германия планировала завоевать Иран, Ирак, Египет, а затем и Индию, где намечалось соединение с японскими войсками.
          Красная Армия сорвала задуманный Гитлером блицкриг.
        </p>
      
        <p>
          Неудача на Хасане и Халхин-Голе, а также гитлеровского наступления под Москвой окончательно убедили руководство
          Японии в том, что война против СССР будет трудной. В то же время обострились американо-японские отношения.
        </p>

        <p>
          После нападения на Пёрл-Харбор США объявили Японии войну. Союзники Японии — Германия и Италия, ответили объявлением
          войны США. На Тихоокеанском театре военных действий первоначально успех сопутствовал японцам.
        </p>
      
        <p>
          С 1937 по 1945 г. японцы уничтожили в Китае до 35 млн человек, в основном мирных жителей.
        </p>
      
        <p>
          Вторая половина 1941 г. стала самым тяжёлым испытанием для стран, которые отказались склониться перед глобальным
          фашизмом. Государства-агрессоры были близки к установлению нового мирового порядка. Грандиозная победа Красной Армии
          в битве за Москву и присоединение к антигитлеровской коалиции США и Китая давали надежду на освобождение покорённым
          народам и вдохновляли их на сопротивление оккупантам.
        </p>
      </div>

      <div class="pagination-item">
        <button id="1">1</button>
        <button id="2">2</button>
        <button id="3">3</button>
      </div>
    </main>

    <!-- ПРАВАЯ КОЛОНКА (Виджеты) -->
    <aside class="right-sidebar">
      
      <!-- Блок: Об авторе -->
      <div class="widget-box">
        <h3 class="widget-title">Об авторе</h3>
        <p class="widget-text">Проект посвящен истории морских сражений.</p>
        <div class="social-links">
          <a href="https://github.com/I-L-G-E-R/PNA" target="_blank" class="github-btn">
            <span class="icon">🐙</span> Мой GitHub
          </a>
        </div>
      </div>

      <!-- Блок: Новое (Другие статьи) -->
      <div class="widget-list">
        <h3 class="widget-title">Новое</h3>
        
        <a href="#" class="news-item">
          <span class="news-author">Морская история</span>
          <h4 class="news-title">Битва за Мидуэй: поворотный момент</h4>
          <p class="news-desc">Как расшифровка японских кодов изменила ход войны на Тихом океане...</p>
        </a>

        <a href="#" class="news-item">
          <span class="news-author">Вооружение</span>
          <h4 class="news-title">Авианосцы против линкоров в XX веке</h4>
          <p class="news-desc">Закат эры больших пушек и рассвет палубной авиации...</p>
        </a>

        <a href="#" class="news-item">
          <span class="news-author">Стратегия</span>
          <h4 class="news-title">Операция «Тэн-Го»</h4>
          <p class="news-desc">Билет в один конец для самого большого линкора в истории человечества...</p>
        </a>

      </div>
    </aside>
  </div>

</body>
</html>
```
