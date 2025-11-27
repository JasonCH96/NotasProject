import express from "express";
import mongoose from "mongoose";
import "dotenv/config";

import noteRoutes from "./routes/note.routes.js";

const app = express();
app.use(express.json());

// Rutas
app.use("/api/notes", noteRoutes);

// Ruta de prueba
app.get("/", (req, res) => {
  res.send("API funcionando ✔️");
});

// Conexión a MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB conectado"))
  .catch((err) => console.error("Error al conectar:", err));

// Iniciar servidor
app.listen(3000, () => console.log("Servidor corriendo en puerto 3000"));
