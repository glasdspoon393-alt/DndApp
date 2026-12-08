# Evidencias de operación (Anexo G)

La aplicación ofrece una interfaz de administración en `http://localhost:5500/administracion`. Para capturar los módulos directamente:

- Anexo B — Enemigos: `/administracion?modulo=enemigos`
- Anexo C — Objetos: `/administracion?modulo=items`
- Anexo D — Efectos de estado: `/administracion?modulo=efectos`
- Anexo E — Combate e iniciativa: `/administracion?modulo=combate`

En cada módulo CRUD se pueden registrar, consultar, modificar y eliminar elementos. La API guarda los cambios en `data/enemigos.json`, `data/items.json` y `data/efectosdeestado.json`. Para evidenciar cada operación, toma una captura después de guardar, al filtrar/consultar, tras editar y después de eliminar un registro de prueba.

## Inicio local

```bash
npm install
npm start
```

Abrir `http://localhost:5500/administracion`. El proceso requiere Node.js y acceso local a los archivos del repositorio.

## Ejemplos CRUD API

```bash
# Consultar
curl http://localhost:5500/api/enemigos

# Registrar un enemigo de prueba
curl -X POST http://localhost:5500/api/enemigos -H 'Content-Type: application/json' -d '{"name":"Enemigo de prueba","Tier":"1","Vida":12}'

# Modificar (cambia 21 por el ID devuelto al registrar)
curl -X PUT http://localhost:5500/api/enemigos/21 -H 'Content-Type: application/json' -d '{"Vida":18}'

# Eliminar el registro de prueba
curl -X DELETE http://localhost:5500/api/enemigos/21
```

Usar un registro de prueba y retirarlo al terminar las capturas para conservar limpios los datos del compendio.
