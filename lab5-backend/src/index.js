const express = require('express');
const path = require('path');
const articlesRouter = require('./routes/articles');
const articlesService = require('./services/articlesService');

const app = express();
const PORT = 3000;

const DATA_FILE_PATH = path.join(__dirname, 'data/articles.json');
articlesService.init(DATA_FILE_PATH);

app.use(express.json());

// Выходим из папки src и заходим в public
app.use(express.static(path.join(__dirname, '..', 'public')));

// Логирование запросов
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
});

// Подключение роутов API
app.use('/api/articles', articlesRouter);

// Этот блок сработает только если файл не найден в public и маршрут не совпал с /api/articles
app.use((req, res) => {
    res.status(404).json({ error: 'Маршрут не найден' });
});

app.listen(PORT, () => {
    console.log(`Сервер истории запущен по адресу http://localhost:${PORT}`);
});