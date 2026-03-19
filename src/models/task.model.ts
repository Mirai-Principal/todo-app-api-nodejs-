import db from '../db/database';
import { Task, TaskStatus } from '../types/task';

export const TaskModel = {
    // Create a new task
    create(task: Task): Promise<number> {
        return new Promise((resolve, reject) => {
            db.run(
                `INSERT INTO tasks (title, description) VALUES (?, ?)`,
                [task.title, task.description],
                function (err) {
                    if (err) reject(err);
                    else resolve(this.lastID);
                }
            );
        });
    },

    // Find all tasks
    findAll(): Promise<Task[]> {
        return new Promise((resolve, reject) => {
            db.all(`SELECT * FROM tasks`, [], (err, rows) => {
                if (err) reject(err);
                else resolve(rows as Task[]);
            });
        });
    },

    // Find tasks by status
    findByStatus(status: TaskStatus): Promise<Task[]> {
        return new Promise((resolve, reject) => {
            db.all(
                `SELECT * FROM tasks WHERE status = ?`,
                [status],
                (err, rows) => {
                    if (err) reject(err);
                    else resolve(rows as Task[]);
                }
            );
        });
    },

    // Update a task
    update(id: number, task: Task): Promise<void> {
        return new Promise((resolve, reject) => {
            db.run(
                `UPDATE tasks SET title=?, description=?, status=? WHERE id=?`,
                [task.title, task.description, task.status, id],
                (err) => {
                    if (err) reject(err);
                    else resolve();
                }
            );
        });
    },

    // Delete a task
    delete(id: number): Promise<void> {
        return new Promise((resolve, reject) => {
            db.run(`DELETE FROM tasks WHERE id=?`, [id], (err) => {
                if (err) reject(err);
                else resolve();
            });
        });
    },
};