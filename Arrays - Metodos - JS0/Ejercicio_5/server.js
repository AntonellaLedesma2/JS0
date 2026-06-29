import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
const PORT = 3005;

// Reconstruye __dirname, que no existe de forma nativa en módulos ES
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Sirve los archivos estáticos del proyecto desde la carpeta actual
app.use(express.static(__dirname));

// Ruta raíz que entrega el index.html directamente
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Inicia el servidor en el puerto 3005
app.listen(PORT, () => {
  console.log(`🚀 Servidor del Ejercicio 5 corriendo en: http://localhost:${PORT}`);
});