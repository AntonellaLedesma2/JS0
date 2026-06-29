document.addEventListener("DOMContentLoaded", () => {
  // Referencias a botones, inputs y el contenedor de resultados del HTML
  const btnColores = document.getElementById("btnColores");
  const btnTareas = document.getElementById("btnTareas");
  const btnUsuarios = document.getElementById("btnUsuarios");
  const inputTarea = document.getElementById("inputTarea");
  const inputUsuario = document.getElementById("inputUsuario");
  const btnTema = document.getElementById("btnTema");
  const contenedor = document.getElementById("resultado");

  // colores empieza vacío; tareas y usuarios tienen valores iniciales
  const colores = [];
  const tareas = ["Lavar los platos", "Ir al gimnasio", "Sacar la basura"];
  const usuarios = ["@sofia99", "@juan_g", "@lucas_dev"];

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

  // Inserta tres colores al inicio del array vacío usando unshift(), manteniendo el orden dado
  btnColores.addEventListener("click", () => {
    colores.unshift("Azul", "Verde", "Rojo");
    imprimirPantalla("🎨 unshift() -> Colores insertados al principio del array vacío:", colores, "text-primary");
  });

  // Toma la tarea del input y la agrega al inicio de la lista con unshift()
  btnTareas.addEventListener("click", () => {
    const textoTarea = inputTarea.value.trim();
    if (textoTarea === "") {
      imprimirError("⚠️ Error: Por favor, escribe una descripción para la tarea urgente.");
      return;
    }
    tareas.unshift(textoTarea);
    inputTarea.value = "";
    imprimirPantalla("📌 unshift() -> Tarea urgente posicionada arriba de todo:", tareas, "text-warning");
  });

  // Toma el usuario del input y lo coloca al tope de la lista con unshift()
  btnUsuarios.addEventListener("click", () => {
    const textoUsuario = inputUsuario.value.trim();
    if (textoUsuario === "") {
      imprimirError("⚠️ Error: El nombre de usuario no puede estar en blanco.");
      return;
    }
    usuarios.unshift(textoUsuario);
    inputUsuario.value = "";
    imprimirPantalla("🟢 unshift() -> Nuevo usuario conectado al tope de la lista:", usuarios, "text-info");
  });

  // Renderiza cada elemento con su índice en el contenedor; colorClase define el color del índice
  function imprimirPantalla(titulo, datos, colorClase) {
    const listaHtml = datos.map((elemento, index) => `
      <li class="mb-1 text-white">
        <span class="${colorClase} fw-bold">[Índice ${index}] ➔</span> ${elemento}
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
      <span class="text-secondary d-block mt-2 small fs-6">// Operación cancelada. Escribe un valor correcto.</span>
    `;
  }
});