//callbacks.js
console.log("-Con callbacks-");
cursos.forEach ((c,i) => {
  console.log(`${i + 1}. ${c.nombres}`); //1. numerada con indice
});

const conMatricula2 = cursos.map((c) => c.precio + 10000); //2. +matricula a cd precio
console.log(`Con matricula: ${conMatricula2.join(", ")}`);//se ve precio con matricula

const iniciales2 = cursos
  .filter((c) => c.nivel === "Inicial") //filtra nivel inicial
  .map((c) => c.nombre); //solo nombre cd uno
  console.log(`Inicial: ${iniciales2.join(", ")}`); //cursps nivel inicial
