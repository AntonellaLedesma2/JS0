document.addEventListener("DOMContentLoaded", () => {
  // BOTONES DE INTERFAZ
  const btnTema = document.getElementById("btnTema");
  const contenedor = document.getElementById("resultado");

  const btnVerOrigNumeros = document.getElementById("btnVerOrigNumeros");
  const btnCortarNumeros = document.getElementById("btnCortarNumeros");

  const btnVerOrigPelis = document.getElementById("btnVerOrigPelis");
  const btnCortarPelis = document.getElementById("btnCortarPelis");

  const btnVerOrigUltimos = document.getElementById("btnVerOrigUltimos");
  const btnCortarUltimos = document.getElementById("btnCortarUltimos");

  // ARRAYS ORIGINALES
  const numerosOriginales = [12, 45, 78, 92, 5, 31, 64];
  const peliculasOriginales = ["Batman", "Inception", "Titanic", "Avatar", "Gladiador", "Matrix"];
  const productosOriginales = ["Teclado", "Mouse", "Monitor", "Auriculares", "Gabinete", "Webcam"];

  // --- CAMBIO DE TEMA ---
  btnTema.addEventListener("click", () => {
    const body = document.body;
    if (body.getAttribute("data-bs-theme") === "dark") {
      body.setAttribute("data-bs-theme", "light"); btnTema.innerHTML = "🌙 Modo Noche";
    } else {
      body.setAttribute("data-bs-theme", "dark"); btnTema.innerHTML = "☀️ Modo Día";
    }
  });

  // ==========================================
  // --- ACCIONES Y RECORTES CON SLICE ---
  // ==========================================
  btnVerOrigNumeros.addEventListener("click", () => {
    imprimirDatos("🔢 Array de Números (Original Completo)", numerosOriginales, "text-secondary", false);
  });

  btnCortarNumeros.addEventListener("click", () => {
    const copiaPrimeros3 = numerosOriginales.slice(0, 3);
    // Le pasamos el nombre que queremos que tenga el archivo .json en VS Code, y activamos el guardado (true)
    imprimirDatos("✨ slice(0, 3) -> Copia de los primeros 3 números extraídos:", copiaPrimeros3, "text-warning", true, "copia_numeros");
  });

  btnVerOrigPelis.addEventListener("click", () => {
    imprimirDatos("🎬 Array de Películas (Original Completo)", peliculasOriginales, "text-secondary", false);
  });

  btnCortarPelis.addEventListener("click", () => {
    const copiaRangoPelis = peliculasOriginales.slice(2, 5);
    imprimirDatos("✨ slice(2, 5) -> Copia desde índice 2 hasta el 4:", copiaRangoPelis, "text-primary", true, "copia_peliculas");
  });

  btnVerOrigUltimos.addEventListener("click", () => {
    imprimirDatos("📦 Array de Productos (Original Completo)", productosOriginales, "text-secondary", false);
  });

  btnCortarUltimos.addEventListener("click", () => {
    const copiaUltimos3 = productosOriginales.slice(-3);
    imprimirDatos("✨ slice(-3) -> Copia automática de los últimos 3 elementos:", copiaUltimos3, "text-info", true, "copia_ultimos_productos");
  });


  // RENDERIZADO Y FUNCIÓN ENCARGADA DE ENVIAR AL BACKEND
  function imprimirDatos(titulo, arrayElementos, colorClase, guardarEnVSCode = false, nombreArchivo = "") {
    const elementosHtml = arrayElementos.map((item, idx) => `
      <li class="mb-1 text-white"><span class="${colorClase} fw-bold">[Índice ${idx}] ➔</span> ${item}</li>
    `).join("");

    contenedor.innerHTML = `
      <div class="${colorClase} fw-bold mb-2">${titulo}</div>
      <ul class="list-unstyled ps-2 mt-2">
        ${arrayElementos.length > 0 ? elementosHtml : '<li class="text-muted">// Array vacío</li>'}
      </ul>
      <span id="statusGuardado" class="text-secondary d-block mt-3 small fs-6">[Total elementos: ${arrayElementos.length}]</span>
    `;

    // Lógica para enviar el archivo al servidor usando fetch()
    if (guardarEnVSCode) {
      const statusElement = document.getElementById("statusGuardado");
      statusElement.innerHTML += " <span class='text-muted'>(💾 Guardando en VS Code...)</span>";

      fetch('/guardar-copia', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombreArchivo: nombreArchivo, datos: arrayElementos })
      })
      .then(response => response.json())
      .then(data => {
        if(data.status === "ok") {
          statusElement.innerHTML = `[Total elementos: ${arrayElementos.length}] <strong class='text-success'>🟢 ${data.mensaje}</strong>`;
        }
      })
      .catch(err => {
        console.error(err);
        statusElement.innerHTML = `[Total elementos: ${arrayElementos.length}] <strong class='text-danger'>🔴 Error al guardar en disco.</strong>`;
      });
    }
  }
});