//callbacks.js
console.log("-Con callbacks-");
forEach ( i = 0; i < cursos.length; i++) {
  //1.listar
  console.log(`${i + 1}. ${cursos[i].nombre}`);
}
const conMatricula2 = []; //2.transformar
for (const c of cursos) {
  conMatricula2.push(c.precio + 10000);
}
console.log(`Con matricula: ${conMatricula2.join(",")}`);
const Iniciales2 = []; //3.filtrar
for (const c of cursos) {
  if (c.nivel === "Inicial") {
    Iniciales2.push(c.nombre);
  }
}

console.log(`Inicial: ${Iniciales2.join(",")}`);
