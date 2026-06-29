const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Endpoint POST que aplica filter() sobre un array según el caso y devuelve el original y el filtrado
app.post('/api/filter', (req, res) => {
    const { caso } = req.body;
    let original = [];
    let filtrado = [];

    if (caso === 1) {
        // Filtra solo los números mayores a 10
        original = [4, 11, 8, 25, 3, 10, 14];
        filtrado = original.filter(num => num > 10);
    } else if (caso === 2) {
        // Filtra solo las palabras con más de 5 caracteres
        original = ["sol", "computadora", "casa", "javascript", "html", "perro"];
        filtrado = original.filter(palabra => palabra.length > 5);
    } else if (caso === 3) {
        // Filtra solo los usuarios con estado activo en true
        original = [
            { nombre: "Andrés", activo: true },
            { nombre: "Lucía", activo: false },
            { nombre: "Roberto", activo: true },
            { nombre: "Elena", activo: false }
        ];
        filtrado = original.filter(usuario => usuario.activo);
    }

    return res.json({ success: true, original, filtrado });
});

// Inicia el servidor en el puerto indicado
app.listen(PORT, () => console.log(`Servidor 11 corriendo en puerto ${PORT}`));