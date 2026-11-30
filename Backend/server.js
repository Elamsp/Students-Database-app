import express from 'express';
import connectdb from './src/config/db.js';  
import dotenv from 'dotenv';
import app from './src/services/index.js';
import studentRoutes from './src/routes/studentsRoutes.js'; 
import cors from 'cors';

app.use(cors());
dotenv.config(); 
const port = process.env.port || 4000;  



app.use(express.json());

app.use('/students', studentRoutes);

function startServer() {
    try {
        connectdb();
        app.listen(port, () => {
            console.log(`Server is running on port ${port}`);
        });
    } catch (error) {
        console.error('Error starting the server:', error);
    }
}

startServer();