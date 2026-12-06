//arbol.js - El arbol de nodos recorrido e inspeccion
const cuerpo = document.body; //  nodo body
console.log(`Hijos de <body>: ${cuerpo.children.length}`); // cantidad de hijos directos de body

for (const hijo of cuerpo.children) {
  console.log(`Hijo de <body>: ${hijo.tagName}`); //nombre de cada etiqueta hija en mayúsculas
}

const lista = document.querySelector("ul"); // Selecciona lista ul
console.log(`Talleres en la lista <ul>: ${lista.children.length}`); // Muestra cantidad de li dentro de ul
console.log(`Primer taller: ${lista.firstElementChild.textContent}`); // Muestra el texto del primer li
console.log(`Padre de <ul>: ${lista.parentElement.tagName}`); // Muestra la etiqueta padre directa de ul
