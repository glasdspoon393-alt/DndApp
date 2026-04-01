import express from "express";
import routes from "./routes/index.js";
import { config } from "./config/config.js";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Configuración de vistas (si usas EJS)
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Middleware
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Rutas
app.use("/", routes);

// Manejo de errores 404
app.use((req, res) => {
  res.status(404).json({
    error: "No encontrado",
    path: req.path,
    method: req.method
  });
});

// Manejo de errores global
app.use((err, req, res, next) => {
  console.error("Error:", err.message);
  res.status(500).json({
    error: "Error interno del servidor",
    message: err.message
  });
});

// Iniciar servidor
app.listen(config.PORT, config.HOST, () => {
  console.log(`🎲 Servidor corriendo en http://${config.HOST}:${config.PORT}`);
  console.log(`📊 API disponible en /api`);
  console.log(`🔗 GET /api/enemigos - Listar enemigos`);
  console.log(`🔗 GET /api/items - Listar items`);
  console.log(`🔗 GET /api/efectosdeestado - Listar efectos`);
});
