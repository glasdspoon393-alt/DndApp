import express from 'express';
import {
  crearEncuentro,
  agregarEnemigo,
  iniciarCombate,
  avanzarTurno,
  getEstadoCombate,
  marcarMuerto,
  infligirDaño,
  resetCombate
} from '../../modules/combate.js';

const router = express.Router();

router.post('/crear', (req, res) => {
  try {
    const { nombre, pesoObjetivo } = req.body;
    const estado = crearEncuentro({ nombre, pesoObjetivo });
    res.status(201).json(estado);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.post('/agregar', (req, res) => {
  try {
    const { id, cantidad } = req.body;
    const resultado = agregarEnemigo({ id, cantidad });
    res.json(resultado);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.post('/iniciar', (req, res) => {
  try {
    const estado = iniciarCombate();
    res.json(estado);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.post('/avanzar', (req, res) => {
  try {
    const estado = avanzarTurno();
    res.json(estado);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.get('/estado', (req, res) => {
  const estado = getEstadoCombate();
  if (!estado) return res.status(404).json({ error: 'No hay encuentro iniciado' });
  res.json(estado);
});

router.post('/muerto', (req, res) => {
  try {
    const { instanceId } = req.body;
    const target = marcarMuerto(instanceId);
    res.json(target);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.post('/daño', (req, res) => {
  try {
    const { instanceId, daño } = req.body;
    const target = infligirDaño(instanceId, daño);
    res.json(target);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.post('/reset', (req, res) => {
  const estado = resetCombate();
  res.json(estado);
});

export default router;
