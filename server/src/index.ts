import express from "express";
import { pool } from "./config/database.ts";
import taskRoutes from "./routes/task.routes.ts";

const app = express();
const PORT = Number(process.env.PORT ?? 3000);

app.get("/api/health", (_req, res) => {
  res.status(200).json({
    status: "ok",
    message: "Task Manager API is running"
  });
});


app.get("/api/health/db", async (_req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");

    res.status(200).json({
      status: "ok",
      database: "connected",
      timestamp: result.rows[0].now
    });
  } catch (error) {
    console.error("Database connection failed:", error);

    res.status(503).json({
      status: "error",
      database: "disconnected"
    });
  }
});

app.use("/api/tasks", taskRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});