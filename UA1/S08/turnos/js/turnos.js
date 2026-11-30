// turnos.js - Contador independiente x taller usando closure
function crearTurnos(taller) {
  let numero = 0; // Estado privado cd instancia creada

  return () => {
    numero++; // Incrementa el turno 
    return `${taller} · turno ${numero}`; // Devuelve el textoF
  };
}

const turnoPan = crearTurnos("Panadería"); // Contador ind para Panadería
const turnoTarta = crearTurnos("Tartas"); // Contador ind para Tartas

console.log(turnoPan()); // P- turno 1
console.log(turnoPan()); //  P-turno 2
console.log(turnoTarta()); // Tartas · turno 1
console.log(turnoPan()); // P- turno 3