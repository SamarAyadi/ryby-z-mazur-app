import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
import contactRoutes from "./routes/contact.js";
import productsRoutes from "./routes/products.js";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();

app.use(express.json());
app.use(cors());

app.use("/api/contact", contactRoutes);
app.use("/api/products", productsRoutes);

if (process.env.NODE_ENV === "production") {
  app.use(express.static(join(__dirname, "../dist/public")));
  
  app.get("*", (req, res) => {
    res.sendFile(join(__dirname, "../dist/public/index.html"));
  });
}

const connectDB = async () => {
  try {
    if (!process.env.MONGODB_URI) {
      console.log("Warning: MONGODB_URI not set. Running without database.");
      return false;
    }
    
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB connected successfully");
    return true;
  } catch (error) {
    console.error("MongoDB connection error:", error.message);
    return false;
  }
};

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();
  
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();
