const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.post('/api/sort', (req, res) => {
    const { caso } = req.body;
    let original = [];
    let ordenado = [];

    if (caso === 1) {
        original = [40, 1, 5, 200, 15, 8];
        // [...original] sirve para hacer una copia y no romper el reporte original
        ordenado = [...original].sort((a, b) => a - b);
    } else if (caso === 2) {
        original = ["manzana", "peras", "banana", "uvas", "kiwi"];
        ordenado = [...original].sort();
    } else if (caso === 3) {
        original = [
            { nombre: "Juan", edad: 34 },
            { nombre: "Esteban", edad: 18 },
            { nombre: "Ana", edad: 25 }
        ];
        ordenado = [...original].sort((a, b) => a.edad - b.edad);
    }

    return res.json({ success: true, original, ordenado });
});

app.listen(PORT, () => console.log(`Servidor 13 corriendo en puerto ${PORT}`));