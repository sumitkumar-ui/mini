import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";

import authRoutes from "./routes/authRoutes.js";
import careerRoutes from "./routes/careerRoutes.js";

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

// MONGODB CONNECTION
mongoose
  .connect(process.env.MongoDBURI)
  .then(() => console.log("✅ MongoDB Connected Successfully"))
  .catch((err) => console.log("❌ MongoDB Error:", err));

// ROUTES
app.use("/api/auth", authRoutes);
app.use("/api/career", careerRoutes);

app.listen(process.env.PORT, () =>
  console.log(`🚀 Server running on port ${process.env.PORT}`)
);
