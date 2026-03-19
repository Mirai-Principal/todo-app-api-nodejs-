import { Router } from 'express';
import {
    createTask,
    getAllTasks,
    getTasksByStatus,
    updateTask,
    deleteTask,
} from '../controllers/task.controller';
import { validate } from '../middlewares/validate';
import { CreateTaskSchema, UpdateTaskSchema } from '../schemas/task.schema';

const router = Router();

router.post('/', validate(CreateTaskSchema), createTask);
router.get('/', getAllTasks);
router.get('/status/:status', getTasksByStatus);
router.put('/:id', validate(UpdateTaskSchema), updateTask);
router.delete('/:id', deleteTask);

export default router;