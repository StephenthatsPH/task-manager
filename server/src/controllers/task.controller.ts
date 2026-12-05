import type { Request, Response } from "express";
import { getAllTasks, getTaskById } from "../repositories/task.repository.ts";

export async function getTasks(
    _req: Request,
    res: Response,    
): Promise<void> {
    try {
        const tasks = await getAllTasks();

        res.status(200).json(tasks);
    } catch (error) {
        console.error("Failed to retrieve tasks:", error);

        res.status(500).json({
            message: "Failed to retrieve tasks"
        });
    };
};

export async function getTask(
    req: Request,
    res: Response
): Promise<void> {
    try {
        const id = Number(req.params.id);

        if (
            !Number.isInteger(id) ||
            id <= 0 ||
            id > 2147483647 
        ) {
            res.status(400).json({
                message: "Invalid task ID"
            });
            return;
        }

        const task = await getTaskById(id);

        if (task === null) {
            res.status(404).json({
                message: "Task not found"
            });
            return;
        }

        res.status(200).json(task);
    } catch (error) {
        console.error("Failed to retrieve task:", error);

        res.status(500).json({
            message: "Failed to retrieve task"
        });
    }
}