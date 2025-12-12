import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db';
import { connectRedis } from './config/redis';

dotenv.config();

import urlRoutes from './routes/urlRoutes';

import cors from 'cors';

const app = express();
app.use(cors());
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use('/', urlRoutes);

// Basic route
app.get('/', (req, res) => {
    res.send('URL Shortener API is running');
});

const startServer = async () => {
    await connectDB();
    await connectRedis();

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
};

startServer();
