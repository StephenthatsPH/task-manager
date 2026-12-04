import { pool } from "../config/database.ts";
import type { Task } from "../types/task.ts";

type TaskRow = Omit<Task, "createdAt" | "updatedAt"> & {
    createdAt: Date;
    updatedAt: Date;
};

export async function getAllTasks(): Promise<Task[]> {
    const result = await pool.query<TaskRow>(`
        SELECT
            id,
            title,
            description,
            priority,
            completed,
            created_at AS "createdAt",
            updated_at AS "updatedAt"
        FROM tasks
        ORDER BY id ASC
    `);

    return result.rows.map((row) => ({
        ...row,
        createdAt: row.createdAt.toISOString(),
        updatedAt: row.updatedAt.toISOString(),
    }));
}