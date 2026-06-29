const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Endpoint POST que aplica forEach() sobre distintos arrays según el caso y devuelve los logs generados
app.post('/api/foreach', (req, res) => {
    const { caso } = req.body;
    let logs = []; // Acumula los mensajes de cada iteración

    if (caso === 1) {
        // Saluda a cada nombre del array
        const nombres = ["Lucas", "María", "Diego", "Ana"];
        nombres.forEach(nombre => {
            logs.push(`¡Hola ${nombre}! Que tengas un excelente día.`);
        });
    } else if (caso === 2) {
        // Calcula y registra el doble de cada número
        const numeros = [5, 12, 20, 50];
        numeros.forEach(num => {
            logs.push(`El doble de ${num} es: ${num * 2}`);
        });
    } else if (caso === 3) {
        // Muestra el nombre y la edad de cada objeto persona
        const personas = [
            { nombre: "Carlos", edad: 28 },
            { nombre: "Sofia", edad: 22 },
            { nombre: "Matías", edad: 35 }
        ];
        personas.forEach(p => {
            logs.push(`Persona encontrada ➔ Nombre: ${p.nombre}, Edad: ${p.edad} años.`);
        });
    }

    return res.json({ success: true, logs });
});

// Inicia el servidor en el puerto indicado
app.listen(PORT, () => console.log(`Servidor 9 en puerto ${PORT}`));