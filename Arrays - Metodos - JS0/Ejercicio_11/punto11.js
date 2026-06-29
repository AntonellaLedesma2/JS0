async function ejecutarFiltro(casoNo) {
    const terminal = document.getElementById('contenido-terminal');
    try {
        const response = await fetch('http://localhost:3000/api/filter', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ caso: casoNo })
        });
        const data = await response.json();

        if (data.success) {
            let htmlOutput = `<div class="console-line">📋 Array Original Completo:</div>`;
            htmlOutput += `<div class="console-item">${JSON.stringify(data.original)}</div>`;
            
            htmlOutput += `<div class="console-line" style="color:#3498db;">🎯 Elementos que pasaron el filtro:</div>`;
            htmlOutput += `<div class="console-result"> ➜ ${JSON.stringify(data.filtrado)}</div>`;
            
            terminal.innerHTML = htmlOutput;
        }
    } catch (error) {
        terminal.innerHTML = `<span style="color: #e74c3c;">🔴 Error al conectar con el servidor 11.</span>`;
    }
}

function limpiarPantalla() {
    document.getElementById('contenido-terminal').innerHTML = `<span style="color: #8a8a8a;">// Consola limpia...</span>`;
}a// Envía el número de caso al servidor y muestra en la terminal el array original y los elementos que pasaron el filtro
async function ejecutarFiltro(casoNo) {
    const terminal = document.getElementById('contenido-terminal');
    try {
        // Solicita al servidor que aplique filter() sobre el array del caso indicado
        const response = await fetch('http://localhost:3000/api/filter', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ caso: casoNo })
        });
        const data = await response.json();

        if (data.success) {
            // Muestra el array original y los elementos que cumplieron la condición
            let htmlOutput = `<div class="console-line">📋 Array Original Completo:</div>`;
            htmlOutput += `<div class="console-item">${JSON.stringify(data.original)}</div>`;
            
            htmlOutput += `<div class="console-line" style="color:#3498db;">🎯 Elementos que pasaron el filtro:</div>`;
            htmlOutput += `<div class="console-result"> ➜ ${JSON.stringify(data.filtrado)}</div>`;
            
            terminal.innerHTML = htmlOutput;
        }
    } catch (error) {
        // Error de conexión: el servidor no está corriendo
        terminal.innerHTML = `<span style="color: #e74c3c;">🔴 Error al conectar con el servidor 11.</span>`;
    }
}

// Limpia el contenido mostrado en la terminal visual
function limpiarPantalla() {
    document.getElementById('contenido-terminal').innerHTML = `<span style="color: #8a8a8a;">// Consola limpia...</span>`;
}