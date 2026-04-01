import express from 'express';
import { datos } from '../../config/datos.js';

const router = express.Router();

// GET todos los items
router.get('/', (req, res) => {
  res.json(datos.items);
});

// GET item por ID
router.get('/:id', (req, res) => {
  const item = datos.items.find(i => i.id === parseInt(req.params.id));
  if (item) {
    res.json(item);
  } else {
    res.status(404).json({ error: 'Item no encontrado' });
  }
});

// POST nuevo item
router.post('/', (req, res) => {
  const nuevoItem = {
    id: Math.max(...datos.items.map(i => i.id), 0) + 1,
    ...req.body
  };
  datos.items.push(nuevoItem);
  res.status(201).json(nuevoItem);
});

// PUT actualizar item
router.put('/:id', (req, res) => {
  const index = datos.items.findIndex(i => i.id === parseInt(req.params.id));
  if (index !== -1) {
    datos.items[index] = { ...datos.items[index], ...req.body, id: parseInt(req.params.id) };
    res.json(datos.items[index]);
  } else {
    res.status(404).json({ error: 'Item no encontrado' });
  }
});

// DELETE eliminar item
router.delete('/:id', (req, res) => {
  const index = datos.items.findIndex(i => i.id === parseInt(req.params.id));
  if (index !== -1) {
    const eliminado = datos.items.splice(index, 1);
    res.json(eliminado[0]);
  } else {
    res.status(404).json({ error: 'Item no encontrado' });
  }
});

export default router;
