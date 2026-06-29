// Punto de entrada: se ejecuta cuando el HTML termina de cargar
document.addEventListener("DOMContentLoaded", () => {

  // Referencias a los botones e inputs del HTML
  const btnFrutas = document.getElementById("btnFrutas");
  const btnAmigos = document.getElementById("btnAmigos");
  const btnNumeros = document.getElementById("btnNumeros");
  const btnMostrarNumeros = document.getElementById("btnMostrarNumeros");
  const btnTema = document.getElementById("btnTema");

  // Arrays de datos: frutas empieza vacío, los otros con valores iniciales
  const frutas = [];
  const amigos = ["Juan", "María"];
  const numeros = [10, 20, 30];

  // Alterna entre modo claro y oscuro usando el atributo data-bs-theme de Bootstrap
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

  // Agrega tres frutas fijas al array y muestra el resultado en pantalla
  btnFrutas.addEventListener("click", () => {
    frutas.push("Manzana", "Banana", "Frutilla");
    imprimirPantalla("Array frutas actualizado:", frutas);
  });

  // Agrega tres amigos fijos al array y muestra el resultado en pantalla
  btnAmigos.addEventListener("click", () => {
    amigos.push("Anto", "Fran", "Tomi");
    imprimirPantalla("Array amigos actualizado:", amigos);
  });

  // Agrega un número al array solo si es mayor que el último elemento
  btnNumeros.addEventListener("click", () => {
    const inputField = document.getElementById("inputNumero");
    const nuevoNumero = parseInt(inputField.value);

    // Valida que el input sea un número
    if (isNaN(nuevoNumero)) {
      imprimirError("⚠️ Error: Por favor, ingresá un número válido en la caja de texto.");
      return;
    }

    const ultimo = numeros[numeros.length - 1];

    if (nuevoNumero > ultimo) {
      numeros.push(nuevoNumero);
      imprimirPantalla(`✅ ¡Agregado! El número ${nuevoNumero} es mayor que el último (${ultimo}):`, numeros);
      inputField.value = "";
    } else {
      imprimirError(`❌ No se agregó: El número ${nuevoNumero} NO es mayor que el último número de la lista (${ultimo}).`);
    }
  });

  // Muestra el estado actual del array de números sin modificarlo
  btnMostrarNumeros.addEventListener("click", () => {
    imprimirPantalla("Lista actual de números:", numeros);
  });

  // Renderiza una lista con título y datos en el contenedor #resultado
  function imprimirPantalla(titulo, datos) {
    const contenedor = document.getElementById("resultado");
    const listaHtml = datos.map(elemento => `
      <li class="mb-1 text-white">
        <span class="text-info">➔</span> ${elemento}
      </li>
    `).join("");
    contenedor.innerHTML = `
      <div class="text-warning fw-bold mb-2">${titulo}</div>
      <ul class="list-unstyled ps-2">${listaHtml}</ul>
      <span class="text-secondary d-block mt-3 small fs-6">[Total de elementos: ${datos.length}]</span>
    `;
  }

  // Muestra un mensaje de error en el contenedor #resultado
  function imprimirError(mensaje) {
    const contenedor = document.getElementById("resultado");
    contenedor.innerHTML = `
      <div class="text-danger fw-bold">${mensaje}</div>
      <span class="text-secondary d-block mt-2 small fs-6">// Intentalo nuevamente con otro valor.</span>
    `;
  }

});