import { OpenAPIRegistry, OpenApiGeneratorV3 } from '@asteasolutions/zod-to-openapi';
import { TaskSchema } from '../schemas/task.schema';

const registry = new OpenAPIRegistry();

// Registrar schema
registry.register('Task', TaskSchema);

// Definir rutas usando schemas
registry.registerPath({
    method: 'get',
    path: '/api/tasks',
    description: 'Listar todas las tareas',
    responses: {
        200: {
            description: 'Lista de tareas',
        },
    },
});

registry.registerPath({
    method: 'post',
    path: '/api/tasks',
    description: 'Crear tarea',
    request: {
        body: {
            content: {
                'application/json': {
                    schema: TaskSchema,
                },
            },
        },
    },
    responses: {
        200: {
            description: 'Tarea creada',
        },
    },
});

// Generar documento
const generator = new OpenApiGeneratorV3(registry.definitions);

export const openApiDocument = generator.generateDocument({
    openapi: '3.0.0',
    info: {
        title: 'Todo API',
        version: '1.0.0',
    },
});