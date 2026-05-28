
const fileService = require('./fileService');

let dataFilePath;

const init = (filePath) => {
    dataFilePath = filePath;
};

const findAll = (title) => {
    const articles = fileService.readData(dataFilePath);
    if (title) {
        const searchWord = title.toLowerCase();
        return articles.filter(article => 
            (article.title && article.title.toLowerCase().includes(searchWord)) || 
            (article.text && article.text.toLowerCase().includes(searchWord))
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


const replaceArticle = (id, newData) => {
  const articles = fileService.readData(dataFilePath); // Исправлено здесь
  const index = articles.findIndex(a => a.id === parseInt(id));

  if (index === -1) return null;

  articles[index] = { id: parseInt(id), ...newData };
  
  fileService.writeData(dataFilePath, articles); // И здесь
  return articles[index];
};

const removeWithPut = () => {
    const articles = fileService.readData(dataFilePath)

    const filteredArticles = articles.filter(article => {
        const hasPutInTitle = article.title && article.title.includes ('PUT')
        const hasPutInText = article.text && article.text.includes ('PUT')
        const hasPutInCategory = article.category && article.category.includes ('PUT')
        return (!hasPutInTitle && !hasPutInText && !hasPutInCategory);
    });
    
    if (filteredArticles.length === articles.length) {
        return {deletedCount: 0};
    };

    const deletedCount = articles.length - filteredArticles.length;
    fileService.writeData(dataFilePath, filteredArticles)

    return {deletedCount};
}

module.exports = { init, findAll, findOne, create, update, remove, replaceArticle, removeWithPut};

