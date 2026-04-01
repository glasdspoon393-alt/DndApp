import express from 'express';
import { datos } from '../../config/datos.js';

const router = express.Router();

// GET todos los efectos de estado
router.get('/', (req, res) => {
  res.json(datos.efectosdeestado);
});

// GET efecto por ID
router.get('/:id', (req, res) => {
  const efecto = datos.efectosdeestado.find(e => e.id === parseInt(req.params.id));
  if (efecto) {
    res.json(efecto);
  } else {
    res.status(404).json({ error: 'Efecto no encontrado' });
  }
});

// POST nuevo efecto
router.post('/', (req, res) => {
  const nuevoEfecto = {
    id: Math.max(...datos.efectosdeestado.map(e => e.id), 0) + 1,
    ...req.body
  };
  datos.efectosdeestado.push(nuevoEfecto);
  res.status(201).json(nuevoEfecto);
});

// PUT actualizar efecto
router.put('/:id', (req, res) => {
  const index = datos.efectosdeestado.findIndex(e => e.id === parseInt(req.params.id));
  if (index !== -1) {
    datos.efectosdeestado[index] = { ...datos.efectosdeestado[index], ...req.body, id: parseInt(req.params.id) };
    res.json(datos.efectosdeestado[index]);
  } else {
    res.status(404).json({ error: 'Efecto no encontrado' });
  }
});

// DELETE eliminar efecto
router.delete('/:id', (req, res) => {
  const index = datos.efectosdeestado.findIndex(e => e.id === parseInt(req.params.id));
  if (index !== -1) {
    const eliminado = datos.efectosdeestado.splice(index, 1);
    res.json(eliminado[0]);
  } else {
    res.status(404).json({ error: 'Efecto no encontrado' });
  }
});

export default router;
