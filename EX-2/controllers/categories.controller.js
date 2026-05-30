import * as CategoryModel from '../models/categories.model.js';

export const fetchAllCategories = (req, res) => {
    res.json(CategoryModel.getCategories());
};

export const fetchCategory = (req, res) => {
    const id = parseInt(req.params.id);
    const category = CategoryModel.getCategoryById(id);
    if (!category) return res.status(404).json({ error: 'Category not found' });
    res.json(category);
};

export const fetchCategoryArticles = (req, res) => {
    const id = parseInt(req.params.id);
    res.json(CategoryModel.getArticlesByCategoryId(id));
};

export const createCategory = (req, res) => {
    const { name } = req.body;
    if (!name) return res.status(400).json({ error: 'Name is required' });
    const newCategory = CategoryModel.createCategory({ name });
    res.status(201).json(newCategory);
};

export const updateCategory = (req, res) => {
    const id = parseInt(req.params.id);
    const updated = CategoryModel.updateCategory(id, req.body);
    if (!updated) return res.status(404).json({ error: 'Category not found' });
    res.json(updated);
};

export const deleteCategory = (req, res) => {
    const id = parseInt(req.params.id);
    const deleted = CategoryModel.deleteCategory(id);
    if (!deleted) return res.status(404).json({ error: 'Category not found' });
    res.status(204).send();
};