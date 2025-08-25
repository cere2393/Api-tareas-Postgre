const express = require('express');
const repo = require('./tareasRepo');

const router = express.Router();

// GET /tareas -> lista todas
router.get('/', async (_req, res) => {
    const lista = await repo.getAll();
    res.json(lista);
});

// GET /tareas/:id -> una tarea por id
router.get('/:id', async (req, res) => {
    const id = Number(req.params.id);
    const tarea = await repo.getById(id);
    if (!tarea) return res.status(404).json({ mensaje: 'Tarea no encontrada' });
    res.json(tarea);
});

// POST /tareas -> crea y devuelve el listado completo
router.post('/', async (req, res) => {
    const { titulo, completada = false } = req.body || {};
    if (!titulo || typeof titulo !== 'string') {
        return res.status(400).json({ mensaje: 'titulo es requerido (string)' });
    }
    await repo.create({ titulo, completada });
    const lista = await repo.getAll();
    res.status(201).json(lista);
});

// PUT /tareas/:id -> actualiza y devuelve la modificada
router.put('/:id', async (req, res) => {
    const id = Number(req.params.id);
    const existe = await repo.getById(id);
    if (!existe) return res.status(404).json({ mensaje: 'Tarea no encontrada' });

    const modificada = await repo.update(id, req.body || {});
    if (!modificada) return res.status(400).json({ mensaje: 'Nada para actualizar' });
    res.json(modificada);
});

// DELETE /tareas/:id -> elimina y devuelve la eliminada
router.delete('/:id', async (req, res) => {
    const id = Number(req.params.id);
    const eliminada = await repo.remove(id);
    if (!eliminada) return res.status(404).json({ mensaje: 'Tarea no encontrada' });
    res.json(eliminada);
});

module.exports = router;
