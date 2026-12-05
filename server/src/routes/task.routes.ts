import { Router } from "express";
import { getTasks, getTask } from "../controllers/task.controller.ts";

const router = Router();

router.get("/", getTasks);
router.get("/:id", getTask)

export default router;