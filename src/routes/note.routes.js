import { Router } from "express";
import Note from "../models/Note.js";

const router = Router();

// Crear una nota
router.post("/", async (req, res) => {
  const note = await Note.create(req.body);
  res.json(note);
});

// Obtener notas
router.get("/", async (req, res) => {
  const notes = await Note.find();
  res.json(notes);
});

export default router;
