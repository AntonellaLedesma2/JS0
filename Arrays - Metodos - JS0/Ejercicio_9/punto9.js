// Envía el número de caso al servidor y muestra en la terminal los logs generados por forEach()
async function ejecutarIteracion(casoNo) {
    const terminal = document.getElementById('contenido-terminal');
    try {
        // Solicita al servidor que itere el array del caso indicado
        const response = await fetch('http://localhost:3000/api/foreach', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ caso: casoNo })
        });
        const data = await response.json();

        if (data.success) {
            let htmlOutput = `<div class="console-line">✨ forEach() -> Procesando elementos uno por uno:</div>`;
            // Muestra cada línea del log devuelta por el servidor
            data.logs.forEach(linea => {
                htmlOutput += `<div class="console-item">⚡ <span>${linea}</span></div>`;
            });
            terminal.innerHTML = htmlOutput;
        }
    } catch (error) {
        // Error de conexión: el servidor no está corriendo
        terminal.innerHTML = `<span style="color: #e74c3c;">🔴 Error al conectar con el servidor 9.</span>`;
    }
}

// Limpia el contenido mostrado en la terminal visual
function limpiarPantalla() {
    document.getElementById('contenido-terminal').innerHTML = `<span style="color: #8a8a8a;">// Consola limpia...</span>`;
}