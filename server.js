import express from "express";
import cors from "cors";
import morgan from "morgan";
import dotenv from "dotenv";

import config from "./config/config.js";
import { connectDB } from "./config/db.js";
import { notFound, errorHandler } from "./middlewares/errorMiddleware.js";

// Importar rutas
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import cartRoutes from "./routes/cartRoutes.js";

// Inicializar
dotenv.config();
const app = express();

// Middlewares globales
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// Conectar BD
connectDB();

// Rutas principales
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/cart", cartRoutes);

// Middleware de errores
app.use(notFound);
app.use(errorHandler);

// Iniciar servidor
app.listen(config.port, () => {
    console.log(`🚀 Server running in ${config.env} mode on port ${config.port}`);
});
