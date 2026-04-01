import fs from 'fs';
import path from 'path';

// Estado en memoria del combate
const state = {
  encuentro: null,
  participantes: [],
  turnoActual: 0,
  iniciado: false
};

// Ruta de carga de enemigos base
const dataPath = path.join(process.cwd(), 'data', 'enemigos.json');

function cargarEnemigosBase() {
  try {
    const data = fs.readFileSync(dataPath, 'utf8');
    return JSON.parse(data);
  } catch (err) {
    console.warn('No se pudo leer enemigos base:', err.message);
    return [];
  }
}

function crearEncuentro({ nombre = 'Encuentro', pesoObjetivo = 15 } = {}) {
  state.encuentro = {
    nombre,
    pesoObjetivo,
    pesoAcumulado: 0,
    creada: new Date().toISOString()
  };
  state.participantes = [];
  state.turnoActual = 0;
  state.iniciado = false;
  return getEstadoCombate();
}

function _generarInstancia(enemigoBase, contador) {
  const vidaBase = Number(enemigoBase.Vida ?? enemigoBase.vida ?? 0);
  return {
    id: `${enemigoBase.id}-${contador}`,
    baseId: enemigoBase.id,
    nombre: `${enemigoBase.name ?? enemigoBase.nombre ?? 'Enemigo'} ${contador}`,
    vidaMax: vidaBase,
    vidaActual: vidaBase,
    iniciativaBase: Number(enemigoBase.iniciativaBase ?? enemigoBase.iniciativa ?? 0),
    peso: Number(enemigoBase.peso ?? 1),
    muerto: false,
    ordenIniciativa: null
  };
}

function agregarEnemigo({ id, cantidad = 1 } = {}) {
  if (!state.encuentro) {
    throw new Error('No hay encuentro creado. Llama a crearEncuentro() primero.');
  }

  const enemigos = cargarEnemigosBase();
  const enemigoBase = enemigos.find(e => Number(e.id) === Number(id));
  if (!enemigoBase) {
    throw new Error(`No existe enemigo con id ${id}.`);
  }

  const instances = [];
  const startIndex = state.participantes.filter(x => x.baseId === enemigoBase.id).length + 1;

  for (let i = 0; i < cantidad; i++) {
    const instancia = _generarInstancia(enemigoBase, startIndex + i);
    state.participantes.push(instancia);
    instances.push(instancia);
    state.encuentro.pesoAcumulado += instancia.peso;
  }

  return {
    agregado: instances,
    pesoAcumulado: state.encuentro.pesoAcumulado,
    pesoObjetivo: state.encuentro.pesoObjetivo
  };
}

function iniciarCombate() {
  if (!state.encuentro) {
    throw new Error('No hay encuentro creado. Llama a crearEncuentro() primero.');
  }

  if (!state.participantes.length) {
    throw new Error('No hay participantes. Agrega enemigos primero.');
  }

  state.participantes = state.participantes.map(p => {
    const tirada = Math.floor(Math.random() * 20) + 1;
    return {
      ...p,
      ordenIniciativa: (p.iniciativaBase || 0) + tirada
    };
  });

  state.participantes.sort((a, b) => b.ordenIniciativa - a.ordenIniciativa);
  state.turnoActual = 0;
  state.iniciado = true;

  _avanzarAlSiguienteVivo();

  return getEstadoCombate();
}

function _avanzarAlSiguienteVivo() {
  if (state.participantes.length === 0) return null;

  const total = state.participantes.length;
  let contador = 0;
  while (contador < total) {
    const id = (state.turnoActual + contador) % total;
    if (!state.participantes[id].muerto && state.participantes[id].vidaActual > 0) {
      state.turnoActual = id;
      return state.participantes[id];
    }
    contador++;
  }

  return null;
}

function avanzarTurno() {
  if (!state.iniciado) {
    throw new Error('El combate no ha sido iniciado. Llama a iniciarCombate().');
  }

  if (!state.participantes.some(p => !p.muerto && p.vidaActual > 0)) {
    return getEstadoCombate();
  }

  state.turnoActual = (state.turnoActual + 1) % state.participantes.length;
  const siguiente = _avanzarAlSiguienteVivo();

  if (!siguiente) {
    state.iniciado = false;
    return getEstadoCombate();
  }

  return getEstadoCombate();
}

function marcarMuerto(instanceId) {
  const target = state.participantes.find(p => p.id === instanceId);
  if (!target) {
    throw new Error(`No existe participante con id ${instanceId}`);
  }

  target.muerto = true;
  target.vidaActual = 0;
  return target;
}

function infligirDaño(instanceId, daño) {
  const target = state.participantes.find(p => p.id === instanceId);
  if (!target) {
    throw new Error(`No existe participante con id ${instanceId}`);
  }

  target.vidaActual = Math.max(0, target.vidaActual - Number(daño));
  if (target.vidaActual === 0) {
    target.muerto = true;
  }

  return target;
}

function getEstadoCombate() {
  if (!state.encuentro) return null;

  const vivos = state.participantes.filter(p => !p.muerto && p.vidaActual > 0).length;
  const muertos = state.participantes.filter(p => p.muerto || p.vidaActual <= 0).length;

  return {
    encuentro: state.encuentro,
    participantes: state.participantes,
    turnoActual: state.participantes[state.turnoActual] || null,
    totalParticipantes: state.participantes.length,
    vivos,
    muertos,
    iniciado: state.iniciado
  };
}

function resetCombate() {
  state.encuentro = null;
  state.participantes = [];
  state.turnoActual = 0;
  state.iniciado = false;
  return getEstadoCombate();
}

export {
  crearEncuentro,
  agregarEnemigo,
  iniciarCombate,
  avanzarTurno,
  getEstadoCombate,
  marcarMuerto,
  infligirDaño,
  resetCombate
};
