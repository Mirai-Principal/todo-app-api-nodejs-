import { Router } from 'express';
import {
    createTask,
    getAllTasks,
    getTasksByStatus,
    updateTask,
    deleteTask,
} from '../controllers/task.controller';

const router = Router();

router.post('/', createTask);
router.get('/', getAllTasks);
router.get('/status/:status', getTasksByStatus);
router.put('/:id', updateTask);
router.delete('/:id', deleteTask);

export default router;