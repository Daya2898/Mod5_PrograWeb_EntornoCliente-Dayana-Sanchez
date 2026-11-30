// semana.js - Matriz de talleres por día de la semana
const semana = [
  ["Martes", "Cocina inicial", "Tartas"], // Fila 1: día + 2 talleres
  ["Miércoles", "Masa madre"], //  2: día + 1 taller
  ["Jueves", "Cocina intermedia"], // 3: día + 1 taller
  ["Viernes", "Pan de campo"], //  4: día + 1 taller
  ["Sábado", "Bollería", "Decoración"] //5: día + 2 talleres
];

for (const fila of semana) {
  const dia = fila[0]; // Obtiene el nombre del día
  const cantidad = fila.length - 1; // Resta 1 porque la posición 0 es el día
  const talleresDia = fila.slice(1).join(", "); // Toma talleres desde índice 1 y los une con coma
  console.log(`${dia} (${cantidad}): ${talleresDia}`); // Imprime la línea del día
}