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