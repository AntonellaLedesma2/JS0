// Envía el número de caso al servidor y muestra en la terminal si el elemento existe en el array (includes)
async function ejecutarVerificacion(casoNo) {
    const terminal = document.getElementById('contenido-terminal');
    terminal.innerHTML = `<span style="color: #e67e22;">✨ Evaluando con el servidor el Caso ${casoNo}...</span>`;

    try {
        // Solicita al servidor que evalúe el caso con includes()
        const response = await fetch('http://localhost:3000/api/includes', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ caso: casoNo })
        });

        const data = await response.json();

        if (data.success) {
            let htmlOutput = `<div class="console-line">✨ includes() -> Analizando los elementos:</div>`;
            
            // Lista cada elemento del array con su índice
            data.array.forEach((elemento, index) => {
                htmlOutput += `<div class="console-item"><span>[Elemento ${index}]</span> ➜ ${elemento}</div>`;
            });

            // Muestra el resultado booleano y el mensaje descriptivo
            htmlOutput += `<div class="console-result">🔹 Resultado booleano: ${data.existe ? '🎯 TRUE' : '❌ FALSE'}</div>`;
            htmlOutput += `<div style="color: #aaaaaa; font-size: 0.85rem; margin-top: 5px; margin-left: 15px;">↳ Mensaje: ${data.mensaje}</div>`;
            
            terminal.innerHTML = htmlOutput;
        } else {
            terminal.innerHTML = `<span style="color: #e74c3c;">🔴 Error: ${data.error}</span>`;
        }

    } catch (error) {
        // Error de conexión: el servidor no está corriendo
        terminal.innerHTML = `<span style="color: #e74c3c;">🔴 Error al conectar con el servidor. ¿Iniciaste el server.js en la carpeta 8?</span>`;
    }
}

// Limpia el contenido mostrado en la terminal visual
function limpiarPantalla() {
    document.getElementById('contenido-terminal').innerHTML = `<span style="color: #8a8a8a;">// Contenido limpiado. Haz clic en "Verificar" para procesar datos.</span>`;
}