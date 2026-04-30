Лабораторная работа 3<br>
<br>
Задание: Знакомство с node, npm. Верстка интерфейса с карточками (страница списка с фильтрацией и страница подробнее), данные получать через mock объекты (коллекция).
Добавить кнопку добавления (копировать первую карточку), кнопку удаления карточки. В хедере на обеих страницах должна быть кнопка Домой<br>
Порядок показа: объяснить состав компонентов в лабораторной, во вкладке Network показать GET запрос получения html и содержимое Response<br>
Контрольные вопросы: опишите структуру вашего проекта, что такое MVC, что такое роутинг, ключевые этапы рендера<br>
<br>
Листинг кода:<br>
<br>
index.html:
```html
<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <title>Главная — История флота</title>
    <link rel="stylesheet" href="main_styles.css">
</head>
<body>

    <header class="site-header">
    <div class="header-container">
        <a href="index.html" class="logo-wrapper">
            <img src="emblem.png" alt="Yamato History" class="logo-image">
        </a>

        <nav class="main-nav">
            <ul class="nav-list">
                <li><a href="#" class="nav-link">ТЕЛЕКАНАЛ</a></li>
                <li><a href="#" class="nav-link">ПЕРЕДАЧИ</a></li>
                <li><a href="#" class="nav-link">ПРОЕКТЫ</a></li>
                <li><a href="#" class="nav-link">ТЕСТЫ</a></li>
                <li><a href="chronicle.html" class="nav-link">ВИДЕО</a></li>
                <li><a href="calculator.html" class="nav-link">КАЛЬКУЛЯТОР</a></li>
            </ul>
        </nav>
    </div>
    </header>

    <main class="home-main-content">
        
        <section class="carousel-section">
            <div class="carousel-container">
                <button class="carousel-btn prev-btn">&#10094;</button>
                
                <div class="carousel-track-wrapper">
                    <div class="carousel-track" id="carouselTrack">
                        
                        <div class="carousel-slide">
                            <a href="gagarin.html" class="slide-link">
                                <img src="slide1.jpg" alt="Новость 1">
                                <div class="slide-caption">Неделя Космоса в России</div>
                            </a>
                        </div>

                        <div class="carousel-slide">
                            <a href="holy.html" class="slide-link">
                                <img src="slide2.jpg" alt="Новость 2">
                                <div class="slide-caption">Выставка «Святые образа русского подвига»</div>
                            </a>
                        </div>

                        <div class="carousel-slide">
                            <a href="baikal.html" class="slide-link">
                                <img src="slide3.jpg" alt="Новость 3">
                                <div class="slide-caption">Исторический форум «Россия и страны восточноазиатского региона. История взаимодействия» в Забайкалье</div>
                            </a>
                        </div>

                    </div>
                </div>

                <button class="carousel-btn next-btn">&#10095;</button>

                <div class="carousel-dots">
                    <span class="dot active" data-index="0"></span>
                    <span class="dot" data-index="1"></span>
                    <span class="dot" data-index="2"></span>
                </div>
            </div>
        </section>

        <section class="cards-section">
            <h2 class="section-title">Последние статьи</h2>
            <div class="cards-container">
                <article class="news-card">
                    <div class="card-content">
                        <a href="gagarin.html" class="card-link">
                        <img src="card1.jpg" alt="Статья 2" class="card-img">
                        <h3 class="card-title">Орудия главного калибра</h3>
                        <p class="card-text">Как инженеры создавали 460-мм пушки, способные стрелять на 40 километров.</p>
                        </a>
                    </div>
                </article>

                <article class="news-card">
                    <div class="card-content">
                        <a href="holy.html" class="card-link">
                        <img src="card2.jpg" alt="Статья 2" class="card-img">
                        <h3 class="card-title">Тактика ночного боя</h3>
                        <p class="card-text">Почему японский флот делал ставку на ночные торпедные атаки и прожекторы.</p>
                        </a>
                    </div>
                </article>

                <article class="news-card">
                    
                    <div class="card-content">
                        <a href="baikal.html" class="card-link">
                        <img src="card3.jpg" alt="Статья 3" class="card-img">
                        <h3 class="card-title">Радарные системы</h3>
                        <p class="card-text">Отставание в электронике и попытки наверстать упущенное к 1944 году.</p>
                        </a>
                    </div>
                </article>

            </div>
        </section>

    </main>

    <script src="carousel.js"></script>
</body>
</html>
```
holy.html:
```html
<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <title>Выставка «Святые образа русского подвига» | История.РФ</title>
    <link rel="stylesheet" href="main_styles.css">
</head>
<body class="history-page">

    <header class="site-header">
        <div class="header-container">
            <div class="header-left">
                <a href="index.html">
                    <img src="emblem.png" alt="История.РФ" class="logo-image">
                </a>
            </div>
            <div class="header-right">
                <div class="header-icons">
                    <span class="lang-switch">EN</span>
                    <span class="search-btn">🔍 ПОИСК</span>
                </div>
            </div>
        </div>
    </header>

    <div class="main-wrapper">
        <aside class="sidebar">
            <nav class="side-nav">
                <ul>
                    <li><a href="#">Читать</a></li>
                    <li><a href="#">Смотреть</a></li>
                    <li><a href="#">Слушать</a></li>
                    <li><a href="#">Играть</a></li>
                    <li class="divider"></li>
                    <li><a href="#">Россия — моя история</a></li>
                    <li><a href="#">Исторические карты</a></li>
                </ul>
            </nav>
        </aside>

        <main class="content-area">
            <article class="news-article">
                <header class="article-header">
                    <h1 class="article-title">Выставка «Святые образа русского подвига»</h1>
                    <div class="article-meta">
                        <span class="article-date">31.10.2024</span> </div>
                </header>

                <div class="article-body">
                    <p class="lead-text">
                        В Музее военной формы открылась уникальная экспозиция, посвященная небесным покровителям русского воинства.
                    </p>
                    
                    <img src="slide2.jpg" alt="Выставка" class="main-article-img">

                    <p>На выставке представлены иконы, полковые знамена и личные вещи выдающихся полководцев. Экспозиция рассказывает о глубокой связи между духовностью и защитой Отечества на протяжении веков.</p>
                    
                    <h3>Основные разделы:</h3>
                    <ul>
                        <li>Образы святых воинов в русском искусстве</li>
                        <li>История полковых храмов</li>
                        <li>Реликвии времен Великой Отечественной войны</li>
                    </ul>
                </div>

                <section class="stats-tabs">
                    <div class="tab active">СТАТЬИ: 1</div>
                    <div class="tab">ВИДЕО: 2</div>
                    <div class="tab">ФОТОГАЛЕРЕЯ</div>
                </section>
            </article>
        </main>
    </div>

</body>
</html>
```
carousel.js:
```js
document.addEventListener('DOMContentLoaded', () => {
    const track = document.getElementById('carouselTrack');
    const slides = Array.from(track.children);
    const nextBtn = document.querySelector('.next-btn');
    const prevBtn = document.querySelector('.prev-btn');
    const dots = Array.from(document.querySelectorAll('.dot'));
    
    let currentIndex = 0;

    // Функция обновления отображения карусели
    function updateCarousel(index) {
        // 1. Двигаем трек со слайдами
        // Если index = 1, сдвигаем на -100%, показывая второй слайд
        track.style.transform = `translateX(-${index * 100}%)`;
        
        // 2. Обновляем точки (убираем класс active у всех, вешаем на нужную)
        dots.forEach(dot => dot.classList.remove('active'));
        dots[index].classList.add('active');
    }

    // Клик по кнопке "Вперед"
    nextBtn.addEventListener('click', () => {
        currentIndex++;
        // Если дошли до конца — возвращаемся на первый слайд (0)
        if (currentIndex >= slides.length) {
            currentIndex = 0;
        }
        updateCarousel(currentIndex);
    });

    // Клик по кнопке "Назад"
    prevBtn.addEventListener('click', () => {
        currentIndex--;
        // Если мы на первом слайде и жмем назад — переходим на последний
        if (currentIndex < 0) {
            currentIndex = slides.length - 1;
        }
        updateCarousel(currentIndex);
    });

    // Клик по точкам внизу
    dots.forEach((dot, i) => {
        dot.addEventListener('click', () => {
            currentIndex = i; // Приравниваем индекс к номеру нажатой точки
            updateCarousel(currentIndex);
        });
    });
});
```
