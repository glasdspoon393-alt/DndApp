# Estructura de Carpetas del Proyecto

## 📁 Guía de Carpetas

### `/config`
Configuración centralizada del proyecto
- `config.js` - Variables de configuración (puerto, host, rutas)
- `datos.js` - Gestor de carga/guardado de JSON

### `/data`
Almacenamiento de datos en JSON
- `enemigos.json` - Base de enemigos
- `items.json` - Catálogo de ítems
- `efectosdeestado.json` - Efectos y estados especiales

### `/public`
Archivos estáticos del frontend (HTML, CSS, JS)
- `index.html` - Página principal
- `/css` - Estilos (organizar por módulos)
- `/js` - JavaScript del cliente
- `/images` - Imágenes e iconos

### `/routes`
Definición de rutas Express
- `index.js` - Router principal
- `/api` - Endpoints de API
  - `enemigos.js` - CRUD de enemigos
  - `items.js` - CRUD de ítems
  - `efectosdeestado.js` - CRUD de efectos

### `/views`
Templates EJS para renderizado del servidor (futuro)

## 🎯 Flujo de Datos

```
Cliente (index.html)
    ↓
Frontend (js/app.js)
    ↓
API Routes (/api/*)
    ↓
Handlers (routes/api/*)
    ↓
Data Manager (config/datos.js)
    ↓
JSON Files (data/*)
```

## 🔄 Próximas Características

### Módulo de Combate (`routes/api/combate.js`)
```javascript
POST   /api/combate/iniciar       # Comenzar encuentro
GET    /api/combate/:id           # Obtener estado
POST   /api/combate/:id/turno     # Resolver turno
DELETE /api/combate/:id           # Finalizar combate
```

### Módulo de Inventario (`routes/api/inventario.js`)
```javascript
GET    /api/inventario            # Listar inventario
POST   /api/inventario/item       # Agregar ítem
PUT    /api/inventario/item/:id   # Actualizar cantidad
DELETE /api/inventario/item/:id   # Remover ítem
```

### Módulo de Campaña (`routes/api/campana.js`)
```javascript
GET    /api/campana               # Estado de campaña
POST   /api/campana/mision        # Agregar misión
PUT    /api/campana/mision/:id    # Actualizar misión
DELETE /api/campana/mision/:id    # Completar/Limpiar misión
```

## 📝 Notas de Desarrollo

- Los JSONs se cargan en memoria al iniciar el servidor
- Para persistencia real, considera migrar a una base de datos
- Los cambios vía API se aplican en memoria pero no se guardan a disco (ajustar si es necesario)
- Estructura modular permite fácil expansión sin refactorizar
