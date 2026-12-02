import express from "express";

const app = express();
const PORT = 3000;

app.get("/api/health", (_req, res) => {
  res.status(200).json({
    status: "ok",
    message: "Task Manager API is running"
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});