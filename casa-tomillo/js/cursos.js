//cursos.js -Clase cursos valida resume
class Cursos {
  constructor(nombre, precio, vacantes){
    this.nombre = nombre; //taller nombre
    this.precio = precio; //precio #
    this.vacantes = vacantes; //disponibles cups
  }
  inscribir(cantidad) {
    if (cantidad > this.vacantes) {
      return `Solo quedan ${this.vacantes} cupos`; //si falta cupos 
    }
    this.vacantes -= cantidad; //Resta cupos 
    return `Inscritas ${cantidad}.Quedan ${this.vacantes}`; //confirma
  }
  resumen() {
    return `${this.nombre} · ${enColones(this.precio)} · ${this.vacantes} cupos`; //colones
  
  }
}

const masaMadre = new Cursos("Panaderia · Masa madre", 95000, 8);
const tartas = new Cursos("Reposteria · Tartas", 82000, 3);
//muestra
console.log(masaMadre.resumen());//titulo-precio-cupos
console.log(masaMadre.inscribir(2));//inscitos 
console.log(tartas.inscribir(5));//quedan
console.log(tartas.inscribir(3));//inscritas
console.log(tartas.resumen());//resultado