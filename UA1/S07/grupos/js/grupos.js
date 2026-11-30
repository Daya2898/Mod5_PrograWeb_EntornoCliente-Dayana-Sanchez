// grupos.js - Llena 8 cupos de 3-3 while y Math.min
let cupos = 8; // Total inicial cupos disponibles
let ronda = 1; // Contador de inscripción

while (cupos > 0) {
  const inscritos = Math.min(3, cupos); // Toma 3 o los cupos que falten
  cupos -= inscritos; // Resta los inscritos a los cupos restantes
  console.log(`Ronda ${ronda}: ${inscritos} personas · quedan ${cupos}`); // Muestra avance de la ronda
  ronda++; // Avanza al número de la siguiente 
}

console.log("Taller lleno"); // Avisa que ya no quedan cupos