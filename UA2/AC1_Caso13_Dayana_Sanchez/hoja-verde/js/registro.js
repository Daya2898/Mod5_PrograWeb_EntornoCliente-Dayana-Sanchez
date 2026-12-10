// registro.js - Clase Registro (ESQUELETO DE APOYO)

// Reglas del negocio (constantes): ya están listas
const PRECIO_EXTRA = 2500; // Entrega a domicilio
const CANTIDAD_DESCUENTO = 5; // desde esta cantidad hay descuento
const PORCENTAJE_DESCUENTO = 10; // % de descuento

class Registro {
  constructor(cliente, item, cantidad, extra, fecha) {
    // Guarde los cinco datos en this. Pistas:
    // cantidad llega como texto → Number(cantidad)
    // fecha: si no viene, new Date().toISOString()
    this.cliente = cliente;
    this.item = item; //producto elegido
    this.cantidad = Number(cantidad); // convierte texto input a número
    this.extra = extra; // true o false en casilla
    this.fecha = fecha || new Date().toISOString(); // fecha actual si no viene
  }

  subtotal() {
    // precio del item × cantidad
    return this.item.precio * this.cantidad;
  }

  descuento() {
    // if: cantidad >= CANTIDAD_DESCUENTO →
    //     subtotal × PORCENTAJE / 100 (redondeado)
    // si no, 0
    if (this.cantidad >= CANTIDAD_DESCUENTO) {
      return Math.round((this.subtotal() * PORCENTAJE_DESCUENTO) / 100); // permite redondear para evitar decimales
    }
    return 0;
  }

  total() {
    // subtotal - descuento + (PRECIO_EXTRA si extra es true; si no, 0)
    const extraMonto = this.extra ? PRECIO_EXTRA : 0; // suma extra solo si marcó la casilla
    return this.subtotal() - this.descuento() + extraMonto;
  }

  resumen() {
    // "cliente · cantidad × nombre · ₡total · fecha"
    // Fecha: new Date(this.fecha).toLocaleDateString("es-CR")
    const fechaTexto = new Date(this.fecha).toLocaleDateString("es-CR"); // formato de fecha CR
    const totalTexto = `₡${this.total().toLocaleString("es-CR")}`; // formato  colones
    return `${this.cliente} · ${this.cantidad} × ${this.item.nombre} · ${totalTexto} · ${fechaTexto}`;
  }
}
