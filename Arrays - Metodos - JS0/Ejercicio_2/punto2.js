document.addEventListener("DOMContentLoaded", () => {
  // Referencias a los botones y al contenedor de resultados del HTML
  const btnAnimales = document.getElementById("btnAnimales");
  const btnCompras = document.getElementById("btnCompras");
  const btnVaciar = document.getElementById("btnVaciar");
  const btnTema = document.getElementById("btnTema");
  const contenedor = document.getElementById("resultado");

  // Arrays con datos iniciales para cada ejercicio
  const animales = ["León", "Tigre", "Oso", "Panda", "Zorro"];
  const compras = ["Leche", "Pan", "Yerba", "Galletitas", "Café"];
  const elementosParaVaciar = ["Elemento A", "Elemento B", "Elemento C", "Elemento D"];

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

  // Elimina el último animal del array con pop() y muestra el array restante
  btnAnimales.addEventListener("click", () => {
    if (animales.length === 0) {
      imprimirError("⚠️ Array Animales vacío: No quedan más animales para eliminar.");
      return;
    }
    animales.pop();
    imprimirPantalla("🐾 Array animales después de pop():", animales);
  });

  // Quita el último producto con pop(), guarda cuál fue y lo muestra junto al array restante
  btnCompras.addEventListener("click", () => {
    if (compras.length === 0) {
      imprimirError("⚠️ Lista de compras vacía: No hay productos para quitar.");
      return;
    }
    const eliminado = compras.pop();
    contenedor.innerHTML = `
      <div class="text-warning fw-bold mb-2">🛒 Producto eliminado: [${eliminado}]</div>
      <div class="text-white small">Lista de compras restante:</div>
      <ul class="list-unstyled ps-2 mt-2">
        ${compras.map(el => `<li class="text-white"><span class="text-warning">➔</span> ${el}</li>`).join("")}
      </ul>
      <span class="text-secondary d-block mt-3 small fs-6">[Total de elementos actuales: ${compras.length}]</span>
    `;
  });

  // Vacía el array usando un while: hace pop() en cada iteración hasta que no queda nada
  btnVaciar.addEventListener("click", () => {
    if (elementosParaVaciar.length === 0) {
      imprimirError("⚠️ El array ya está completamente vacío.");
      return;
    }
    // Copia del estado inicial para mostrarlo en el resultado como referencia
    const copiaInicial = [...elementosParaVaciar];
    while (elementosParaVaciar.length > 0) {
      elementosParaVaciar.pop();
    }
    contenedor.innerHTML = `
      <div class="text-info fw-bold mb-1">🔄 Vaciado con Bucle While completado:</div>
      <div class="text-secondary small mb-2">// Se ejecutó un pop() por cada vuelta del ciclo.</div>
      <div class="text-muted text-decoration-line-through small">Antes: [${copiaInicial.join(", ")}]</div>
      <div class="text-success fw-bold mt-2">Ahora: [${elementosParaVaciar.join("")}] (Vacío)</div>
      <span class="text-secondary d-block mt-3 small fs-6">[Total de elementos actuales: ${elementosParaVaciar.length}]</span>
    `;
  });

  // Renderiza una lista con título y elementos en el contenedor de resultados
  function imprimirPantalla(titulo, datos) {
    const listaHtml = datos.map(elemento => `
      <li class="mb-1 text-white">
        <span class="text-danger">➔</span> ${elemento}
      </li>
    `).join("");
    contenedor.innerHTML = `
      <div class="text-warning fw-bold mb-2">${titulo}</div>
      <ul class="list-unstyled ps-2">${listaHtml}</ul>
      <span class="text-secondary d-block mt-3 small fs-6">[Total de elementos actuales: ${datos.length}]</span>
    `;
  }

  // Muestra un mensaje de error en rojo sin usar alert()
  function imprimirError(mensaje) {
    contenedor.innerHTML = `
      <div class="text-danger fw-bold">${mensaje}</div>
      <span class="text-secondary d-block mt-2 small fs-6">// Operación cancelada.</span>
    `;
  }
});