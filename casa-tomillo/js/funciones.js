//funciones.js - formato colones, matricula(recargo) cotizacion grupal
function enColones(monto){
  return `₡${monto.toLocaleString("es-CR")}`; //devuelve monto 
}
const conMatricula = (monto) => monto + 10000; //+ matricula de ₡10 000
function costoGrupo(monto, cantidad){
  if(isNaN(cantidad) || cantidad < 1  || cantidad >8) {
    return "Cantidad invalida"; //valida rango 1-8 personas
  }
  let costo = conMatricula(monto) * cantidad; //subtotal con matricula
  if (cantidad >= 3){
    costo *= 0.9;// Aplica 10% 3 o mas
  } 
  return enColones(Math.round(costo)); //redondea y formatea
}

console.log(enColones(95000)); 
console.log(conMatricula(68000));
console.log(costoGrupo(68000, 2));
console.log(costoGrupo(95000, 3));
console.log(costoGrupo(95000, 9)); //cantidad invalida