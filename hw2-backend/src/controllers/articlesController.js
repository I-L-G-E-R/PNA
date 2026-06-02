const articlesService = require('../services/articlesService');

const getAllArticles = (req, res) => {
    const { title } = req.query; // Для фильтрации
    const articles = articlesService.findAll(title);
    res.json(articles);
};

const getArticleById = (req, res) => {
    const id = parseInt(req.params.id);
    const article = articlesService.findOne(id);
    
    if (!article) {
        return res.status(404).json({ error: 'Статья не найдена' });
    }
    res.json(article);
};

const createArticle = (req, res) => {
    const { title, text, category } = req.body;
    
    if (!title || !text) {
        return res.status(400).json({ error: 'Поля title и text обязательны' });
    }
    
    const newArticle = articlesService.create({ title, text, category });
    res.status(201).json(newArticle);
};

const updateArticle = (req, res) => {
    const id = parseInt(req.params.id);
    const updatedArticle = articlesService.update(id, req.body);
    
    if (!updatedArticle) {
        return res.status(404).json({ error: 'Статья не найдена' });
    }
    res.json(updatedArticle);
};

const deleteArticle = (req, res) => {
    const id = parseInt(req.params.id);
    const success = articlesService.remove(id);
    
    if (!success) {
        return res.status(404).json({ error: 'Статья не найдена' });
    }
    res.status(204).send();
};

const updateFullArticle = (req, res) => {
  const { id } = req.params;

  const updatedArticle = articlesService.replaceArticle(id, req.body);

  if (!updatedArticle) {
    return res.status(404).json({ error: "Статья не найдена" });
  }

  res.json(updatedArticle);
};

const deleteArticleWithPut = (req, res) => {
    const result = articlesService.removeWithPut();

    if (result.deletedCount === 0) {
        return res.status(404).json({ message: 'Таких статей не найдено' });
    }
    res.json({message: `Удалено ${result.deletedCount} статей`});
};

module.exports = {
    getAllArticles, getArticleById, createArticle, updateArticle, deleteArticle, updateFullArticle, deleteArticleWithPut
};

