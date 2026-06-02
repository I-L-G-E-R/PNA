class ArticleUrls {
    constructor() {
        // Укажите здесь порт вашего бэкенда (из 4-й лабы)
        this.baseUrl = 'http://localhost:3000/api'; 
    }

    getArticles() {
        return `${this.baseUrl}/articles`;
    }

    getArticleById(id) {
        return `${this.baseUrl}/articles/${id}`;
    }

    createArticle() {
        return `${this.baseUrl}/articles`;
    }

    deleteArticle(id) {
        return `${this.baseUrl}/articles/${id}`;
    }

    updateArticle(id) {
        return `${this.baseUrl}/articles/${id}`;
    }
}

export const articleUrls = new ArticleUrls();