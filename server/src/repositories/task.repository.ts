import { pool } from "../config/database.ts";
import type { Task } from "../types/task.ts";

type TaskRow = Omit<Task, "createdAt" | "updatedAt"> & {
    createdAt: Date;
    updatedAt: Date;
};

function mapTaskRow(row: TaskRow): Task {
    return {
        ...row,
        createdAt: row.createdAt.toISOString(),
        updatedAt: row.updatedAt.toISOString(),
    };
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

    return result.rows.map(mapTaskRow);
}

export async function getTaskById(
    id: number
): Promise<Task | null> {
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
        WHERE id = $1`,
        [id]
    )

    if (result.rows.length === 0) {
        return null;
    }

    return mapTaskRow(result.rows[0]);

}