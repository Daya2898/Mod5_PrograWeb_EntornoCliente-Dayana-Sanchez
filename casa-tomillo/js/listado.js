// listado.js - Filtra económicos, recorre con forEach y transforma con map
const economicos = talleres.filter((t) => t.precio < 75000); //  precio menor a ₡75 000-talleres
economicos.forEach((t) => {
  console.log(`${t.nombre}: ${enColones(t.precio)}`); //taller económico formateado
});
console.log(`Económicos: ${economicos.length}`); //cuántos talleres económicos hay

const conMatriculas = talleres.map((t) => conMatricula(t.precio)); // Vector de precios + matrícula
console.log(`Con matrícula: ${conMatriculas.join(", ")}`); // Muestra todos los montos separados por coma