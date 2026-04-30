const fileService = require('./fileService');

let dataFilePath;

const init = (filePath) => {
    dataFilePath = filePath;
};

const findAll = (title) => {
    const articles = fileService.readData(dataFilePath);
    if (title) {
        return articles.filter(article => 
            article.title.toLowerCase().includes(title.toLowerCase())
        );
    }
    return articles;
};

const findOne = (id) => {
    const articles = fileService.readData(dataFilePath);
    return articles.find(article => article.id === id);
};

const create = (articleData) => {
    const articles = fileService.readData(dataFilePath);
    const newId = articles.length > 0 ? Math.max(...articles.map(a => a.id)) + 1 : 1;
        
    const newArticle = { id: newId, ...articleData };
    articles.push(newArticle);
    fileService.writeData(dataFilePath, articles);
    
    return newArticle;
};

const update = (id, articleData) => {
    const articles = fileService.readData(dataFilePath);
    const index = articles.findIndex(a => a.id === id);
    
    if (index === -1) return null;
    
    articles[index] = { ...articles[index], ...articleData };
    fileService.writeData(dataFilePath, articles);
    
    return articles[index];
};

const remove = (id) => {
    const articles = fileService.readData(dataFilePath);
    const filteredArticles = articles.filter(a => a.id !== id);
    
    if (filteredArticles.length === articles.length) {
        return false;
    }
    
    fileService.writeData(dataFilePath, filteredArticles);
    return true;
};

module.exports = { init, findAll, findOne, create, update, remove };