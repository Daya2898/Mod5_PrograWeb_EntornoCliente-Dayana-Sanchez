// grupo.js - ARRANQUE: crea el controlador, realiza inscripciones y muestra el grupo
const appGrupo = new ControladorGrupo(
  new Grupo("Masa madre"),
  new VistaGrupo(),
); // Inicializa MVC

appGrupo.inscribir("Marta Solís", 3); // cupos libres (3/8)
appGrupo.inscribir("Jorge Vega", 4); //1 cupo libre (7/8)
appGrupo.inscribir("Elena Ruiz", 2); //error en consola
appGrupo.actualizar(); // Muestra el resumen
