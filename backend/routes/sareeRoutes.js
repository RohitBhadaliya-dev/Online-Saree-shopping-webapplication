import express from 'express';
import Saree from '../models/sareeModel.js';

const router = express.Router();

// Fetch all sarees
router.get('/', async (req, res) => {
    try {
        const category = req.query.category;
        const filter = category ? { category } : {};
        const sarees = await Saree.find(filter);
        res.json(sarees);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});

// Fetch single saree
router.get('/:id', async (req, res) => {
    try {
        const saree = await Saree.findById(req.params.id);
        if (saree) {
            res.json(saree);
        } else {
            res.status(404).json({ message: 'Saree not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});

// Create a new saree
router.post('/', async (req, res) => {
    try {
        const { name, image, description, category, fabric, price, countInStock } = req.body;
        const saree = new Saree({
            name,
            image,
            description,
            category,
            fabric,
            price,
            countInStock,
            rating: 0,
            numReviews: 0
        });

        const createdSaree = await saree.save();
        res.status(201).json(createdSaree);
    } catch (error) {
        res.status(500).json({ message: 'Failed to create saree' });
    }
});

export default router;
