import express from "express";
import SharedLink from "../models/SharedLink";
import { authenticate } from "../middlewares/auth.middleware";
import Analysis from "../models/Analysis";
import Collection from "../models/Collection";
import User from "../models/User";
import { FRONTEND_URL } from "../config/config";
import { deliveryEmail } from "../services/EmailService";

const sharedLinksRouter = express.Router();

// Guardar un enlace compartido
sharedLinksRouter.post("/", authenticate, async (req, res) => {
  try {
    const { hash, mode, ...rest } = req.body;

    // Verificar si ya existe
    const existingLink = await SharedLink.findOne({ hash, mode });
    if (existingLink) {
      return res.status(201).json(existingLink);
    }

    // Crear un nuevo enlace compartido
    const newLink = new SharedLink({ hash, mode, ...rest });
    await newLink.save();

    res.status(201).json(newLink);
  } catch (error) {
    res.status(500).json({
      error: (error as { message: string }).message || "Unknown error",
    });
  }
});

sharedLinksRouter.post("/share", authenticate, async (req, res) => {
  try {
    const { shareType, email, itemId } = req.body;

    let user = await User.findOne({ email });
    if (!user) {
      return res.status(410).json({ message: "User not found!" });
    }

    if (shareType === "collection") {
      const collection = await Collection.findById(itemId);
      if (!collection) {
        return res.status(404).json({ message: "Collection not found" });
      }

      if (!collection.collaborators) {
        // Crear una copia de la colección
        const duplicatedCollection = new Collection({
          ...collection.toObject(),
          _id: undefined,
          owner: null,
          collaborators: [collection.owner, user._id],
        });
        await duplicatedCollection.save();
        return res.status(201).json(duplicatedCollection);
      } else {
        // Añadir colaborador a la lista existente
        collection.collaborators.push(user._id.toString());
        await collection.save();
        return res.status(200).json(collection);
      }
    } else if (shareType === "analysis") {
      const analysis = await Analysis.findById(itemId);
      if (!analysis) {
        return res.status(404).json({ message: "Analysis not found" });
      }

      // Duplicar el análisis y asociarlo al usuario
      const duplicatedAnalysis = new Analysis({
        ...analysis.toObject(),
        _id: undefined,
        owner: user._id,
      });
      await duplicatedAnalysis.save();
      const duplicatedAnalysisOwner = new Analysis({
        ...analysis.toObject(),
        _id: undefined,
      });
      await duplicatedAnalysisOwner.save();

      // Buscar colecciones que tengan este análisis en sus collectionIds
      const relatedCollections = await Collection.find({
        analysisIds: analysis._id,
      });

      for (const collection of relatedCollections) {
        if (collection.collaborators && collection.collaborators.length > 0) {
          // Si la colección ya tiene colaboradores
          // Añadir el nuevo usuario como colaborador si no está ya en la lista
          if (!collection.collaborators.includes(user._id.toString())) {
            collection.collaborators.push(user._id.toString());
          }

          // Añadir el nuevo análisis duplicado a los analysisIds si no está ya
          if (
            !collection.analysisIds.includes(duplicatedAnalysis._id.toString())
          ) {
            collection.analysisIds.push(duplicatedAnalysis._id.toString());
          }
          if (
            !collection.analysisIds.includes(
              duplicatedAnalysisOwner._id.toString()
            )
          ) {
            collection.analysisIds.push(duplicatedAnalysisOwner._id.toString());
          }

          // Guardamos la colección actualizada
          await collection.save();
        } else {
          // Si la colección no tiene colaboradores, duplicarla
          const duplicatedCollection = new Collection({
            ...collection.toObject(),
            _id: undefined,
            owner: null,
            collaborators: [collection.owner, user._id.toString()],
            analysisIds: [duplicatedAnalysis._id, duplicatedAnalysisOwner._id],
          });

          // Guardar la colección duplicada
          await duplicatedCollection.save();
        }
      }

      return res.status(201).json(duplicatedAnalysis);
    }
  } catch (error) {
    console.error("Error sharing item:", error);
    res.status(500).json({
      error: (error as { message: string }).message || "Unknown error",
    });
  }
});

sharedLinksRouter.post("/invite", authenticate, async (req, res) => {
  const { email } = req.body;
  if (!email) {
    return res.status(400).json({ message: "Email is required." });
  }
  try {
    const emailBody = `
    <p>Dear user,</p>
    
    <p>You have received an invitation to register for our application.</p>
    
    <p>Please click on the following temporal link to complete your registration:</p>
    
    <p><a href="${FRONTEND_URL}">Click here to register</a></p>
    
    <p>Best regards,<br>The ReMAP Team</p>
  `;

    await deliveryEmail(
      email,
      "Invitation to join to ReMAP platform",
      emailBody
    );
  } catch (error) {
    res.status(500).json({
      error: (error as { message: string }).message || "Unknown error",
    });
  }
});

// Obtener un enlace compartido por hash
sharedLinksRouter.get("/:hash", authenticate, async (req, res) => {
  try {
    const { hash } = req.params;

    const sharedLink = await SharedLink.findOne({ hash });
    if (!sharedLink) {
      return res.status(404).json({ message: "Link not found" });
    }

    res.status(200).json(sharedLink);
  } catch (error) {
    res.status(500).json({
      error: (error as { message: string }).message || "Unknown error",
    });
  }
});

export default sharedLinksRouter;
