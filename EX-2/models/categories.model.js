
import { categories, articles } from '../data.js';

export const getCategories = () => categories;
export const getCategoryById = (id) => categories.find(category => category.id === id);
export const getCategoryByName = (name) => categories.find(category => category.name.toLowerCase() === name.toLowerCase());
export const getArticlesByCategoryId = (categoryId) => articles.filter(article => article.categoryId === categoryId);

export const createCategory = (category) => {
    const newCategory = { id: categories.length + 1, ...category };
    categories.push(newCategory);
    return newCategory;
};

export const updateCategory = (id, updatedCategory) => {
    const category = categories.find(category => category.id === id);
    if (!category) return null;

    Object.assign(category, updatedCategory);
    return category;
}

export const deleteCategory = (id) => {
    const index = categories.findIndex(category => category.id === id);
    if (index === -1) return false;

    categories.splice(index, 1);
    return true;
};