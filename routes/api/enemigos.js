import express from 'express';
import { datos, loadJSON } from '../../config/datos.js';

const router = express.Router();

// GET todos los enemigos
router.get('/', (req, res) => {
  res.json(datos.enemigos);
});

// GET enemigo por ID
router.get('/:id', (req, res) => {
  const enemigo = datos.enemigos.find(e => e.id === parseInt(req.params.id));
  if (enemigo) {
    res.json(enemigo);
  } else {
    res.status(404).json({ error: 'Enemigo no encontrado' });
  }
});

// POST nuevo enemigo
router.post('/', (req, res) => {
  const nuevoEnemigo = {
    id: Math.max(...datos.enemigos.map(e => e.id), 0) + 1,
    ...req.body
  };
  datos.enemigos.push(nuevoEnemigo);
  res.status(201).json(nuevoEnemigo);
});

// PUT actualizar enemigo
router.put('/:id', (req, res) => {
  const index = datos.enemigos.findIndex(e => e.id === parseInt(req.params.id));
  if (index !== -1) {
    datos.enemigos[index] = { ...datos.enemigos[index], ...req.body, id: parseInt(req.params.id) };
    res.json(datos.enemigos[index]);
  } else {
    res.status(404).json({ error: 'Enemigo no encontrado' });
  }
});

// DELETE eliminar enemigo
router.delete('/:id', (req, res) => {
  const index = datos.enemigos.findIndex(e => e.id === parseInt(req.params.id));
  if (index !== -1) {
    const eliminado = datos.enemigos.splice(index, 1);
    res.json(eliminado[0]);
  } else {
    res.status(404).json({ error: 'Enemigo no encontrado' });
  }
});

export default router;
