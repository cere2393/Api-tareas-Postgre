require('dotenv').config();
const express = require('express');
const tareasRoutes = require('./tareasRoutes');

const app = express();

// Para que pueda leer JSON en las peticiones
app.use(express.json());

// Usamos las rutas de tareas
app.use('/tareas', tareasRoutes);

// 404 genérico si la ruta no existe
app.use((req, res) => res.status(404).json({ mensaje: 'No encontrado' }));

// Inicia el servidor
const port = process.env.PORT || 3001;
app.listen(port, () => {
    console.log(`API escuchando en http://localhost:${port}`);
});
