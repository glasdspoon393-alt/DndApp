import express from 'express';
import { saveJSON } from '../config/datos.js';

/** Crea endpoints CRUD que persisten cada cambio en el archivo JSON correspondiente. */
export function createCrudRouter({ collection, filename, label }) {
  const router = express.Router();

  function persist(nextItems, res) {
    if (!saveJSON(filename, nextItems)) {
      res.status(500).json({ error: `No se pudieron guardar los cambios de ${label}` });
      return false;
    }
    collection.splice(0, collection.length, ...nextItems);
    return true;
  }

  router.get('/', (req, res) => res.json(collection));

  router.get('/:id', (req, res) => {
    const item = collection.find(entry => entry.id === Number(req.params.id));
    if (!item) return res.status(404).json({ error: `${label} no encontrado` });
    res.json(item);
  });

  router.post('/', (req, res) => {
    if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
      return res.status(400).json({ error: 'El cuerpo debe ser un objeto JSON' });
    }
    const nextItems = [...collection];
    const item = {
      ...req.body,
      id: Math.max(0, ...collection.map(entry => Number(entry.id) || 0)) + 1
    };
    nextItems.push(item);
    if (!persist(nextItems, res)) return;
    res.status(201).json(item);
  });

  router.put('/:id', (req, res) => {
    if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
      return res.status(400).json({ error: 'El cuerpo debe ser un objeto JSON' });
    }
    const id = Number(req.params.id);
    const index = collection.findIndex(entry => entry.id === id);
    if (index < 0) return res.status(404).json({ error: `${label} no encontrado` });

    const nextItems = [...collection];
    const updated = { ...collection[index], ...req.body, id };
    nextItems[index] = updated;
    if (!persist(nextItems, res)) return;
    res.json(updated);
  });

  router.delete('/:id', (req, res) => {
    const id = Number(req.params.id);
    const index = collection.findIndex(entry => entry.id === id);
    if (index < 0) return res.status(404).json({ error: `${label} no encontrado` });

    const nextItems = collection.filter(entry => entry.id !== id);
    if (!persist(nextItems, res)) return;
    res.json(collection.find(entry => entry.id === id) || { id, eliminado: true });
  });

  return router;
}
