import * as JournalistModel from '../models/journalist.model.js';

export const fetchAllJournalist = (req, res) => {
    res.json(JournalistModel.getJournalists());
};

export const fetchJournalistById = (req, res) => {
    const id = parseInt(req.params.id);
    const journalist = JournalistModel.getJournalistById(id);
    if (journalist) {
        res.json(journalist);
    } else {
        res.status(404).json({ message: 'Journalist not found' });
    }   
};

export const fetchCategoryJournalist = (req,res)=>{
    const categoryId = parseInt(req.params.id);
    res.json(JournalistModel.getJournalistsByCategory(categoryId));
}

export const getJournalistsByAuthor= (req,res)=>{
    const author = req.params.author;
    res.json(JournalistModel.getJournalistsByAuthor(author));
}
export const createJournalist= (req, res) => {
    const { title, content, journalistId, categoryId } = req.body;
    if (!title || !content || !journalistId || !categoryId)
        return res.status(400).json({ error: 'Missing required fields' });
    const newJournalist = JournalistModel.createJournalist({ title, content, journalistId, categoryId });
    res.status(201).json(newJournalist);
};

export const updateJournalist = (req, res) => {
    const id = parseInt(req.params.id);
    const updated = JournalistModel.updateJournalist(id, req.body);
    if (!updated) return res.status(404).json({ error: 'Journalist not found' });
    res.json(updated);
};

export const deleteJournalist = (req, res) => {
    const id = parseInt(req.params.id);
    const deleted = JournalistModel.deleteJournalist(id);
    if (!deleted) return res.status(404).json({ error: 'Journalist not found' });
    res.status(204).send();
};
