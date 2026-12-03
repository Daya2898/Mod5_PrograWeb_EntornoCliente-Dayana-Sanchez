//ciclos.js - Version con ciclos.
console.log("-Con ciclos-");
for (let i = 0; i < cursos.length; i++) {
  //1.listar
  console.log(`${i + 1}. ${cursos[i].nombre}`);
}
const conMatricula1 = []; //2.transformar
for (const c of cursos) {
  conMatricula1.push(c.precio + 10000);
}
console.log(`Con matricula: ${conMatricula1.join(",")}`);
const Iniciales1 = []; //3.filtrar
for (const c of cursos) {
  if (c.nivel === "Inicial") {
    Iniciales1.push(c.nombre);
  }
}

console.log(`Inicial: ${Iniciales1.join(",")}`);
