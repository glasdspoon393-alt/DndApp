import express from 'express';
import enemigosRouter from './api/enemigos.js';
import itemsRouter from './api/items.js';
import efectosdeestadoRouter from './api/efectosdeestado.js';
import combateRouter from './api/combate.js';
import { config } from '../config/config.js';

const router = express.Router();

router.use(`${config.API_BASE}/enemigos`, enemigosRouter);
router.use(`${config.API_BASE}/items`, itemsRouter);
router.use(`${config.API_BASE}/efectosdeestado`, efectosdeestadoRouter);
router.use(`${config.API_BASE}/combate`, combateRouter);

// El panel se sirve desde views/admin.ejs y permite capturar evidencias de los módulos.
router.get('/administracion', (req, res) => {
  const modulos = ['enemigos', 'items', 'efectos', 'combate'];
  const modulo = modulos.includes(req.query.modulo) ? req.query.modulo : 'enemigos';
  res.render('admin', { modulo });
});

// Compatibilidad con el enlace existente del módulo de combate.
router.get('/combate', (req, res) => res.redirect('/administracion?modulo=combate'));

export default router;
