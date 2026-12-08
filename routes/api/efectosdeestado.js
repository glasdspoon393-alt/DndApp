import { datos } from '../../config/datos.js';
import { createCrudRouter } from '../crud.js';

export default createCrudRouter({
  collection: datos.efectosdeestado,
  filename: 'efectosdeestado.json',
  label: 'Efecto de estado'
});
