const express = require('express');
const path = require('path');
const articlesRouter = require('./routes/articles');
const articlesService = require('./services/articlesService');

const app = express();
const PORT = 3000;

// Инициализация пути к файлу данных
const DATA_FILE_PATH = path.join(__dirname, 'data/articles.json');
articlesService.init(DATA_FILE_PATH);

// Middleware для парсинга JSON
app.use(express.json());

// Логирование запросов
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
});

// Подключение роутов
app.use('/api/articles', articlesRouter);

// Обработка 404
app.use((req, res) => {
    res.status(404).json({ error: 'Маршрут не найден' });
});

app.listen(PORT, () => {
    console.log(`Сервер истории запущен по адресу http://localhost:${PORT}`);
});