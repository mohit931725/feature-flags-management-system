import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import { createClient } from "redis";

import flagRoutes from "./routes/flagRoutes.js";

dotenv.config();
const app = express();
app.use(express.json());
app.use(cors());

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.error(err));

// Redis connection
export const redisClient = createClient({ url: process.env.REDIS_URL });
redisClient.connect().then(() => console.log("✅ Redis connected"));

// ----------------------------
// ROUTES
app.use("/api/flags", flagRoutes);

// 👇 Add SSE endpoint HERE
app.get("/api/flags/stream", async (req, res) => {
  res.set({
    "Content-Type": "text/event-stream",
    "Cache-Control": "no-cache",
    Connection: "keep-alive",
  });

  const subscriber = redisClient.duplicate();
  await subscriber.connect();
  await subscriber.subscribe("flagUpdate", (message) => {
    res.write(`data: ${message}\n\n`);
  });

  req.on("close", async () => {
    await subscriber.disconnect();
  });
});

// ----------------------------

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
