export const PRIORITIES = ["low", "medium", "high"] as const;

export type Priority = (typeof PRIORITIES)[number];

export interface Task {
    id: number;
    title: string;
    description: string;
    priority: Priority;
    completed: boolean;
    createdAt: string;
    updatedAt: string;
}

export type CreateTaskInput = Pick<
    Task,
    "title" | "description" | "priority"
>;

export type UpdateTaskInput = Partial<
    Pick<Task, "title" | "description" | "priority" | "completed">
>;