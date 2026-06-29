import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const app = express();

// En módulos ES, __dirname no existe por defecto; estas dos líneas lo recrean
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Sirve todos los archivos estáticos (HTML, CSS, JS) desde la carpeta del proyecto
app.use(express.static(__dirname));

// Levanta el servidor en el puerto 3000
app.listen(3000, () => {
  console.log("Servidor premium activo en: http://localhost:3000");
});