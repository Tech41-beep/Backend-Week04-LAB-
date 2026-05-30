import express from 'express';
import { getUsers, getUser, createUser, updateUser, deleteUser } from '../controller/user.controller.js';
import { logger } from '../middleware/user.middleware.js';
const router = express.Router();

// Define routes
router.get('/', logger, getUsers);
router.get('/:id', logger, getUser);
router.post('/', logger, createUser);
router.put('/:id', logger, updateUser);
router.delete('/:id', logger, deleteUser);

export default router;