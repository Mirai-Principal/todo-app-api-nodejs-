import express from 'express';
import cors from 'cors';
import taskRoutes from './routes/task.routes';

import swaggerUi from 'swagger-ui-express';
import { openApiDocument } from './docs/swagger';

const app = express();

// Swagger
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(openApiDocument));

// Middleware
app.use(cors()); //? CORS permite que el frontend se comunique con el backend
app.use(express.json()); //? Express convierte las peticiones en JSON

// Routes
app.use('/api/tasks', taskRoutes); //? Todas las rutas de tareas empiezan con /api/tasks

export default app;