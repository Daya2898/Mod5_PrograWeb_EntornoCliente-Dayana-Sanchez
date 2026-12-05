// controlador.js - CONTROLADOR: coordina modelo y vista al inscribir y actualizar
class ControladorGrupos {
  constructor(modelo, vista) {
    this.modelo = modelo; // Instancia de Grupo
    this.vista = vista; // Instancia de VistaGrupo
  }

  inscribirse(nombre, personas) {
    const inscripciones = new Inscripciones(nombre, personas); // Crea la inscripción
    const aceptada = this.modelo.agregar(inscripciones); // Intenta agregarla al modelo
    if (!aceptada) {
      this.vista.error(`✖ No hay cupo para ${nombre} (${personas})`); // Informa que no cabe
    }
  }

  actualizar() {
    this.vista.mostrar(this.modelo); // Pide a la vista renderizar el estado actual
  }
}
