// formulario.js - Revisa opciones de nivel, inputs y talleres del formulario
const opcionesNivel = document.getElementsByName("nivel"); // busca radios
console.log(`Opciones de nivel: ${opcionesNivel.length}`); //cuántas opciones hay

for (const opcion of opcionesNivel) { // recorre cada opción
  console.log(`value de una opción: ${opcion.value}`); // muestra el value 
}

const inputs = document.getElementsByTagName("input"); // busca todos los <input>
console.log(`Campos <input> en la página: ${inputs.length}`); //total de inputs

const talleres = document.querySelectorAll("#taller option:not([value=''])"); // opciones de taller sin la vacía
console.log(`Talleres en la lista: ${talleres.length}`); //cuántos talleres hay
console.log(`Primer taller: ${talleres[0].textContent}`); // texto del primer taller
