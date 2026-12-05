// vista.js - VISTA: muestra el estado del grupo y mensajes de error en consola
class VistaGrupo {
  mostrar(grupo) {
    console.log(`${grupo.taller} · ${grupo.ocupados()} de 8`); // Cabecera con ocupados sobre 8
    grupo.lista.forEach((item) => {
      console.log(`- ${item.nombre}: ${item.personas}`); // Detalle de cada inscripción
    });
  }

  error(texto) {
    console.error(texto); //  mensaje de error en rojo
  }
}
