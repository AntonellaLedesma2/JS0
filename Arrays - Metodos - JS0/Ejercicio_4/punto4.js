document.addEventListener("DOMContentLoaded", () => {
  // Referencias a inputs y botones de cada sección
  const inputNumero = document.getElementById("inputNumero");
  const btnAgregarNumero = document.getElementById("btnAgregarNumero");
  const inputMensaje = document.getElementById("inputMensaje");
  const btnAgregarMensaje = document.getElementById("btnAgregarMensaje");
  const inputCliente = document.getElementById("inputCliente");
  const btnAgregarCliente = document.getElementById("btnAgregarCliente");
  const btnEnteros = document.getElementById("btnEnteros");
  const btnMensajes = document.getElementById("btnMensajes");
  const btnCola = document.getElementById("btnCola");
  const btnTema = document.getElementById("btnTema");
  const contenedor = document.getElementById("resultado");

  // Arrays con valores iniciales para que cada sección no empiece vacía
  const numeros = [10, 25, 84];
  const historialChat = ["Hola a todos 👋", "Buenas! ¿todo bien?"];
  const colaClientes = ["Mariano", "Florencia"];

  // Alterna entre modo claro y oscuro con el atributo data-bs-theme de Bootstrap
  btnTema.addEventListener("click", () => {
    const body = document.body;
    if (body.getAttribute("data-bs-theme") === "dark") {
      body.setAttribute("data-bs-theme", "light");
      btnTema.innerHTML = "🌙 Modo Noche";
    } else {
      body.setAttribute("data-bs-theme", "dark");
      btnTema.innerHTML = "☀️ Modo Día";
    }
  });

  // ── SECCIÓN 1: ENTEROS ──────────────────────────────────────────────────────

  // Agrega el número ingresado al final del array
  btnAgregarNumero.addEventListener("click", () => {
    const valor = inputNumero.value.trim();
    if (valor === "") {
      imprimirError("⚠️ Error: Ingresá un número válido.");
      return;
    }
    numeros.push(parseInt(valor));
    inputNumero.value = "";
    imprimirListaNumeros("✅ Número agregado correctamente.");
  });

  // Extrae el primer número con shift() y muestra cuál fue removido
  btnEnteros.addEventListener("click", () => {
    if (numeros.length === 0) {
      imprimirError("⚠️ Array de enteros vacío: No quedan números para extraer con shift().");
      return;
    }
    const numeroQuitado = numeros.shift();
    imprimirListaNumeros(`🔢 shift() -> Se removió el primer número: [ ${numeroQuitado} ]`);
  });

  function imprimirListaNumeros(mensajeSuperior) {
    contenedor.innerHTML = `
      <div class="text-success fw-bold mb-2">${mensajeSuperior}</div>
      <div class="text-white small">Estado actual del array de enteros:</div>
      <div class="text-info mt-2 fs-4">[ ${numeros.length > 0 ? numeros.join(" - ") : "Vacío"} ]</div>
      <span class="text-secondary d-block mt-3 small fs-6">[Total de elementos actuales: ${numeros.length}]</span>
    `;
  }

  // ── SECCIÓN 2: HISTORIAL DE CHAT ────────────────────────────────────────────

  // Envía el mensaje al final del historial (simula un chat cronológico)
  btnAgregarMensaje.addEventListener("click", () => {
    const texto = inputMensaje.value.trim();
    if (texto === "") {
      imprimirError("⚠️ Error: El mensaje no puede estar vacío.");
      return;
    }
    historialChat.push(texto);
    inputMensaje.value = "";
    imprimirListaChat("📩 Nuevo mensaje enviado a la sala.");
  });

  // Elimina el mensaje más antiguo (el primero) con shift()
  btnMensajes.addEventListener("click", () => {
    if (historialChat.length === 0) {
      imprimirError("⚠️ No quedan mensajes en el chat para borrar.");
      return;
    }
    const mensajeBorrado = historialChat.shift();
    imprimirListaChat(`🗑️ shift() -> Se eliminó el mensaje más antiguo: "${mensajeBorrado}"`);
  });

  function imprimirListaChat(mensajeSuperior) {
    const listaHtml = historialChat.map(m => `<li class="text-white"><span class="text-warning">💬</span> ${m}</li>`).join("");
    contenedor.innerHTML = `
      <div class="text-warning fw-bold mb-2">${mensajeSuperior}</div>
      <div class="text-white small mt-2">Mensajes visibles en pantalla:</div>
      <ul class="list-unstyled ps-2 mt-2">
        ${historialChat.length > 0 ? listaHtml : '<li class="text-muted small">// Historial vacío</li>'}
      </ul>
      <span class="text-secondary d-block mt-3 small fs-6">[Total de mensajes: ${historialChat.length}]</span>
    `;
  }

  // ── SECCIÓN 3: COLA DE ATENCIÓN ─────────────────────────────────────────────

  // Agrega un cliente al final de la fila (el último en llegar espera al final)
  btnAgregarCliente.addEventListener("click", () => {
    const nombre = inputCliente.value.trim();
    if (nombre === "") {
      imprimirError("⚠️ Error: Ingresá el nombre del cliente.");
      return;
    }
    colaClientes.push(nombre);
    inputCliente.value = "";
    imprimirColaClientes("🧍 Un nuevo cliente se sumó a la fila.");
  });

  // Llama al primer cliente de la fila con shift() (lógica FIFO: primero en entrar, primero en salir)
  btnCola.addEventListener("click", () => {
    if (colaClientes.length === 0) {
      imprimirError("⚠️ Fila vacía: No hay clientes esperando turno.");
      return;
    }
    const clienteAtendido = colaClientes.shift();
    imprimirColaClientes(`🛎️ shift() -> Cliente llamado a ventanilla: [ ${clienteAtendido} ]`);
  });

  function imprimirColaClientes(mensajeSuperior) {
    const listaHtml = colaClientes.map(c => `<li>${c}</li>`).join("");
    contenedor.innerHTML = `
      <div class="text-info fw-bold mb-2">${mensajeSuperior}</div>
      <div class="text-white small mt-2">Próximos en la fila (esperando turno):</div>
      <ol class="mt-2 text-white">
        ${colaClientes.length > 0 ? listaHtml : '<span class="text-muted small">// Nadie esperando en este momento</span>'}
      </ol>
      <span class="text-secondary d-block mt-3 small fs-6">[Clientes en fila: ${colaClientes.length}]</span>
    `;
  }

  // Muestra un mensaje de error en rojo sin usar alert()
  function imprimirError(mensaje) {
    contenedor.innerHTML = `
      <div class="text-danger fw-bold">${mensaje}</div>
      <span class="text-secondary d-block mt-2 small fs-6">// Acción inválida o cancelada.</span>
    `;
  }
});