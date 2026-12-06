// predice.js - Comprueba qué devuelve cada selector y cambio en el DOM
console.log(document.getElementById("titulo").textContent); // texto h1
console.log(document.getElementsByClassName("plato").length); // cantidad de elementos con clase plato
console.log(document.querySelector(".plato").textContent); // texto del primer plato
console.log(document.querySelectorAll("li")[1].textContent); // texto del segundo <li> (índice 1)
console.log(document.getElementById("precio").parentElement.tagName); // etiqueta padre #precio

const p = document.querySelector("p"); // primer <p>
p.innerHTML = "Precio: <strong>₡5 000</strong>"; // reemplaza el contenido interno de <p>

console.log(p.textContent); // texto visible dentro de <p> luego de innerHTML
console.log(document.getElementById("precio")); // revisa si #precio sigue existiendo tras innerHTML
