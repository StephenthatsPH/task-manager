import type { Request, Response } from "express";
import { getAllTasks } from "../repositories/task.repository.ts";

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