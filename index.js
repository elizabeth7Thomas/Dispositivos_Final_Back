const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

// Configuración de entorno
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors()); // Permite peticiones desde la App Android/React Native
app.use(express.json());

// Importar Rutas
const conferenciasRoutes = require('./routes/conferencias');

// Uso de Rutas
app.use('/api/conferencias', conferenciasRoutes);

// Ruta base de prueba
app.get('/', (req, res) => {
    res.send('API CITEIN 2025 Funcionando. Visita /api/conferencias para ver los datos.');
});

// Iniciar Servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
    console.log(`Datos disponibles en http://localhost:${PORT}/api/conferencias`);
});