import express from 'express';
import morgan from 'morgan';
import cors from 'cors'; 
import dotenv from 'dotenv';
import authRoutes from './routes/authRoutes.js';
import cookieParser from 'cookie-parser';
import authBarbero from './routes/Barbero.js';
import authCita from './routes/Cita.js';
import authServicio from './routes/Servicio.js';
import { errorHandler } from './middleware/errorHandler.js';
dotenv.config();

const app = express();
const corsOptions = {
  origin: process.env.FRONTEND_URL, 
  credentials: true,              
};


app.use(cors(corsOptions)); 
app.use(express.json());
app.use(cookieParser());
app.use(morgan('dev'));

app.use('/api', authRoutes);
app.use('/api', authBarbero);
app.use('/api', authCita);
app.use('/api', authServicio);
app.use(errorHandler);


export default app;
