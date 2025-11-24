const express = require('express');
const router = express.Router();
const conferenciasData = require('../data/conferencias.json');

// Obtener todas las conferencias/actividades
router.get('/', (req, res) => {
    try {
        res.status(200).json(conferenciasData);
    } catch (error) {
        res.status(500).json({ message: "Error al obtener los datos." });
    }
});

// Obtener una actividad por ID (Para la pantalla de "Detalle")
router.get('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const actividad = conferenciasData.find(item => item.id === id);

    if (actividad) {
        res.status(200).json(actividad);
    } else {
        res.status(404).json({ message: "Actividad no encontrada." });
    }
});

module.exports = router;