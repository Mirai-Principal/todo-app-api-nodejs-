# Todo API Backend

Una API RESTful para la gestión de tareas (Todos) construida con Node.js, Express y TypeScript.

## Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:
- [Node.js](https://nodejs.org/) (versión 16 o superior recomendada)
- `npm` (viene incluido con Node.js)

## Instalación

1. Clona el repositorio e ingresa a la carpeta del proyecto.
2. Instala las dependencias necesarias:

```bash
npm install
```

## Configuración

Copia el archivo de ejemplo de variables de entorno y renómbralo a `.env`:

```bash
cp .env.example .env
```

Asegúrate de configurar las variables necesarias dentro del archivo `.env`, como el puerto (`PORT=3000`).

## Scripts Disponibles

En el directorio del proyecto, puedes ejecutar los siguientes comandos:

### `npm run dev`
Inicia el servidor en modo de desarrollo usando `tsx`. Se recargará automáticamente al hacer cambios en los archivos.

### `npm run build`
Compila el proyecto de TypeScript (`src`) a JavaScript puro dentro de la carpeta `dist`.

### `npm start`
Inicia la aplicación en producción utilizando los archivos compilados en `dist/server.js` (requiere haber ejecutado el build primero).

## Documentación de la API

Este proyecto usa **Swagger** para documentar los endpoints. Una vez que inicies el servidor (en modo local), puedes acceder a la interfaz interactiva de Swagger en tu navegador:

👉 **[http://localhost:3000/api/docs](http://localhost:3000/api/docs)** *(asegúrate de usar el puerto que definiste en tu `.env`)*

## Endpoints Principales

La ruta principal de tareas se encuentra bajo `/api/tasks`:

- `GET /api/tasks` - Obtener todas las tareas.
- `GET /api/tasks/status/{status}` - Filtrar tareas por estado.
- `POST /api/tasks` - Crear una nueva tarea.
- `PUT /api/tasks/{id}` - Actualizar una tarea existente.
- `DELETE /api/tasks/{id}` - Eliminar una tarea.

Puedes ver los esquemas y probar las peticiones directamente desde la documentación de Swagger de la interfaz.
