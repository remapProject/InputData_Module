import dotenv from "dotenv";
const envFile = `.env.${process.env.NODE_ENV || 'development'}`;
dotenv.config({ path: `./${envFile}` });

import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import router from "./routes";
import { MONGO_URI, PORT, FINAL_FRONTEND_BASE_URL } from "./config/config";
import "./config/scheduler";

const corsOptions = {
  origin: FINAL_FRONTEND_BASE_URL,
  methods: "*",
  allowedHeaders: "*",
  credentials: true,
};

const app = express();

// Middleware para parsear el body de las solicitudes POST
app.use(express.json({ limit: "2mb" }));
app.use(cors(corsOptions));
app.use(express.urlencoded({ extended: true })); // support encoded bodies

// Rutas
app.use("/", router);

// Iniciar el servidor

mongoose
  .connect(MONGO_URI)
  .then(() => console.log("MongoDB conectado"))
  .catch((err) => console.error("Error al conectar con MongoDB:", err));

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT} 🚀`);
});

app.use(function (_req, res, next) {
  res.setHeader("Access-Control-Allow-Origin", FINAL_FRONTEND_BASE_URL);
  res.setHeader(
    "Access-Control-Allow-Methods",
    "GET,HEAD,OPTIONS,POST,PUT,DELETE"
  );
  res.setHeader(
    "Access-Control-Allow-Headers",
    "Origin, X-Requested-With, Content-Type, Accept, Authorization"
  );
  next();
});

app.use("/status", (_, res) => {
  res.json({ status: "🆗" });
});
