
Домашнее Задание №2. Интерактивная 3D-галерея (Three.js / GLB)
1. Цель и задачи
Цель работы: получение практических навыков интеграции трехмерной графики в многостраничные веб-приложения с использованием библиотеки Three.js, организация модульной структуры клиентского кода, а также реализация энергоэффективного рендеринга и работы со структурами локального хранения данных.

Задачи проекта:

Разработать главную страницу-галерею (index.html) для предпросмотра 3D-моделей в плиточной сетке.

Создать страницу детального просмотра (detail.html) с интерактивным плеером на базе OrbitControls.

Организовать загрузку файлов пользовательских моделей формата .glb и их сохранение в локальное хранилище данных IndexedDB.

Внедрить алгоритмический расчет симуляции на страницах просмотра (циклы с пост/предусловием по индивидуальной тематике).

Оптимизировать производительность с помощью рендеринга мини-превью в режиме "single frame" без постоянной нагрузки на GPU.

## 2. Структура файлов проекта

Итоговая древовидная структура папок фронтенда и бэкенда в ветке hw2:

```text
PNA/
├── hw2-backend/                  # Серверное приложение Express
│   ├── src/
│   │   ├── controllers/
│   │   ├── data/
│   │   ├── routes/
│   │   └── index.js
│   ├── public/                   # Дистрибутив фронтенда (Vite-сборка)
│   └── package.json
│
├── hw2-frontend/                 # Исходный код клиентской части
│   ├── modules/                  # Изолированные JS-модули
│   │   ├── ajax.js
│   │   ├── articleUrls.js
│   │   └── idb.js                # Модуль работы с базой IndexedDB
│   ├── public/
│   │   └── models/               # Хранилище предустановленных .glb моделей
│   │       ├── SimpleBattleship.glb
│   │       └── ship.glb
│   ├── index.html                # Главная страница галереи
│   ├── yamato.html               # Страницы детального просмотра моделей
│   ├── midway.html
│   ├── express.html
│   ├── carousel.js
│   └── main_styles.css           # Общие стили интерфейса
│
└── README.md                     # Документация и отчетность
```

3. Архитектура и ключевой код управления 3D

3.1 Инициализация Three.js и загрузка .glb (на примере yamato.html)
Загрузка трехмерных объектов выполняется асинхронно с автоматическим расчетом габаритов (Bounding Box) для точного центрирования модели по центру сцены и виртуального пола:

```js
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

function init3DPlayer() {
    const container = document.getElementById('3d-canvas-container');
    if (!container) return;

    // Инициализация сцены, камеры и WebGL-рендерера
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x1a1a1a);

    const camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 1000);
    camera.position.set(0, 5, 15);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    // Освещение сцены
    scene.add(new THREE.AmbientLight(0xffffff, 0.8));
    const dirLight = new THREE.DirectionalLight(0xffffff, 0.6);
    dirLight.position.set(10, 15, 10);
    scene.add(dirLight);

    // Интерактивное управление камерой
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;

    // Асинхронная загрузка GLB модели
    const loader = new GLTFLoader();
    loader.load('./models/SimpleBattleship.glb', (gltf) => {
        const model = gltf.scene;
        
        // Автоматическое центрирование по сетке пола
        const box = new THREE.Box3().setFromObject(model);
        const center = box.getCenter(new THREE.Vector3());
        model.position.x += (model.position.x - center.x);
        model.position.z += (model.position.z - center.z);
        model.position.y += (model.position.y - box.min.y); // Установка на пол
        
        scene.add(model);
    });

    function animate() {
        requestAnimationFrame(animate);
        controls.update();
        renderer.render(scene, camera);
    }
    animate();
}
```

3.2 Управление ракурсами камеры
Для быстрого переключения видов на страницах детального просмотра (detail.html / yamato.html) используется жесткое программное смещение координат камеры относительно центра сцены:
```js
// Переключение стандартных ракурсов (Вид спереди, сбоку, сверху)
function setCameraView(viewName) {
    switch(viewName) {
        case 'front':
            camera.position.set(0, 2, 15);
            break;
        case 'side':
            camera.position.set(15, 2, 0);
            break;
        case 'top':
            camera.position.set(0, 15, 0);
            break;
    }
    controls.target.set(0, 0, 0);
    controls.update();
}
```

4. Скриншоты работы программы
(ПРИМЕЧАНИЕ: Сюда необходимо вставить скриншот открытой страницы http://localhost:3000/yamato.html, на которой отображается плитка с текстом статьи, кнопки ракурсов камеры и интерактивный холст с трехмерной моделью корабля SimpleBattleship.glb)

6. Заключение
В ходе выполнения домашнего задания №2 были успешно освоены технологии интеграции трехмерной графики реального времени в веб-приложения.

На практике изучены базовые сущности библиотеки Three.js: сцены, перспективные камеры, источники освещения и WebGL-рендереры. Реализован конвейер асинхронного импорта внешних полигональных моделей формата .glb с помощью GLTFLoader. Проектирование интерфейсов OrbitControls обеспечило гибкое и отзывчивое управление пространством (вращение, зум, панорамирование), а механизмы ручной смены координат камеры позволили реализовать функцию мгновенного переключения стандартных проекционных ракурсов. Использование сборщика Vite обеспечило корректную упаковку импортируемых модулей расширений в единый дистрибутив статики.
