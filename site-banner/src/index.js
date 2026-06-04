import express from "express";
import Redis from "ioredis";

const app = express();
app.use(express.json());

const redis = new Redis(
  process.env.REDIS_URL || "redis://localhost:6379"
);

const BANNER_KEY = "app:banner";

// Create / Update Banner
app.post("/banner", async (req, res) => {
  await redis.set(
    BANNER_KEY,
    req.body.message || "Welcome to chai aur redis!"
  );

  res.json({
    success: true,
  });
});

// Get Banner
app.get("/banner", async (req, res) => {
  const message = await redis.get(BANNER_KEY);

  res.json({
    message,
  });
});

// Delete Banner
app.delete("/banner", async (req, res) => {
  await redis.del(BANNER_KEY);

  res.json({
    success: true,
  });
});

// Check Banner Exists
app.get("/banner/exists", async (req, res) => {
  const exists = await redis.exists(BANNER_KEY);

  res.json({
    exists: Boolean(exists),
  });
});

app.listen(3012, () => {
  console.log("Server running on http://localhost:3011");
});