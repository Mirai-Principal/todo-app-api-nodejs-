import { Request, Response } from 'express';
import { TaskModel } from '../models/task.model';
import { TaskStatus } from '../types/task';

export const createTask = async (req: Request, res: Response) => {
    try {
        const id = await TaskModel.create(req.body);
        res.json({ id });
    } catch (error) {
        res.status(500).json(error);
    }
};

export const getAllTasks = async (_: Request, res: Response) => { //? _ indica que no se usara el parametro
    try {
        const tasks = await TaskModel.findAll();
        res.json(tasks);
    } catch (error) {
        res.status(500).json(error);
    }
};

export const getTasksByStatus = async (req: Request, res: Response) => {
    try {
        const status = req.params.status as TaskStatus;
        const tasks = await TaskModel.findByStatus(status);
        res.json(tasks);
    } catch (error) {
        res.status(500).json(error);
    }
};

export const updateTask = async (req: Request, res: Response) => {
    try {
        await TaskModel.update(Number(req.params.id), req.body);
        res.json({ message: 'updated' });
    } catch (error) {
        res.status(500).json(error);
    }
};

export const deleteTask = async (req: Request, res: Response) => {
    try {
        await TaskModel.delete(Number(req.params.id));
        res.json({ message: 'deleted' });
    } catch (error) {
        res.status(500).json(error);
    }
};