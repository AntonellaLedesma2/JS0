document.addEventListener("DOMContentLoaded", () => {
  // Referencias a botones, inputs y el contenedor de resultados
  const btnEliminarLetras = document.getElementById("btnEliminarLetras");
  const btnInsertarNombre = document.getElementById("btnInsertarNombre");
  const btnReemplazarFrutas = document.getElementById("btnReemplazarFrutas");
  const btnTema = document.getElementById("btnTema");
  const contenedor = document.getElementById("resultado");
  const inputNombre = document.getElementById("inputNombre");
  const inputIndexReemplazo = document.getElementById("inputIndexReemplazo");
  const inputReemplazo1 = document.getElementById("inputReemplazo1");
  const inputReemplazo2 = document.getElementById("inputReemplazo2");

  // Arrays de prueba; se usan let porque splice los modifica en cada operación
  let letras = ["A", "B", "C", "D", "E"];
  let nombres = ["Marcos", "Lucas", "Sofia"];
  let frutas = ["Manzana", "Banana", "Naranja", "Pera", "Uva"];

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

  // Elimina 2 elementos a partir del índice 1 usando splice(1, 2)
  btnEliminarLetras.addEventListener("click", () => {
    if (letras.length < 2) {
      imprimirError("⚠️ No hay suficientes elementos en el array de letras para realizar la operación.");
      return;
    }
    const copiaOriginal = [...letras];
    const eliminados = letras.splice(1, 2); // Desde índice 1, quita 2 elementos
    contenedor.innerHTML = `
      <div class="text-danger fw-bold mb-2">✂️ splice(1, 2) ejecutado en Letras:</div>
      <div class="text-muted small">Antes: [ ${copiaOriginal.join(", ")} ]</div>
      <div class="text-warning my-2">❌ Elementos removidos: [ ${eliminados.join(", ")} ]</div>
      <div class="text-white fs-4">Ahora: [ ${letras.join(", ")} ]</div>
      <span class="text-secondary d-block mt-3 small fs-6">[Total de elementos: ${letras.length}]</span>
    `;
  });

  // Inserta un nombre en el índice 1 sin eliminar nada: splice(1, 0, nombre)
  btnInsertarNombre.addEventListener("click", () => {
    const nuevoNombre = inputNombre.value.trim();
    if (nuevoNombre === "") {
      imprimirError("⚠️ Error: Ingresa un nombre para poder insertarlo.");
      return;
    }
    const copiaOriginal = [...nombres];
    nombres.splice(1, 0, nuevoNombre); // El 0 indica que no se elimina ningún elemento
    inputNombre.value = "";
    contenedor.innerHTML = `
      <div class="text-success fw-bold mb-2">📥 splice(1, 0, "${nuevoNombre}") ejecutado:</div>
      <div class="text-muted small">Antes: [ ${copiaOriginal.join(", ")} ]</div>
      <div class="text-white small mt-2">Nombres ordenados por índice actual:</div>
      <ul class="text-info mt-1 list-unstyled ps-2">
        ${nombres.map((n, idx) => `<li><span class="${idx === 1 ? 'text-success fw-bold' : 'text-secondary'}">[Índice ${idx}] ➔</span> ${n}</li>`).join("")}
      </ul>
      <span class="text-secondary d-block mt-3 small fs-6">[Total de elementos: ${nombres.length}]</span>
    `;
  });

  // Reemplaza 2 frutas desde el índice ingresado por las dos frutas nuevas del input
  btnReemplazarFrutas.addEventListener("click", () => {
    const idxStr = inputIndexReemplazo.value.trim();
    const f1 = inputReemplazo1.value.trim();
    const f2 = inputReemplazo2.value.trim();

    if (idxStr === "" || f1 === "" || f2 === "") {
      imprimirError("⚠️ Error: Completa el índice y las dos frutas nuevas para el reemplazo.");
      return;
    }

    const index = parseInt(idxStr);
    if (index < 0 || index >= frutas.length) {
      imprimirError(`⚠️ Error: El índice debe estar entre 0 y ${frutas.length - 1}.`);
      return;
    }

    const copiaOriginal = [...frutas];
    // Elimina 2 desde 'index' e inserta f1 y f2 en su lugar
    const eliminadas = frutas.splice(index, 2, f1, f2);
    inputReemplazo1.value = "";
    inputReemplazo2.value = "";

    contenedor.innerHTML = `
      <div class="text-warning fw-bold mb-2">🔄 Reemplazo con splice(${index}, 2, "${f1}", "${f2}"):</div>
      <div class="text-muted small">Antes: [ ${copiaOriginal.join(", ")} ]</div>
      <div class="text-danger my-2">💥 Frutas sacadas: [ ${eliminadas.length > 0 ? eliminadas.join(", ") : "Ninguna (Al final del array)"} ]</div>
      <div class="text-white fs-4">Ahora: [ ${frutas.join(", ")} ]</div>
      <span class="text-secondary d-block mt-3 small fs-6">[Total de elementos: ${frutas.length}]</span>
    `;
  });

  // Muestra un mensaje de error en rojo sin usar alert()
  function imprimirError(mensaje) {
    contenedor.innerHTML = `
      <div class="text-danger fw-bold">${mensaje}</div>
      <span class="text-secondary d-block mt-2 small fs-6">// Operación cancelada.</span>
    `;
  }
});