import * as ArticleModel from '../models/article.model.js';

export const fetchArticles = (req, res) => {
    res.json(ArticleModel.getArticles());
};

export const fetchArticleById = (req, res) => {
    const id = parseInt(req.params.id);
    const article = ArticleModel.getArticleById(id);
    if (article) {
        res.json(article);
    } else {
        res.status(404).json({ message: 'Article not found' });
    }   
};

export const fetchArticlesByCategories = (req,res)=>{
    const categoryId = parseInt(req.params.id);
    res.json(ArticleModel.getArticlesByCategory(categoryId));
}

export const fetchArticlesByJournalist = (req,res)=>{
    const journalistId = parseInt(req.params.id);
    res.json(ArticleModel.getArticlesByJournalist(journalistId));
}
export const createArticle = (req, res) => {
    const { title, content, journalistId, categoryId } = req.body;
    if (!title || !content || !journalistId || !categoryId)
        return res.status(400).json({ error: 'Missing required fields' });
    const newArticle = ArticleModel.createArticle({ title, content, journalistId, categoryId });
    res.status(201).json(newArticle);
};

export const updateArticle = (req, res) => {
    const id = parseInt(req.params.id);
    const updated = ArticleModel.updateArticle(id, req.body);
    if (!updated) return res.status(404).json({ error: 'Article not found' });
    res.json(updated);
};

export const deleteArticle = (req, res) => {
    const id = parseInt(req.params.id);
    const deleted = ArticleModel.deleteArticle(id);
    if (!deleted) return res.status(404).json({ error: 'Article not found' });
    res.status(204).send();
};
