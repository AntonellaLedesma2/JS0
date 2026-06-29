import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const app = express();

// Reconstruye __dirname, que no existe de forma nativa en módulos ES
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Sirve los archivos estáticos del proyecto desde la carpeta actual
app.use(express.static(__dirname));

// Inicia el servidor en el puerto 3002
app.listen(3002, () => {
  console.log("Servidor Ejercicio 2 corriendo en http://localhost:3002");
});