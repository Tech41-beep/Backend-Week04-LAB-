import {articles} from '../data.js';

export const getArticles = () => articles;
export const getArticleById = (id) => articles.find(article => article.id === id);
export const getArticlesByCategory = (categoryId) => articles.filter(article => article.categoryId === categoryId);
export const getArticlesByAuthor = (author) => articles.filter(article => article.author === author);
export const getArticlesByJournalist = (journalistId) => articles.filter(article => article.journalistId === journalistId);
export const updateArticle = (id, updatedArticle) => {
    const index = articles.findIndex(article => article.id === id);
    if (index !== -1) {
        articles[index] = { ...articles[index], ...updatedArticle };
        return articles[index];
    }
    return null;
};
export const createArticle = (article) => {
    const newArticle = { id: articles.length + 1, ...article };
    articles.push(newArticle);
    return newArticle;
}
export const deleteArticle = (id) => {
    const index = articles.findIndex(article => article.id === id);
    if (index !== -1) {
        articles.splice(index, 1);
        return true;
    }
    return false;
};  