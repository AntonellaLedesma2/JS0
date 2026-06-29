import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs'; // Librería nativa de Node para manejar archivos y carpetas

const app = express();
const PORT = 3006; 

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ¡IMPORTANTE! Habilitar Express para que pueda entender datos en formato JSON que le mande el navegador
app.use(express.json());
app.use(express.static(__dirname));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// NUEVA RUTA: Recibe la copia del array y la guarda en la carpeta /copias
app.post('/guardar-copia', (req, res) => {
    const { nombreArchivo, datos } = req.body;

    // Ruta de la carpeta donde se va a guardar en Visual Studio Code
    const carpetaCopias = path.join(__dirname, 'copias');

    // Si la carpeta 'copias' no existe en VS Code, Node la crea automáticamente
    if (!fs.existsSync(carpetaCopias)) {
        fs.mkdirSync(carpetaCopias);
    }

    // Ruta final del archivo (Ej: Ejercicio_6/copias/numeros.json)
    const rutaArchivo = path.join(carpetaCopias, `${nombreArchivo}.json`);

    // Guardar los datos en un formato legible JSON de forma asíncrona
    fs.writeFile(rutaArchivo, JSON.stringify(datos, null, 2), (err) => {
        if (err) {
            console.error("❌ Error al escribir el archivo:", err);
            return res.status(500).json({ status: "error", mensaje: "No se pudo guardar la copia." });
        }
        console.log(`💾 Copia guardada con éxito en VS Code: /copias/${nombreArchivo}.json`);
        res.json({ status: "ok", mensaje: `¡Archivo ${nombreArchivo}.json guardado en VS Code!` });
    });
});

app.listen(PORT, () => {
    console.log(`🚀 Servidor del Ejercicio 6 corriendo en: http://localhost:${PORT}`);
});