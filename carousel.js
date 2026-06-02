document.addEventListener('DOMContentLoaded', () => {
    const track = document.getElementById('carouselTrack');
    
    // Защита: если на текущей странице нет трека карусели, прерываем выполнение
    if (!track) return;

    const slides = Array.from(track.children);
    const nextBtn = document.querySelector('.next-btn');
    const prevBtn = document.querySelector('.prev-btn');
    const dotsContainer = document.querySelector('.carousel-dots');
    const dots = Array.from(document.querySelectorAll('.dot'));
    
    let currentIndex = 0;

    /**
     * Универсальная функция обновления смещения слайдов и состояния индикаторов
     * @param {number} index - Целевой индекс отображаемого слайда
     */
    function updateCarousel(index) {
        // 1. Двигаем трек со слайдами с помощью трансформации координат
        track.style.transform = `translateX(-${index * 100}%)`;
        
        // 2. Оптимизированное обновление активного класса у индикаторов (точек)
        dots.forEach(dot => dot.classList.remove('active'));
        if (dots[index]) {
            dots[index].classList.add('active');
        }
    }

    // Обработчик клика по кнопке перемещения «Вперед»
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            currentIndex++;
            // Циклический возврат к первому слайду при достижении границы
            if (currentIndex >= slides.length) {
                currentIndex = 0;
            }
            updateCarousel(currentIndex);
        });
    }

    // Обработчик клика по кнопке перемещения «Назад»
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            currentIndex--;
            // Циклический переход на последний слайд
            if (currentIndex < 0) {
                currentIndex = slides.length - 1;
            }
            updateCarousel(currentIndex);
        });
    }

    // Оптимизация: делегирование событий клика на общем контейнере точек
    if (dotsContainer) {
        dotsContainer.addEventListener('click', (event) => {
            const targetDot = event.target.closest('.dot');
            
            // Если кликнули именно по точке, извлекаем её индекс из дата-атрибута разметки
            if (targetDot) {
                const targetIndex = parseInt(targetDot.getAttribute('data-index'), 10);
                if (!isNaN(targetIndex)) {
                    currentIndex = targetIndex;
                    updateCarousel(currentIndex);
                }
            }
        });
    }
});