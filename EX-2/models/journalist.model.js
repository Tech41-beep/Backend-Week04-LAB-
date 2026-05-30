import { journalists } from '../data.js';

export const getJournalists = () => journalists;
export const getJournalistById = (id) => journalists.find(j => j.id === id);
export const getJournalistsByCategory = (categoryId) => journalists.filter(j => j.categoryId === categoryId);
export const getJournalistsByAuthor = (author) => journalists.filter(j => j.author === author);
export const getJournalistsByJournalist = (journalistId) => journalists.filter(j => j.journalistId === journalistId);

export const updateJournalist = (id, updatedJournalist) => {
    const index = journalists.findIndex(j => j.id === id);
    if (index !== -1) {
        journalists[index] = { ...journalists[index], ...updatedJournalist };
        return journalists[index];
    }
    return null;
};

export const createJournalist = (journalistData) => {
    const newJournalist = { id: journalists.length + 1, ...journalistData };
    journalists.push(newJournalist);
    return newJournalist;
};

export const deleteJournalist = (id) => {
    const index = journalists.findIndex(j => j.id === id);
    if (index !== -1) {
        journalists.splice(index, 1);
        return true;
    }
    return false;
};