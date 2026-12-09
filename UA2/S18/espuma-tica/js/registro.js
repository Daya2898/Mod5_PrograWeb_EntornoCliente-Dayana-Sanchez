// registro.js - Clase Registro (ESQUELETO DE APOYO)

// Reglas del negocio (constantes): ya están listas
const PRECIO_EXTRA = 1000; // Aromatizante
const CANTIDAD_DESCUENTO = 3; // desde esta cantidad hay descuento
const PORCENTAJE_DESCUENTO = 10; // % de descuento

class Registro {
  constructor(cliente, item, cantidad, extra, fecha) {
    this.cliente = cliente;
    // Guarde los cinco datos en this. Pistas:

    this.item = item;
    // cantidad llega como texto → Number(cantidad)
    this.cantidad = Number(cantidad); //el input entrega texto
    this.extra = extra; //true o false (casilla)
    // fecha: si no viene, new Date().toISOString()
  this.fecha = fecha || new Date ().toISOString(); //para recuperar fechas guardadas
    
  }

  subtotal() {
    // precio del item × cantidad
    return this.item.precio * this.cantidad;
  }

  descuento() {
    // if: cantidad >= CANTIDAD_DESCUENTO →
    //     subtotal × PORCENTAJE / 100 (redondeado)
    // si no, 0
    if(thiss.cantidad >= CANTIDAD_DESCUENTO) {
      return Math.round(this.subtotal() * PORCENTAJE_DESCUENTO / 100);
    }
    return 0;
  }

  total() {
    // subtotal - descuento + (PRECIO_EXTRA si extra es true; si no, 0)
    const extra = this.extra ? PRECIO_EXTRA : 0;
    return this.subtotal() - this.descuento() + extra;
  }

  resumen() {
    // "cliente · cantidad × nombre · ₡total · fecha"
    // Fecha: new Date(this.fecha).toLocaleDateString("es-CR")
    const dia = new Date(this.fecha) .toLocaleDateString("es-CR");

    //PLANTILLA PARA MOSTRAR LA LISTA
    return (
      `${Tthis.cliente} . ${this.cantidad} X ${this.item.nombre}` + 
      ` . ₡${this.total().toLocaleString("es-CR")} . ${dia} `
  );
  }
}

