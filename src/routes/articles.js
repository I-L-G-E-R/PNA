const express = require('express');
const router = express.Router();
const articlesController = require('../controllers/articlesController');

router.get('/', articlesController.getAllArticles);
router.get('/:id', articlesController.getArticleById);
router.post('/', articlesController.createArticle);
router.patch('/:id', articlesController.updateArticle);
router.delete('/:id', articlesController.deleteArticle);

router.delete('/cleanup/put', articlesController.deleteArticleWithPut)

router.put('/:id', articlesController.updateFullArticle);

// 1. Обработка OPTIONS для корня /api/articles
router.options('/', (req, res) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PATCH, DELETE, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Content-Type');
    res.sendStatus(204); // Отправляем статус "No Content"
});

// 2. Обработка OPTIONS для конкретной статьи по ID /api/articles/:id
router.options('/:id', (req, res) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Content-Type');
    res.sendStatus(204);
});

module.exports = router;