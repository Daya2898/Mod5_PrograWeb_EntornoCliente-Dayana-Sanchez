// vista.js - Pinta el estado del grupo, la lista de inscritos y los avisos en contacto.html
class VistaGrupo {
  mostrar(grupo) {
    const estado = document.getElementById("estado-grupo"); // busca el párrafo de estado
    const lista = document.getElementById("lista-grupo"); // lista <ul>
    const avisos = document.getElementById("aviso-grupo"); // párrafo de aviso

    lista.innerHTML = ""; // limpia lista antes de agregar elementos

    //  Masa madre · 7 de 8
    estado.textContent = `${grupo.taller} · ${grupo.ocupados()} de 8`;

    // recorre inscripción crea un <li>
    for (const item of grupo.lista) {
      const li = document.createElement("li"); // crea un <li>
      li.innerHTML = `${item.nombre}: <strong>${item.personas}</strong>`; // nombre y número negrita
      lista.append(li); // <li> a la lista
    }
  }
  error(texto) {
    const aviso = document.getElementById("aviso-grupo"); // busca el párrafo de aviso
    if (aviso) {
      aviso.textContent = texto; // muestra el error en la página
    }
    console.error(texto); //error también en la consola
  }
}