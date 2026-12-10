// registro.js - Clase Registro (ESQUELETO DE APOYO)

// Reglas del negocio (constantes): ya están listas
const PRECIO_EXTRA = 2500; // Entrega a domicilio
const CANTIDAD_DESCUENTO = 5; // desde esta cantidad hay descuento
const PORCENTAJE_DESCUENTO = 10; // % de descuento

//R2 Clase Registro
class Registro {
  constructor(cliente, item, cantidad, extra, fecha) {
    // Guarde los cinco datos en this. Pistas:
    // cantidad llega como texto → Number(cantidad)
    // fecha: si no viene, new Date().toISOString()
    this.cliente = cliente;
    this.item = item; //objeto del producto elegido
    this.cantidad = Number(cantidad); //convierte texto input a #
    this.extra = extra; //true o flase
    this.fecha = fecha || new Date().toISOString(); //fecha si no viene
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
      return Math.round((this.subtotal() * PORCENTAJE_DESCUENTO) / 100); //redondea y esto evita usar decimales
    }
    return 0;
  }

  total() {
    // subtotal - descuento + (PRECIO_EXTRA si extra es true; si no, 0)
    const extraMonto = this.extra ? PRECIO_EXTRA : 0; //suma extras solo si marca la casilla
    return this.subtotal() - this.descuento() + extraMonto;
  }

  resumen() {
    // "cliente · cantidad × nombre · ₡total · fecha"
    // Fecha: new Date(this.fecha).toLocaleDateString("es-CR")
    const fechaTexto = new Date(this.fecha).toLocaleDateString("es-CR"); //formato colones
    return (
      `${this.cliente} · ${this.cantidad} x ${this.item.nombre}` +
      `· ₡${this.total().toLocaleString("es-CR")} · ${fechaTexto}`
    );
  }
}
