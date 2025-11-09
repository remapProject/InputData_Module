import express from "express";
const analysesRouter = express.Router();
import Analysis from "../models/Analysis";
import { authenticate } from "../middlewares/auth.middleware";
import Collection from "../models/Collection";

// Crear un análisis
analysesRouter.post("/", authenticate, async (req, res) => {
  try {
    const { owner, name } = req.body;

    // Verificar si ya existe
    const existingAnalysis = await Analysis.findOne({ owner, name });
    if (existingAnalysis) {
      return res.status(400).json({ exists: true, data: existingAnalysis });
    }

    // Crear nuevo análisis
    const newAnalysis = new Analysis({ owner, name });
    await newAnalysis.save();

    res.status(201).json({ id: newAnalysis.id, name });
  } catch (error) {
    res
      .status(500)
      .json({
        error: (error as { message: string }).message || "Unknown error",
      });
  }
});

// Eliminar un análisis
analysesRouter.delete("/:id", authenticate, async (req, res) => {
  try {
    const { id } = req.params;

    // Eliminar el análisis
    const deletedAnalysis = await Analysis.findByIdAndDelete(id);
    if (!deletedAnalysis) {
      return res.status(404).json({ error: "Análisis no encontrado" });
    }

    // Eliminar la ID del análisis en las colecciones relacionadas
    await Collection.updateMany(
      { analysisIds: id },
      { $pull: { analysisIds: id } }
    );

    res.status(200).json({ success: true, message: "Análisis eliminado" });
  } catch (error) {
    res.status(500).json({
      error: (error as { message: string }).message || "Unknown error",
    });
  }
});


// Obtener análisis por propietario
analysesRouter.get("/:owner", authenticate, async (req, res) => {
  try {
    const { owner } = req.params;
    const analyses = await Analysis.find({ owner });
    res.status(200).json(analyses);
  } catch (error) {
    res
      .status(500)
      .json({
        error: (error as { message: string }).message || "Unknown error",
      });
  }
});

// Obtener análisis por ID
analysesRouter.get("/:owner/:id", authenticate, async (req, res) => {
  try {
    const { id, owner } = req.params;
    const analysis = await Analysis.findOne({ _id: id, owner });
    if (!analysis)
      return res.status(404).json({ error: "Análisis no encontrado" });
    res.status(200).json(analysis);
  } catch (error) {
    res
      .status(500)
      .json({
        error: (error as { message: string }).message || "Unknown error",
      });
  }
});

export default analysesRouter;
