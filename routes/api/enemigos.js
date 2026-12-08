import { datos } from '../../config/datos.js';
import { createCrudRouter } from '../crud.js';

export default createCrudRouter({
  collection: datos.enemigos,
  filename: 'enemigos.json',
  label: 'Enemigo'
});
