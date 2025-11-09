import express from "express";
import Collection from "../models/Collection";
import CollectionController from "../controllers/collection.controller";
import multer from "multer";
import { authenticate } from "../middlewares/auth.middleware";

const collectionsRouter = express.Router();
const collectionController = new CollectionController();

const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

// Obtener todas las colecciones por propietario o colaborador
collectionsRouter.get("/:owner", authenticate, async (req, res) => {
  try {
    const { owner } = req.params;

    // Buscar colecciones donde el usuario sea owner o esté en collaborators
    const collections = await Collection.find({
      $or: [{ owner }, { collaborators: owner }],
    });

    res.status(200).json(collections);
  } catch (error) {
    res.status(500).json({
      error: (error as { message: string }).message || "Unknown error",
    });
  }
});

// Obtener colección por ID
collectionsRouter.get("/id/:id", authenticate, async (req, res) => {
  try {
    const { id } = req.params;
    const collection = await Collection.findById(id);
    if (!collection)
      return res.status(404).json({ error: "Collection not found" });
    res.status(200).json(collection);
  } catch (error) {
    res.status(500).json({
      error: (error as { message: string }).message || "Unknown error",
    });
  }
});

// Obtener todas las colecciones por análisis
collectionsRouter.get("/:owner/:analysisId", authenticate, async (req, res) => {
  try {
    const { owner, analysisId } = req.params;

    // Buscar colecciones donde el usuario sea propietario o colaborador, y contengan el análisis
    const collections = await Collection.find({
      $and: [
        { analysisIds: analysisId },
        {
          $or: [{ owner }, { collaborators: owner }],
        },
      ],
    });

    res.status(200).json(collections);
  } catch (error) {
    res.status(500).json({
      error: (error as { message: string }).message || "Unknown error",
    });
  }
});

// Crear una nueva colección
collectionsRouter.post("/", authenticate, async (req, res) => {
  try {
    const { name, owner, analysisIds, isDefault, ...restFields } = req.body;

    // Verificar si ya existe una colección con el mismo nombre, propietario y análisis
    const existingCollection = await Collection.findOne({
      name,
      owner,
      analysisIds: { $all: analysisIds || [] },
    });
    if (existingCollection) {
      return res.status(400).json({ exists: true, data: existingCollection });
    }

    const newCollection = new Collection({
      name,
      owner,
      analysisIds,
      isDefault,
      data: restFields,
    });

    await newCollection.save();
    res.status(201).json(newCollection);
  } catch (error) {
    res.status(500).json({
      error: (error as { message: string }).message || "Unknown error",
    });
  }
});

// Actualizar colección por ID
collectionsRouter.put("/:id", authenticate, async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    const updatedCollection = await Collection.findByIdAndUpdate(id, updates, {
      new: true,
    });
    if (!updatedCollection)
      return res.status(404).json({ error: "Colección no encontrada" });
    res.status(200).json(updatedCollection);
  } catch (error) {
    res.status(500).json({
      error: (error as { message: string }).message || "Unknown error",
    });
  }
});

// Eliminar colección por ID
collectionsRouter.delete("/:id", authenticate, async (req, res) => {
  try {
    const { id } = req.params;
    const deletedCollection = await Collection.findByIdAndDelete(id);
    if (!deletedCollection)
      return res.status(404).json({ error: "Colección no encontrada" });
    res.status(200).json({ message: "Colección eliminada con éxito" });
  } catch (error) {
    res.status(500).json({
      error: (error as { message: string }).message || "Unknown error",
    });
  }
});

// Duplicar colección por ID
collectionsRouter.post("/:id/duplicate", authenticate, async (req, res) => {
  try {
    const { id } = req.params;
    const { newName, owner } = req.body;

    const originalCollection = await Collection.findById(id);
    if (!originalCollection) {
      return res.status(404).json({ error: "Original collection not found" });
    }

    // Crear una nueva colección duplicada
    const duplicatedCollection = new Collection({
      ...originalCollection.toObject(),
      _id: undefined,
      analysisIds: [],
      owner: owner,
      name: newName,
      isDefault: false,
      collaborators: undefined,
      createdAt: new Date(),
    });

    await duplicatedCollection.save();

    res.status(201).json(duplicatedCollection);
  } catch (error) {
    res.status(500).json({
      error: (error as { message: string }).message || "Unknown error",
    });
  }
});

collectionsRouter.post(
  "/process-file",
  authenticate,
  upload.single("file"),
  collectionController.processFile
);

export default collectionsRouter;
