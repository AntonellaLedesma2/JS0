const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Datos de ejemplo para los tres casos del ejercicio
let baseDatos = {
    usuarios: ["user1", "moderator", "admin", "guest"],
    colores: ["rojo", "azul", "amarillo", "negro"],
    numeros: [10, 25, 50, 75]
};

// Endpoint POST que usa includes() para verificar si un elemento existe en el array del caso indicado
app.post('/api/includes', (req, res) => {
    const { caso } = req.body;

    switch (caso) {
        case 1:
            // Verifica si "admin" está en la lista de usuarios
            const tieneAdmin = baseDatos.usuarios.includes("admin");
            return res.json({
                success: true,
                array: baseDatos.usuarios,
                existe: tieneAdmin,
                mensaje: tieneAdmin 
                    ? 'El usuario cuenta con privilegios de "admin".' 
                    : 'La palabra "admin" no figura en este array.'
            });

        case 2:
            // Verifica si "verde" está en la paleta de colores
            const tieneVerde = baseDatos.colores.includes("verde");
            return res.json({
                success: true,
                array: baseDatos.colores,
                existe: tieneVerde,
                mensaje: tieneVerde 
                    ? 'El color "verde" se encuentra en la paleta.' 
                    : 'El color "verde" NO existe en la paleta actual.'
            });

        case 3:
            // Si el número no existe en el array, lo agrega; si ya existe, no lo duplica
            const numeroAEvaluar = 99;
            const yaExiste = baseDatos.numeros.includes(numeroAEvaluar);
            let msg = "";

            if (!yaExiste) {
                baseDatos.numeros.push(numeroAEvaluar);
                msg = `El número ${numeroAEvaluar} no estaba presente. ¡Ha sido sumado con éxito!`;
            } else {
                msg = `El número ${numeroAEvaluar} ya se encuentra en el array, no se duplicará.`;
            }

            // Devuelve el array actualizado para reflejar el cambio
            return res.json({
                success: true,
                array: baseDatos.numeros,
                existe: yaExiste,
                mensaje: msg
            });

        default:
            return res.status(400).json({ success: false, error: "Caso inválido" });
    }
});

// Inicia el servidor en el puerto indicado
app.listen(PORT, () => {
    console.log(`Servidor del Ejercicio 8 corriendo en http://localhost:${PORT}`);
});