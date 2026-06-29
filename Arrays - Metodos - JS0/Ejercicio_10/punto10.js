// Envía el número de caso al servidor y muestra en la terminal el array original y el transformado por map()
async function ejecutarMapeo(casoNo) {
    const terminal = document.getElementById('contenido-terminal');
    try {
        // Solicita al servidor que aplique map() sobre el array del caso indicado
        const response = await fetch('http://localhost:3000/api/map', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ caso: casoNo })
        });
        const data = await response.json();

        if (data.success) {
            // Muestra el array original y el nuevo array generado por map()
            let htmlOutput = `<div class="console-line">✨ map() -> Estructura Original:</div>`;
            htmlOutput += `<div class="console-item"> [ ${data.original.join(', ')} ]</div>`;
            
            htmlOutput += `<div class="console-line" style="color:#9b59b6;">🚀 map() -> Nuevo Array Generado:</div>`;
            htmlOutput += `<div class="console-result"> ➔ [ ${data.transformado.join(', ')} ]</div>`;
            
            terminal.innerHTML = htmlOutput;
        }
    } catch (error) {
        // Error de conexión: el servidor no está corriendo
        terminal.innerHTML = `<span style="color: #e74c3c;">🔴 Error al conectar con el servidor 10.</span>`;
    }
}

// Limpia el contenido mostrado en la terminal visual
function limpiarPantalla() {
    document.getElementById('contenido-terminal').innerHTML = `<span style="color: #8a8a8a;">// Consola limpia...</span>`;
}