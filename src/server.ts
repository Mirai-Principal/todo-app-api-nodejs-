import dotenv from 'dotenv';
dotenv.config();

import app from './app';

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`✅ El servidor esta corriendo en el puerto ${PORT}`);
    console.log(`📄 Documentación de Swagger: http://localhost:${PORT}/api/docs`);
});