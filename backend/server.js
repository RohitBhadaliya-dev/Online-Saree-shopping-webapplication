import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import sareeRoutes from './routes/sareeRoutes.js';
import orderRoutes from './routes/orderRoutes.js';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Jetpuri Saree API is running...');
});

app.use('/api/sarees', sareeRoutes);
app.use('/api/orders', orderRoutes);

const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('MongoDB connected successfully');
        app.listen(PORT, () => {
            console.log(`Server running in mode on port ${PORT}`);
        });
    })
    .catch((err) => {
        console.error(`MongoDB connection error: ${err.message}`);
        process.exit(1);
    });
