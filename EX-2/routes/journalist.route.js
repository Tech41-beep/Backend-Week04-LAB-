import express from 'express';
import {
    fetchAllJournalist ,
    fetchJournalistById,
    fetchCategoryJournalist,
    getJournalistsByAuthor,
    createJournalist,
    updateJournalist,
    deleteJournalist
} from '../controllers/journalist.controller.js';

const router = express.Router();

router.get('/', fetchAllJournalist);
router.get('/:id', fetchJournalistById);
router.get('/:id/journalists', fetchCategoryJournalist);
router.get('/author/:author', getJournalistsByAuthor);
router.post('/', createJournalist);
router.put('/:id', updateJournalist);
router.delete('/:id', deleteJournalist);

export default router;





