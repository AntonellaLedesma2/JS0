const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Datos de ejemplo organizados en arrays por categoría
const datos = {
    animales: ["gato", "loro", "perro", "elefante", "perro"],
    numeros: [10, 20, 30, 40, 50, 60],
    ciudades: ["Buenos Aires", "Paris", "Madrid", "Tokyo"]
};

// Endpoint POST que recibe un número de caso y devuelve el resultado de indexOf() sobre el array correspondiente
app.post('/api/buscar', (req, res) => {
    const { caso } = req.body;

    switch (caso) {
        case 1:
            // Busca la primera aparición de "perro" en el array de animales
            const posPerro = datos.animales.indexOf("perro");
            return res.json({
                success: true,
                array: datos.animales,
                resultado: `La palabra "perro" se encuentra en el índice: ${posPerro}`
            });
        case 2:
            // Verifica si el número 50 existe en el array de números
            const posCincuenta = datos.numeros.indexOf(50);
            return res.json({
                success: true,
                array: datos.numeros,
                resultado: posCincuenta !== -1 
                    ? `El número 50 SÍ está en el array, en la posición: ${posCincuenta}`
                    : `El número 50 no está en el array.`
            });
        case 3:
            // Busca la ciudad "Madrid" en el array de ciudades
            const busqueda = "Madrid"; 
            const posCiudad = datos.ciudades.indexOf(busqueda);
            return res.json({
                success: true,
                array: datos.ciudades,
                resultado: posCiudad !== -1
                    ? `La ciudad "${busqueda}" está en el índice: ${posCiudad}`
                    : `La ciudad "${busqueda}" no se encuentra en el array.`
            });
        default:
            // Caso no reconocido
            return res.status(400).json({ success: false, error: "Caso no válido" });
    }
});

// Inicia el servidor en el puerto indicado
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});