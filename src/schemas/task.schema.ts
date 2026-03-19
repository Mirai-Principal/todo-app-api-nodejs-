import { z } from '../lib/zod';

export const TaskSchema = z.object({
    id: z.number().optional(),
    title: z.string().min(1),
    description: z.string().optional(),
    status: z.enum(['todo', 'in_progress', 'done']).default('todo'),
    created_at: z.string().optional(),
});

export const CreateTaskSchema = TaskSchema.pick({
    title: true,
    description: true,
});

export const UpdateTaskSchema = TaskSchema.partial();

export const UpdateStatusSchema = TaskSchema.pick({
    status: true,
});