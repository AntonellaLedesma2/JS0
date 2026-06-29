// Realiza una búsqueda en el servidor según el caso indicado y muestra el resultado en la terminal visual
async function ejecutarBusqueda(casoNo) {
    const terminal = document.getElementById('contenido-terminal');
    terminal.innerHTML = `<span style="color: #e67e22;">✨ Consultando al servidor para el Caso ${casoNo}...</span>`;

    try {
        // Envía el número de caso al servidor vía POST
        const response = await fetch('http://localhost:3000/api/buscar', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ caso: casoNo })
        });

        const data = await response.json();

        if (data.success) {
            // Encabezado de la salida
            let htmlOutput = `<div class="console-line">✨ indexOf() -> Inspeccionando el array actual:</div>`;
            
            // Muestra cada elemento del array con su índice
            data.array.forEach((elemento, index) => {
                htmlOutput += `<div class="console-item"><span>[Índice ${index}]</span> ➜ ${elemento}</div>`;
            });

            // Muestra el resultado de la búsqueda
            htmlOutput += `<div class="console-result">🔹 Resultado: ${data.resultado}</div>`;
            
            terminal.innerHTML = htmlOutput;
        } else {
            terminal.innerHTML = `<span style="color: #e74c3c;">🔴 Error: ${data.error}</span>`;
        }

    } catch (error) {
        // Error de conexión: el servidor no está corriendo
        terminal.innerHTML = `<span style="color: #e74c3c;">🔴 Error al conectar con el servidor. ¿Olvidaste ejecutar server.js?</span>`;
    }
}

// Limpia el contenido mostrado en la terminal visual
function limpiarPantalla() {
    document.getElementById('contenido-terminal').innerHTML = `<span style="color: #8a8a8a;">// Contenido limpiado. Haz clic en "Ver Índice" para procesar datos.</span>`;
}