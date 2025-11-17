// backend/app.js

import express from "express";
import cors from "cors";
import userRoutes from "./routes/userRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";

const app = express();

// ---------------------------
// ✅ CORS CONFIG
// ---------------------------
app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  })
);

// ---------------------------
app.use(express.json());

// ROUTES
app.use("/api/users", userRoutes);
app.use("/api/order", orderRoutes);

export default app;
