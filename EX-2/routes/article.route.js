import express from 'express';
import {
	fetchArticles,
	fetchArticleById,
	fetchArticlesByCategories,
	fetchArticlesByJournalist,
	createArticle,
	updateArticle,
	deleteArticle
} from '../controllers/article.controller.js';

const router = express.Router();

router.get('/', fetchArticles);
router.get('/category/:id', fetchArticlesByCategories);
router.get('/journalist/:id', fetchArticlesByJournalist);
router.get('/:id', fetchArticleById);
router.post('/', createArticle);
router.put('/:id', updateArticle);
router.delete('/:id', deleteArticle);

export default router;
