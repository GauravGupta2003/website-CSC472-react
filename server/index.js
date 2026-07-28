import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import mongoose from "mongoose";
import { menuSeed } from "./data/menuSeed.js";
import MenuItem from "./models/MenuItem.js";
import cartRoutes from "./routes/cartRoutes.js";
import menuRoutes from "./routes/menuRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";

dotenv.config();

const app = express();
const port = Number(process.env.PORT ?? 5001);
const mongoUri = process.env.MONGODB_URI;

if (!mongoUri) {
  throw new Error("Missing MONGODB_URI. Add it to your environment before starting the server.");
}

app.use(
  cors({
    origin: true,
    credentials: true,
  }),
);
app.use(express.json());

app.get("/api/health", (_request, response) => {
  response.json({ status: "ok" });
});

app.use("/api/menu-items", menuRoutes);
app.use("/api/carts", cartRoutes);
app.use("/api/orders", orderRoutes);

app.use((error, _request, response, _next) => {
  if (error instanceof mongoose.Error.ValidationError) {
    response.status(400).json({
      message: "Validation failed.",
      details: Object.values(error.errors).map((entry) => entry.message),
    });
    return;
  }

  if (error?.code === 11000) {
    response.status(409).json({ message: "A record with that unique value already exists." });
    return;
  }

  response.status(500).json({
    message: "Internal server error.",
    details: process.env.NODE_ENV === "production" ? undefined : error.message,
  });
});

async function seedMenuItems() {
  const menuItemCount = await MenuItem.countDocuments();

  if (menuItemCount === 0) {
    await MenuItem.insertMany(menuSeed);
  }
}

async function startServer() {
  await mongoose.connect(mongoUri);
  await seedMenuItems();

  app.listen(port, () => {
    console.log(`API server listening on http://localhost:${port}`);
  });
}

startServer().catch((error) => {
  console.error("Failed to start API server.", error);
  process.exit(1);
});
