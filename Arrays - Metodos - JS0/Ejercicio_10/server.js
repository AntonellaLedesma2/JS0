const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Endpoint POST que aplica map() sobre un array según el caso y devuelve el original y el transformado
app.post('/api/map', (req, res) => {
    const { caso } = req.body;
    let original = [];
    let transformado = [];

    if (caso === 1) {
        // Multiplica cada número por 3
        original = [2, 5, 10, 15];
        transformado = original.map(n => n * 3);
    } else if (caso === 2) {
        // Convierte cada nombre a mayúsculas
        original = ["pedro", "lucía", "marta"];
        transformado = original.map(nombre => nombre.toUpperCase());
    } else if (caso === 3) {
        // Aplica el 21% de IVA a cada precio y lo formatea con dos decimales
        original = [100, 250, 500];
        transformado = original.map(precio => `$${(precio * 1.21).toFixed(2)}`);
    }

    return res.json({ success: true, original, transformado });
});

// Inicia el servidor en el puerto indicado
app.listen(PORT, () => console.log(`Servidor 10 en puerto ${PORT}`));