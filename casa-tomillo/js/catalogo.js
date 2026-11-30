//catalogo.js - Catalogo de talleres-vector,promedio,conteo, mas caro
const talleres = [
  { nombre: "Cocina de la casa · Inicial", precio: 68000 }, //taller1
  { nombre: "Cocina de la casa · Intermedio", precio: 72000 }, //2
  { nombre: "Panadería · Masa madre", precio: 95000 },//3
  { nombre: "Panadería · Pan de campo", precio: 70000 },//4
  { nombre: "Panadería · Bollería", precio: 88000 },//5
  { nombre: "Reposteria · Tartas", precio: 82000 },//6
  { nombre: "Reposteria · Decoración", precio: 58000 }//7
];
let suma = 0; //precios-acumulador
let caros = 0; // taller mayor a 80000-contador
let masCaro = talleres[0]; //Inicio 1° como referencia taller

for(const t of talleres){
  console.log(`${t.nombre} ₡${t.precio.toLocaleString("es-CR")}`);// Nombre-precio formateado
  suma += t.precio; //suma precio
  if(t.precio > 80000) caros++; //si supera 80 000
  if(t.precio > masCaro.precio) masCaro = t; //Actualiza si hay uno mas caro
}
const promedio = Math.round(suma / talleres.length); //calculo-redondea promedio formatea
console.log(`Talleres: ${talleres.length}`); //total de talleres
console.log(`Promedio: ₡${promedio.toLocaleString("es-CR")}`);
console.log(`Más de ₡80 000: ${caros}`); // Muestra cuántos cuestan más de 80 000
console.log(`El más caro: ${masCaro.nombre}`); // Muestra el nombre del taller más caro
