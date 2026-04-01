# 🎲 Compendio del Maestro

Un sistema completo para gestionar enemigos, ítems y efectos de estado para campañas de D&D (Dungeons & Dragons).

## 📋 Estructura del Proyecto

```
dndprueba/
├── app.js                 # Servidor Express principal
├── package.json           # Dependencias del proyecto
├── .gitignore            # Archivos a ignorar en Git
├── README.md             # Este archivo
│
├── config/               # Configuración
│   ├── config.js         # Configuración general
│   └── datos.js          # Gestor de datos JSON
│
├── data/                 # Datos (JSONs)
│   ├── enemigos.json
│   ├── items.json
│   └── efectosdeestado.json
│
├── routes/               # Rutas Express
│   ├── index.js          # Router principal
│   └── api/
│       ├── enemigos.js
│       ├── items.js
│       └── efectosdeestado.js
│
├── public/               # Archivos estáticos (frontend)
│   ├── index.html        # Página principal
│   ├── css/              # Estilos CSS (futuros)
│   ├── js/
│   │   ├── app.js        # Lógica principal del frontend
│   │   └── data.js       # Datos embebidos (opcional)
│   └── images/           # Imágenes (futuras)
│
├── views/                # Templates EJS (futuras)
└── routes/               # Rutas adicionales (futuras)
```

## 🚀 Inicio Rápido

### 1. Instalación

```bash
# Instalar dependencias
npm install
```

### 2. Ejecutar el servidor

```bash
# Modo producción
npm start

# Modo desarrollo (con reinicio automático)
npm run dev
```

El servidor estará disponible en: `http://localhost:5500`

## 📡 API Endpoints

### Enemigos

```
GET    /api/enemigos         # Listar todos los enemigos
GET    /api/enemigos/:id     # Obtener enemigo por ID
POST   /api/enemigos         # Crear nuevo enemigo
PUT    /api/enemigos/:id     # Actualizar enemigo
DELETE /api/enemigos/:id     # Eliminar enemigo
```

**Ejemplo de respuesta:**
```json
{
  "id": 1,
  "name": "Bandido",
  "Tier": "1",
  "Velocidad": "3",
  "Vida": "20",
  "Armadura": "0",
  "Daño": "2d6",
  "Rango": "1",
  "Accion": "d20: 10-20",
  "Extras": "crítico causa sangrado",
  "Xp": "5 x kill, 2 por asistencia"
}
```

### Ítems

```
GET    /api/items            # Listar todos los ítems
GET    /api/items/:id        # Obtener ítem por ID
POST   /api/items            # Crear nuevo ítem
PUT    /api/items/:id        # Actualizar ítem
DELETE /api/items/:id        # Eliminar ítem
```

### Efectos de Estado

```
GET    /api/efectosdeestado          # Listar todos los efectos
GET    /api/efectosdeestado/:id      # Obtener efecto por ID
POST   /api/efectosdeestado          # Crear nuevo efecto
PUT    /api/efectosdeestado/:id      # Actualizar efecto
DELETE /api/efectosdeestado/:id      # Eliminar efecto
```

## 🛠️ Configuración

### Variables de Entorno

Crea un archivo `.env` en la raíz (opcional):

```
NODE_ENV=development
PORT=5500
HOST=0.0.0.0
```

### Archivo de Configuración

Edita `config/config.js` para personalizar:

```javascript
export const config = {
  PORT: process.env.PORT || 5500,
  HOST: process.env.HOST || '0.0.0.0',
  ENV: process.env.NODE_ENV || 'development',
  API_BASE: '/api'
};
```

## 📦 Estructura de Datos

### Enemigo
```json
{
  "id": number,
  "name": string,
  "Tier": "1" | "2" | "3",
  "Velocidad": number,
  "Vida": number,
  "Armadura": string,
  "Daño": string,
  "Rango": number | string,
  "Accion": string,
  "Extras": string,
  "Xp": string
}
```

### Ítem
```json
{
  "id": number,
  "name": string,
  "description": string,
  "damage": string
}
```

### Efecto de Estado
```json
{
  "id": number,
  "name": string,
  "Daño": string,
  "Duracion": string,
  "Efecto": string,
  "Interacciones": string,
  "Descripcion": string
}
```

## 🎨 Frontend

### Módulos Principales

- **data.js**: Contiene los datos y definiciones de columnas
- **app.js**: Lógica de interactividad y renderización

### Funcionalidades Actuales

- ✅ Búsqueda y filtrado de enemigos, ítems y efectos
- ✅ Visualización en tablas con estilos personalizados
- ✅ Selector de tipo de datos
- ✅ Contador de resultados

### Funcionalidades Futuras

- ⏳ Módulo de Combate (gestor de encuentros)
- ⏳ Módulo de Inventario
- ⏳ Módulo de Campaña (mapas y misiones)
- ⏳ Edición en tiempo real de datos
- ⏳ Gestión de usuarios

## 🔧 Desarrollo

### Agregar nuevo endpoint

1. Crea el archivo de rutas en `routes/api/`
2. Importa el router en `routes/index.js`
3. Agrega la ruta:

```javascript
import router from './routes/index.js';
router.use('/api/nueva-ruta', nuevoRouter);
```

### Modificar datos

Edita los archivos JSON en la carpeta `data/`:

- `data/enemigos.json`
- `data/items.json`
- `data/efectosdeestado.json`

O usa la API para agregar datos:

```bash
curl -X POST http://localhost:5500/api/enemigos \
  -H "Content-Type: application/json" \
  -d '{"name":"Nuevo Enemigo","Tier":"1",...}'
```

## 📝 Scripts Disponibles

```bash
npm start          # Ejecutar servidor
npm run dev        # Ejecutar con reinicio automático (requiere Node 18.11.0+)
```

## 🚀 Despliegue en Servidor

### Preparación

1. Verifica que los datos estén en `data/` no en la raíz
2. Instala dependencias: `npm install`
3. Configura variables de entorno si es necesario

### Opciones de Despliegue

**Usando PM2 (recomendado):**

```bash
npm install -g pm2
pm2 start app.js --name "dnd-compendio"
pm2 save
pm2 startup
```

**Usando Docker:**

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --production
COPY . .
EXPOSE 5500
CMD ["npm", "start"]
```

**En Vercel/Netlify:**

- Requiere adaptar a servidor serverless (futuro)

## 📚 Recursos

- [Express.js Documentation](https://expressjs.com/)
- [Node.js Documentation](https://nodejs.org/)
- [D&D 5e SRD](https://www.dndbeyond.com/)

## 📄 Licencia

ISC

## 👤 Autor

Tu nombre aquí

---

**Estado del Proyecto:** En desarrollo activo ✨

Últimas actualizaciones:
- ✅ Estructura base de servidor Express
- ✅ APIs REST para todos los recursos
- ✅ Frontend con búsqueda y filtrado
- ✅ Sistema de gestión de datos JSON

Próximos pasos:
- 🔄 Módulo de Combate
- 🔄 Base de datos persistente (MongoDB/PostgreSQL)
- 🔄 Autenticación de usuarios
- 🔄 Interfaz de administración
