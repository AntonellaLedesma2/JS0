const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.post('/api/reverse', (req, res) => {
    const { caso } = req.body;
    let original;
    let invertido;

    if (caso === 1) {
        original = ["A", "B", "C", "D", "E"];
        invertido = [...original].reverse();
    } else if (caso === 2) {
        original = [10, 20, 30, 40, 50];
        invertido = [...original].reverse();
    } else if (caso === 3) {
        original = "neuquen"; // Prueba cambiando por "javascript" u otra palabra
        // split('') lo pica en array, reverse() lo voltea, join('') lo arma de nuevo en string
        invertido = original.split('').reverse().join('');
    }

    return res.json({ success: true, original, invertido });
});

app.listen(PORT, () => console.log(`Servidor 14 corriendo en puerto ${PORT}`));