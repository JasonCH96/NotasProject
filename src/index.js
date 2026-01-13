import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import noteRoutes from './routes/note.routes.js';
import testRoutes from './routes/test.routes.js';

dotenv.config();

const app = express();

app.use(express.json());

// rutas
app.use('/api/notes', noteRoutes);

app.use('/api/test', testRoutes);

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB conectado'))
  .catch(err => console.error(err));

app.listen(3000, () => {
  console.log('Servidor corriendo en puerto 3000');
});
