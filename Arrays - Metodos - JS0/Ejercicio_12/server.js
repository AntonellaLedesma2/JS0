const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.post('/api/reduce', (req, res) => {
    const { caso } = req.body;
    let original = [];
    let resultado = 0;

    if (caso === 1) {
        original = [5, 10, 15, 20];
        // acc = acumulador, curr = elemento actual
        resultado = original.reduce((acc, curr) => acc + curr, 0);
    } else if (caso === 2) {
        original = [1, 2, 3, 4, 5];
        // Inicializamos en 1 porque si multiplicamos por 0 da siempre 0
        resultado = original.reduce((acc, curr) => acc * curr, 1);
    } else if (caso === 3) {
        original = [
            { producto: "Remera", precio: 1500 },
            { producto: "Pantalón", precio: 3500 },
            { producto: "Zapatillas", precio: 6000 }
        ];
        resultado = original.reduce((acc, curr) => acc + curr.precio, 0);
        resultado = `$${resultado}`; // Formato estético de moneda
    }

    return res.json({ success: true, original, resultado });
});

app.listen(PORT, () => console.log(`Servidor 12 corriendo en puerto ${PORT}`));