import express from 'express';
import enemigosRouter from './api/enemigos.js';
import itemsRouter from './api/items.js';
import efectosdeestadoRouter from './api/efectosdeestado.js';
import combateRouter from './api/combate.js';
import { config } from '../config/config.js';

const router = express.Router();

// Rutas API
router.use(config.API_BASE + '/enemigos', enemigosRouter);
router.use(config.API_BASE + '/items', itemsRouter);
router.use(config.API_BASE + '/efectosdeestado', efectosdeestadoRouter);
router.use(config.API_BASE + '/combate', combateRouter);

// Interfaces de administración
router.get('/administracion', (req, res) => {
  res.render('admin', { modulo: req.query.modulo || 'enemigos' });
});

// Ruta de bienvenida
router.get('/', (req, res) => {
  res.send(`
    <h1>Bienvenido a Compendio del Maestro</h1>
    <p><a href="/administracion">Abrir panel de administración</a></p>
    <p>APIs disponibles:</p>
    <ul>
      <li><a href="${config.API_BASE}/enemigos">${config.API_BASE}/enemigos</a></li>
      <li><a href="${config.API_BASE}/items">${config.API_BASE}/items</a></li>
      <li><a href="${config.API_BASE}/efectosdeestado">${config.API_BASE}/efectosdeestado</a></li>
      <li><a href="/combate">/combate</a> (UI de combate)</li>
    </ul>
  `);
});

router.get('/combate', (req, res) => {
  res.redirect('/administracion?modulo=combate');
});

export default router;
