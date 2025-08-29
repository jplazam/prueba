import express from "express";
import mongoose from "mongoose";
import flightRoutes from "./routes/flightRoutes";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.API_PORT || 3000;

app.use(express.json());

const mongoUri: string = process.env.MONGO_URI || "mongodb://localhost:27017/mi_db";

mongoose.connect(mongoUri)
  .then(() => console.log("Conectado a MongoDB"))
  .catch((err) => console.error("Error al conectar a MongoDB:", err));

app.use("/flights", flightRoutes);

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});