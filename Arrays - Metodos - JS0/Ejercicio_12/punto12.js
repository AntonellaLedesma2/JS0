async function ejecutarReduccion(casoNo) {
    const terminal = document.getElementById('contenido-terminal');
    try {
        const response = await fetch('http://localhost:3000/api/reduce', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ caso: casoNo })
        });
        const data = await response.json();

        if (data.success) {
            let htmlOutput = `<div class="console-line">📥 Elementos del Array analizados por el acumulador:</div>`;
            htmlOutput += `<div class="console-item">${JSON.stringify(data.original)}</div>`;
            
            htmlOutput += `<div class="console-line" style="color:#e74c3c;">⚙️ Operación Completada:</div>`;
            htmlOutput += `<div class="console-result"> 🔥 Valor Único Reducido: ${data.resultado}</div>`;
            
            terminal.innerHTML = htmlOutput;
        }
    } catch (error) {
        terminal.innerHTML = `<span style="color: #e74c3c;">🔴 Error al conectar con el servidor 12.</span>`;
    }
}

function limpiarPantalla() {
    document.getElementById('contenido-terminal').innerHTML = `<span style="color: #8a8a8a;">// Consola limpia...</span>`;
}