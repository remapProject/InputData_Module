import { Router } from "express";
import reportRouter from "./report";
import analysesRouter from "./analyses";
import collectionsRouter from "./collections";
import sharedLinksRouter from "./sharedLinks";
import authRouter from "./auth";
const router = Router();

// Rutas de reportes
router.use("/report", reportRouter);

// Rutas de colecciones
router.use("/api/collections", collectionsRouter);

// Rutas de analisis
router.use("/api/analyses", analysesRouter);

// Rutas de enlaces compartidos
router.use("/api/shared-links", sharedLinksRouter);

// Rutas de autenticación
router.use("/api/auth", authRouter);

export default router;
