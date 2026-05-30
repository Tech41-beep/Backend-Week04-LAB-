import express from 'express';
import {
    fetchAllCategories,
    fetchCategory,
    fetchCategoryArticles,
    createCategory,
    updateCategory,
    deleteCategory
} from '../controllers/categories.controller.js';

const router = express.Router();

router.get('/', fetchAllCategories);
router.get('/:id/articles', fetchCategoryArticles);
router.get('/:id', fetchCategory);
router.post('/', createCategory);
router.put('/:id', updateCategory);
router.delete('/:id', deleteCategory);

export default router;





