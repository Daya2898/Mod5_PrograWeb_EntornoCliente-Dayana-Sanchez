// propuestas.js - Leer tarjetas, poner precio en negrita y aviso
const seccion = document.getElementById("propuestas"); //la sección por su id
const tarjetas = document.getElementsByClassName("tarjeta"); // las tarjetas por clase
console.log(`Tarjetas en la página: ${tarjetas.length}`); //cuántas tarjetas hay

const titulos = document.querySelectorAll(".tarjeta-titulo"); //  títulos de las tarjetas
for (const t of titulos) { // recorre cada título
  console.log(`Título: ${t.textContent}`); // muestra el texto del título
}

const parrafos = seccion.getElementsByTagName("p"); // busca los <p> dentro de la sección
console.log(`Párrafos en la sección: ${parrafos.length}`); // muestra cuántos párrafos hay ahí

const primerPrecio = document.querySelector(".tarjeta-dato"); // toma el primer dato/precio
primerPrecio.innerHTML = `<strong>${primerPrecio.textContent}</strong>`; // pone el texto en negrita

const aviso = document.createElement("p"); // crea un párrafo nuevo
aviso.textContent = "Matrícula abierta: ₡10 000 por persona"; // escribe el texto del aviso
aviso.className = "seccion-entrada"; // usa estilo centrado que el párrafo de arriba
seccion.append(aviso); // agrega el aviso al final de la sección
