import express from "express";
import Redis from "ioredis";
import mongoose from "mongoose";

const app = express();

// Redis Connection
const redis = new Redis(
  process.env.REDIS_URL || "redis://localhost:6379"
);

// Redis Health Check Route
app.get("/redis", async (req, res) => {
  const reply = await redis.ping();

  res.json({
    redis: reply,
  });
});

// Mongo Health Check Route
app.get("/mongo", async (req, res) => {
  const url =
    process.env.MONGO_URL ||
    "mongodb://localhost:27017/chai_aur_redis";

  if (mongoose.connection.readyState === 0) {
    await mongoose.connect(url);
  }

  res.json({
    mongo: "connected",
    database: mongoose.connection.name,
  });
});

// Start Server
app.listen(3000, () => {
  console.log("Server is running on port 3000");
});