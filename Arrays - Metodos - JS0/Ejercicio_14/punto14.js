async function ejecutarInversion(casoNo) {
    const terminal = document.getElementById('contenido-terminal');
    try {
        const response = await fetch('http://localhost:3000/api/reverse', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ caso: casoNo })
        });
        const data = await response.json();

        if (data.success) {
            let htmlOutput = `<div class="console-line">📋 Entrada Original:</div>`;
            htmlOutput += `<div class="console-item">${typeof data.original === 'string' ? data.original : JSON.stringify(data.original)}</div>`;
            
            htmlOutput += `<div class="console-line" style="color:#9b59b6;">🔄 reverse() -> Salida Espejada:</div>`;
            htmlOutput += `<div class="console-result"> Result ➔ ${typeof data.invertido === 'string' ? data.invertido : JSON.stringify(data.invertido)}</div>`;
            
            terminal.innerHTML = htmlOutput;
        }
    } catch (error) {
        terminal.innerHTML = `<span style="color: #e74c3c;">🔴 Error al conectar con el servidor 14.</span>`;
    }
}

function limpiarPantalla() {
    document.getElementById('contenido-terminal').innerHTML = `<span style="color: #8a8a8a;">// Consola limpia...</span>`;
}