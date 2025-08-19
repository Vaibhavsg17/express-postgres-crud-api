import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import pool from './src/config/db.js';
import userRoutes from './src/routes/userRoutes.js';
import errorhandling from './src/middlewares/errorHandler.js';
import createUserTable from './src/data/createUserTable.js';
dotenv.config();

const app = express();
const port = process.env.PORT || 3001;


//middlwares
app.use(express.json());
app.use(cors());

// Routes
app.use("/api", userRoutes);

// Error handling
app.use(errorhandling);

// create table before  starting server
createUserTable();  

// testing postgres connection
app.get('/test-db', async (req, res) => { 
    const result = await pool.query('SELECT current_database()');
    res.send(`The database name is : ${result.rows[0].current_database}`)
});

// server runnning
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
})