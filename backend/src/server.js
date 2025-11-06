import express from 'express';
import notesRoutes from './routes/notesRoutes.js';
import { connectDB } from './config/db.js';
import dotenv from 'dotenv';
import rateLimiter from './middleware/rateLimiter.js';
const app = express();

dotenv.config();

connectDB();
//middleware
app.use(express.json());
app.use(rateLimiter);
app.use('/api/notes', notesRoutes);

app.listen(5001, () => {
    console.log("Server is running on port 5001");
});

//mongodb+srv://kaurpalakpreet6_db_user:eskFm7v1QAwewcpD@cluster0.02udlxx.mongodb.net/?appName=Cluster0