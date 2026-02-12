import express from "express";
import dotenv from "dotenv";

dotenv.config();

const app = express();

const PORT = process.env.PORT || 8080;

app.use("/", (_req, res) => {
  res.json({
    message: "Hello from docker!",
  });
});

app.listen(PORT, () => {
  console.log(`sever is running on http://localhost:${PORT}`);
});